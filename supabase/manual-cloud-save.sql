-- Run after game_saves.sql. Enforces the manual-save cooldown across devices.
alter table public.game_saves
  add column if not exists manual_saved_at timestamptz;

create or replace function public.save_game_progress_manually(p_progress jsonb)
returns timestamptz
language plpgsql
set search_path = ''
as $$
declare
  saved_at timestamptz;
begin
  if auth.uid() is null then
    raise exception 'Sign in is required to save progress.' using errcode = '28000';
  end if;

  if p_progress is null or jsonb_typeof(p_progress) <> 'object'
     or octet_length(p_progress::text) > 300000 then
    raise exception 'Progress data is invalid or too large.' using errcode = '22023';
  end if;

  insert into public.game_saves (user_id, progress, updated_at, manual_saved_at)
  values (auth.uid(), p_progress, pg_catalog.now(), pg_catalog.now())
  on conflict (user_id) do update
    set progress = excluded.progress,
        updated_at = excluded.updated_at,
        manual_saved_at = excluded.manual_saved_at
    where public.game_saves.manual_saved_at is null
       or public.game_saves.manual_saved_at <= pg_catalog.now() - interval '5 minutes'
  returning manual_saved_at into saved_at;

  if saved_at is null then
    raise exception 'Manual cloud save is available once every 5 minutes.' using errcode = 'P0001';
  end if;

  return saved_at;
end;
$$;

revoke all on function public.save_game_progress_manually(jsonb) from public, anon;
grant execute on function public.save_game_progress_manually(jsonb) to authenticated;
