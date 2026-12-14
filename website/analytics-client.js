(() => {
  const STYLE = `
    #zd-analytics-consent,#zd-admin-layer{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#f5f0e8}
    #zd-analytics-consent{position:fixed;z-index:1000;left:20px;bottom:20px;width:min(440px,calc(100vw - 40px));padding:20px;background:rgba(15,17,19,.97);border:1px solid rgba(255,255,255,.18);box-shadow:0 20px 70px #0009;backdrop-filter:blur(18px)}
    #zd-analytics-consent[hidden],#zd-admin-layer[hidden],[hidden]{display:none!important}
    #zd-analytics-consent strong{display:block;margin-bottom:7px;font-size:15px}
    #zd-analytics-consent p,#zd-admin-layer p{margin:0;color:#c5c0b8;font-size:14px;line-height:1.6}
    .zd-consent-actions{display:flex;gap:9px;margin-top:15px}
    .zd-consent-actions button,.zd-admin-button{min-height:42px;padding:0 15px;border:1px solid #ff762b;background:#ff762b;color:#160c06;font:inherit;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
    .zd-consent-actions button+button{border-color:#777;background:transparent;color:#f5f0e8}
    #zd-analytics-consent a{color:#ffb487;font-size:13px}
    #zd-admin-layer{position:fixed;z-index:1100;inset:0;display:grid;place-items:center;padding:clamp(8px,2vw,22px);background:rgba(0,0,0,.82);backdrop-filter:blur(14px)}
    .zd-admin-card{position:relative;width:min(1080px,100%);max-height:min(92vh,1000px);overflow:auto;overscroll-behavior:contain;padding:clamp(22px,4vw,42px);background:radial-gradient(ellipse at 50% -20%,#ff762b20,transparent 52%),linear-gradient(145deg,#181a1c,#0d0f10);border:1px solid rgba(255,118,43,.58);box-shadow:0 30px 100px #000b;scrollbar-color:#ff762b55 #ffffff0a;scrollbar-width:thin}
    .zd-admin-close{position:absolute;top:14px;right:16px;width:42px;height:42px;border:1px solid #ffffff30;background:#ffffff08;color:white;font-size:23px;cursor:pointer}
    .zd-admin-eyebrow{margin:0 0 9px!important;color:#ff9a62!important;font-size:11px!important;font-weight:900;letter-spacing:.22em;text-transform:uppercase}
    .zd-admin-card h2{margin:0 52px 10px 0;font-size:clamp(28px,6vw,42px);line-height:1;letter-spacing:-.06em;text-transform:uppercase}
    .zd-admin-form{display:grid;gap:13px;max-width:440px;margin-top:24px}
    .zd-admin-form label{display:grid;gap:8px;color:#d9d4cc;font-size:13px;font-weight:750}
    .zd-admin-form input{width:100%;min-height:48px;padding:0 13px;border:1px solid #ffffff35;background:#080a0b;color:#fff;font:inherit;font-size:16px}
    .zd-password-row{display:flex;gap:8px}.zd-password-row input{flex:1;min-width:0}.zd-password-row button{padding:0 12px;border:1px solid #ffffff35;background:#ffffff08;color:#fff;cursor:pointer}
    .zd-admin-error{min-height:22px;color:#ffb49b!important}
    .zd-dashboard-heading{display:flex;align-items:end;justify-content:space-between;gap:18px;margin:24px 0 12px}.zd-dashboard-heading h3,.zd-admin-section h3{margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase}.zd-dashboard-heading span{color:#a9a39a;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
    .zd-admin-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px;margin:0 0 30px}
    .zd-stat{display:grid;justify-items:center;align-content:start;gap:11px;min-width:0;padding:18px 12px 16px;border:1px solid #ffffff16;background:linear-gradient(155deg,#ffffff0a,#ffffff03);text-align:center}
    .zd-stat-ring{--ring-color:#ff762b;position:relative;display:grid;place-items:center;width:clamp(112px,12vw,142px);aspect-ratio:1;border-radius:50%;background:conic-gradient(from -90deg,var(--ring-color),var(--ring-color));box-shadow:0 0 28px color-mix(in srgb,var(--ring-color) 14%,transparent)}
    .zd-stat-ring:before{position:absolute;inset:7px;border:1px solid #ffffff10;border-radius:50%;background:#121416;content:""}
    .zd-stat-ring strong{position:relative;z-index:1;max-width:88%;overflow:hidden;font-size:clamp(20px,2.6vw,29px);letter-spacing:-.06em;text-overflow:ellipsis;white-space:nowrap}
    .zd-stat-label{color:#e7e0d7;font-size:11px;font-weight:800;letter-spacing:.09em;text-transform:uppercase}
    .zd-stat-hint{color:#938d85;font-size:10px}
    .zd-admin-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}.zd-admin-section{min-width:0;padding:19px;border:1px solid #ffffff18;background:#ffffff05}.zd-admin-section h3{margin:0 0 5px}.zd-chart-subtitle{margin:0 0 17px!important;color:#948e86!important;font-size:11px!important}
    .zd-chart-layout{display:grid;grid-template-columns:minmax(130px,190px) 1fr;align-items:center;gap:18px;min-height:180px}
    .zd-donut{width:min(100%,180px);margin:auto;overflow:visible;transform:rotate(-90deg)}.zd-donut-track{fill:none;stroke:#ffffff0d;stroke-width:16}.zd-donut-slice{fill:none;stroke-width:16;stroke-linecap:butt;transition:stroke-dasharray .6s ease,stroke-dashoffset .6s ease}.zd-donut-total{fill:#fff;font:800 15px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-anchor:middle}.zd-donut-caption{fill:#a9a39a;font:700 5px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:1px;text-anchor:middle}
    .zd-chart-legend{display:grid;gap:11px;margin:0;padding:0;list-style:none}.zd-chart-legend li{display:grid;grid-template-columns:9px 1fr auto;align-items:center;gap:9px;min-width:0;color:#d9d4cc;font-size:12px}.zd-chart-legend li span:nth-child(2){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.zd-chart-legend b{color:#fff;font-variant-numeric:tabular-nums}.zd-legend-dot{width:8px;height:8px;border-radius:50%;box-shadow:0 0 10px currentColor}.zd-chart-empty{grid-column:1/-1;display:grid;place-items:center;min-height:125px;color:#aaa39a;text-align:center;font-size:12px}
    .zd-timeline-panel{position:relative;isolation:isolate;overflow:hidden;margin:4px 0 30px;padding:clamp(18px,3vw,30px);border:1px solid rgba(114,205,216,.2);background:radial-gradient(ellipse at 82% 0%,rgba(83,198,207,.12),transparent 34%),radial-gradient(ellipse at 0% 100%,rgba(255,118,43,.12),transparent 42%),linear-gradient(135deg,#14191c,#101315 68%,#13191b);box-shadow:inset 0 1px rgba(255,255,255,.045),0 18px 48px #0005}
    .zd-timeline-panel:after{position:absolute;z-index:-1;inset:0;background:linear-gradient(110deg,transparent 30%,#ffffff04 50%,transparent 70%);content:"";pointer-events:none}
    .zd-timeline-top{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:22px}.zd-timeline-title{display:flex;align-items:center;gap:10px;margin-bottom:8px}.zd-timeline-title h3{margin:0;font-size:clamp(17px,2.4vw,23px);font-weight:900;letter-spacing:-.04em}.zd-timeline-signal{width:9px;height:9px;border-radius:50%;background:#82e2d4;box-shadow:0 0 0 5px #82e2d41b,0 0 16px #82e2d4}.zd-timeline-overline{margin:0 0 8px!important;color:#82e2d4!important;font-size:9px!important;font-weight:900;letter-spacing:.2em;text-transform:uppercase}.zd-timeline-copy{max-width:560px;color:#9daaa9!important;font-size:11px!important;line-height:1.55!important}
    .zd-timeline-summary{flex:0 0 auto;min-width:152px;padding:12px 15px;border:1px solid #ffffff17;background:linear-gradient(145deg,#ffffff0b,#ffffff03);text-align:right}.zd-timeline-summary strong{display:block;color:#f5f0e8;font-size:25px;letter-spacing:-.05em;font-variant-numeric:tabular-nums}.zd-timeline-summary span,.zd-timeline-summary em{display:block;color:#a6afa9;font-size:9px;font-style:normal;letter-spacing:.08em;text-transform:uppercase}.zd-timeline-summary em{margin-top:7px;color:#82e2d4;font-weight:850}
    .zd-timeline-controls{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px}.zd-timeline-controls>span{color:#77827f;font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}.zd-timeline-ranges{display:flex;gap:5px;padding:4px;border:1px solid #ffffff14;background:#090d0f}.zd-timeline-ranges button{min-width:48px;min-height:30px;padding:0 9px;border:1px solid transparent;background:transparent;color:#929b97;font-family:inherit;font-size:9px;font-weight:800;letter-spacing:.04em;cursor:pointer;transition:color .2s,border-color .2s,background .2s}.zd-timeline-ranges button[aria-pressed="true"]{border-color:#82e2d43b;background:linear-gradient(135deg,#82e2d41c,#ff762b14);color:#eafffa}.zd-timeline-ranges button:hover,.zd-timeline-ranges button:focus-visible{color:#fff;outline:1px solid #82e2d45c}
    .zd-timeline-chart{min-height:250px;border-top:1px solid #ffffff0b;border-bottom:1px solid #ffffff0b;background:linear-gradient(180deg,#0b111322,#0b111300)}.zd-timeline-svg{display:block;width:100%;height:auto;overflow:visible}.zd-timeline-grid{stroke:#dbe5e31a;stroke-width:1;stroke-dasharray:3 7}.zd-timeline-y-label,.zd-timeline-x-label{fill:#73807c;font:700 10px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.zd-timeline-y-label{text-anchor:end}.zd-timeline-x-label{text-anchor:middle}.zd-timeline-area{fill:url(#zd-timeline-fill)}.zd-timeline-glow{fill:none;stroke:#ff8c58;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;opacity:.13;filter:blur(4px)}.zd-timeline-line{fill:none;stroke:url(#zd-timeline-line);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 7px #ff8c5880)}.zd-timeline-point{fill:#0f1718;stroke:#aaf1dc;stroke-width:2.5;filter:drop-shadow(0 0 7px #82e2d4a0)}.zd-timeline-guide{stroke:#82e2d477;stroke-width:1;stroke-dasharray:3 5}.zd-timeline-empty{display:grid;place-items:center;min-height:250px;padding:20px;color:#9daaa9;text-align:center;font-size:12px}.zd-timeline-note{margin:10px 0 0!important;color:#6e7976!important;font-size:9px!important;line-height:1.5!important}
    .zd-admin-foot{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid #ffffff14}.zd-admin-foot p{flex:1 1 250px;font-size:11px!important}.zd-admin-foot .zd-admin-button{min-height:38px}.zd-admin-foot [data-logout]{border-color:#ffffff35;background:transparent;color:#f5f0e8}
    @media(max-width:720px){.zd-admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.zd-admin-columns{grid-template-columns:1fr}.zd-chart-layout{grid-template-columns:minmax(110px,150px) 1fr;min-height:145px}.zd-donut{max-width:145px}.zd-timeline-top{flex-wrap:wrap}.zd-timeline-summary{min-width:0;flex:1;text-align:left}.zd-timeline-chart{min-height:205px}}
    @media(max-width:420px){#zd-admin-layer{padding:0;place-items:stretch}.zd-admin-card{width:100%;max-height:100dvh;padding:24px 16px;border-right:0;border-left:0}.zd-admin-stats{gap:8px}.zd-stat{padding:14px 7px}.zd-stat-ring{width:clamp(100px,33vw,128px)}.zd-chart-layout{grid-template-columns:110px 1fr;gap:10px}.zd-chart-legend{gap:8px}.zd-chart-legend li{font-size:11px}.zd-admin-foot{align-items:stretch}.zd-admin-foot .zd-admin-button{flex:1}.zd-timeline-panel{padding:16px 12px}.zd-timeline-top{gap:12px;margin-bottom:14px}.zd-timeline-summary{padding:10px}.zd-timeline-controls{align-items:flex-start;flex-direction:column}.zd-timeline-ranges{width:100%}.zd-timeline-ranges button{flex:1}.zd-timeline-chart{min-height:170px}.zd-timeline-y-label,.zd-timeline-x-label{font-size:8px}}
  `;
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.append(style);

  const CONSENT_KEY = "zen-drift-analytics-choice";
  const ID_KEY = "zen-drift-analytics-session";
  const analyticsConfigured = window.ZEN_ANALYTICS_CONFIGURED === true;
  const consent = document.createElement("aside");
  consent.id = "zd-analytics-consent";
  consent.setAttribute("aria-label", "Analytics preferences");
  consent.hidden = true;
  consent.innerHTML = `<strong>Help improve Zen Drift Cruise</strong><p>With your permission, we count anonymous page visits, active time and download link clicks. We do not collect names, email addresses or IP addresses. Read the <a href="/privacy">privacy policy</a>.</p><div class="zd-consent-actions"><button type="button" data-choice="yes">Allow stats</button><button type="button" data-choice="no">No thanks</button></div>`;
  document.body.append(consent);

  const layer = document.createElement("div");
  layer.id = "zd-admin-layer";
  layer.hidden = true;
  layer.innerHTML = `<section class="zd-admin-card" role="dialog" aria-modal="true" aria-labelledby="zd-admin-title"><button class="zd-admin-close" type="button" aria-label="Close">×</button><p class="zd-admin-eyebrow">Zen Drift Cruise · Private area</p><h2 id="zd-admin-title">Website insights</h2><p class="zd-admin-intro">Sign in to see anonymous activity from visitors who allowed statistics.</p><form class="zd-admin-form"><label for="zd-admin-password">Owner password</label><div class="zd-password-row"><input id="zd-admin-password" type="password" autocomplete="current-password" required maxlength="256"><button type="button" data-show-password>Show</button></div><button class="zd-admin-button" type="submit">Open dashboard</button><p class="zd-admin-error" role="status" aria-live="polite"></p></form><div class="zd-admin-dashboard" hidden><div class="zd-dashboard-heading"><h3>Overall + last 7 days</h3><span>Lifetime totals · never reset</span></div><div class="zd-admin-stats"><div class="zd-stat"><div class="zd-stat-ring" style="--ring-color:#ff762b"><strong data-stat="overall_sessions">—</strong></div><span class="zd-stat-label">Overall visitors</span><span class="zd-stat-hint">Since tracking began</span></div><div class="zd-stat"><div class="zd-stat-ring" style="--ring-color:#ffd166"><strong data-stat="overall_views">—</strong></div><span class="zd-stat-label">Overall page views</span><span class="zd-stat-hint">Since tracking began</span></div><div class="zd-stat"><div class="zd-stat-ring" style="--ring-color:#70d6a4"><strong data-stat="active_last_7d">—</strong></div><span class="zd-stat-label">Last 7 days</span><span class="zd-stat-hint">Active sessions</span></div><div class="zd-stat"><div class="zd-stat-ring" style="--ring-color:#66c7ed"><strong data-stat="overall_average">—</strong></div><span class="zd-stat-label">Overall average</span><span class="zd-stat-hint">Active per session</span></div><div class="zd-stat"><div class="zd-stat-ring" style="--ring-color:#bc9cff"><strong data-stat="overall_time">—</strong></div><span class="zd-stat-label">Overall time</span><span class="zd-stat-hint">Lifetime active time</span></div></div><div class="zd-dashboard-heading"><h3>Overall traffic charts</h3><span>Since tracking began</span></div><div class="zd-admin-columns"><section class="zd-admin-section"><h3>Pages viewed</h3><p class="zd-chart-subtitle">Share of all page views</p><div class="zd-chart-layout" data-chart="pages"></div></section><section class="zd-admin-section"><h3>Downloads</h3><p class="zd-chart-subtitle">Share of download link clicks</p><div class="zd-chart-layout" data-chart="downloads"></div></section></div><div class="zd-admin-foot"><p data-updated>Stats reflect visitors who opted in.</p><button class="zd-admin-button" type="button" data-refresh>Refresh</button><button class="zd-admin-button" type="button" data-logout>Sign out</button></div></div></section>`;
  const timelinePanel = document.createElement("section");
  timelinePanel.className = "zd-timeline-panel";
  timelinePanel.innerHTML = `<div class="zd-timeline-top"><div><p class="zd-timeline-overline">ROAD ACTIVITY SIGNAL</p><div class="zd-timeline-title"><span class="zd-timeline-signal" aria-hidden="true"></span><h3>Visitor pulse</h3></div><p class="zd-timeline-copy">A rolling view of website visitors who opted into anonymous statistics. It estimates interest in the game; it is not a live count of players in the game.</p></div><div class="zd-timeline-summary"><strong data-timeline-visitors>—</strong><span>visitors in this view</span><em data-timeline-trend>Waiting for history</em></div></div><div class="zd-timeline-controls"><span>Visitor activity over time</span><div class="zd-timeline-ranges" role="group" aria-label="Timeline range"><button type="button" data-timeline-range="30" aria-pressed="true">30D</button><button type="button" data-timeline-range="90" aria-pressed="false">90D</button><button type="button" data-timeline-range="365" aria-pressed="false">12M</button><button type="button" data-timeline-range="all" aria-label="All available history, up to 12 months" aria-pressed="false">ALL</button></div></div><div class="zd-timeline-chart" data-chart="timeline"><div class="zd-timeline-empty">Loading visitor history…</div></div><p class="zd-timeline-note">Counts anonymous sessions that accepted statistics. Detailed session history is retained for up to 12 months; the lifetime totals above are kept separately and never reset. Visitors who decline tracking are not included.</p>`;
  const trafficHeading = [...layer.querySelectorAll(".zd-dashboard-heading")].find((heading) => heading.textContent.includes("Overall traffic charts"));
  trafficHeading?.before(timelinePanel);
  document.body.append(layer);

  const modal = layer.querySelector(".zd-admin-card");
  const form = layer.querySelector(".zd-admin-form");
  const error = layer.querySelector(".zd-admin-error");
  const dashboard = layer.querySelector(".zd-admin-dashboard");
  const loginIntro = layer.querySelector(".zd-admin-intro");
  let previousFocus = null;
  let lastEngagementAt = Date.now();

  function createId() {
    if (window.crypto?.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
      const random = Math.random() * 16 | 0;
      return (char === "x" ? random : (random & 3 | 8)).toString(16);
    });
  }

  function getSessionId() {
    try {
      let id = sessionStorage.getItem(ID_KEY);
      if (!id) { id = createId(); sessionStorage.setItem(ID_KEY, id); }
      return id;
    } catch { return createId(); }
  }

  function deviceKind() {
    if (/iPad|Tablet/i.test(navigator.userAgent)) return "tablet";
    if (/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent)) return "mobile";
    return "desktop";
  }

  function sendEvent(event, extra = {}, keepalive = false) {
    if (!analyticsConfigured) return;
    let consentChoice = null;
    try { consentChoice = localStorage.getItem(CONSENT_KEY); } catch {}
    if (consentChoice !== "yes") return;
    const page = window.ZEN_ANALYTICS_PAGE;
    if (!["/", "/play", "/download"].includes(page)) return;
    const payload = {
      session_id: getSessionId(), event, page,
      device: deviceKind(), referrer: event === "page_view" && document.referrer ? (() => { try { return new URL(document.referrer).hostname; } catch { return ""; } })() : undefined,
      ...extra,
    };
    const body = JSON.stringify(payload);
    if (keepalive && navigator.sendBeacon) {
      navigator.sendBeacon("/api/analytics/collect", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/analytics/collect", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive }).catch(() => {});
    }
  }

  function showConsent(force = false) {
    if (!analyticsConfigured && !force) { consent.hidden = true; return; }
    let choice = null;
    try { choice = localStorage.getItem(CONSENT_KEY); } catch {}
    consent.hidden = !(force || (choice !== "yes" && choice !== "no"));
  }

  consent.addEventListener("click", (event) => {
    if (!analyticsConfigured) return;
    const button = event.target.closest("[data-choice]");
    if (!button) return;
    try { localStorage.setItem(CONSENT_KEY, button.dataset.choice === "yes" ? "yes" : "no"); } catch {}
    consent.hidden = true;
    lastEngagementAt = Date.now();
    if (button.dataset.choice === "yes") sendEvent("page_view");
  });

  function openAdmin() {
    previousFocus = document.activeElement;
    layer.hidden = false;
    document.body.style.overflow = "hidden";
    error.textContent = "";
    layer.querySelector("#zd-admin-password").focus();
  }

  function closeAdmin() {
    layer.hidden = true;
    document.body.style.overflow = "";
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }

  function formatDuration(seconds, compact = false) {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    if (value >= 3600) return `${Math.floor(value / 3600)}h ${Math.floor(value % 3600 / 60)}m`;
    if (value >= 60) return `${Math.floor(value / 60)}m ${value % 60}s`;
    return compact ? `${value}s` : `${value} sec`;
  }

  function renderDonut(selector, record, labels, colors) {
    const container = layer.querySelector(selector);
    container.replaceChildren();
    const rows = Object.entries(labels).map(([key, label]) => ({
      key, label, value: Math.max(0, Number(record?.[key]) || 0), color: colors[key],
    })).filter((row) => row.value > 0);
    const total = rows.reduce((sum, row) => sum + row.value, 0);
    if (!total) {
      const empty = document.createElement("div");
      empty.className = "zd-chart-empty";
      empty.textContent = "No opt-in activity yet";
      container.append(empty);
      return;
    }
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "zd-donut");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `${total.toLocaleString()} total`);
    const track = document.createElementNS(ns, "circle");
    track.setAttribute("class", "zd-donut-track");
    track.setAttribute("cx", "60"); track.setAttribute("cy", "60"); track.setAttribute("r", "46");
    track.setAttribute("pathLength", "100");
    svg.append(track);
    let offset = 0;
    for (const row of rows) {
      const percent = row.value / total * 100;
      const slice = document.createElementNS(ns, "circle");
      slice.setAttribute("class", "zd-donut-slice");
      slice.setAttribute("cx", "60"); slice.setAttribute("cy", "60"); slice.setAttribute("r", "46");
      slice.setAttribute("pathLength", "100");
      slice.setAttribute("stroke", row.color);
      slice.setAttribute("stroke-dasharray", `${percent} ${100 - percent}`);
      slice.setAttribute("stroke-dashoffset", `${-offset}`);
      svg.append(slice);
      offset += percent;
    }
    const center = document.createElementNS(ns, "g");
    center.setAttribute("transform", "rotate(90 60 60)");
    const centerTotal = document.createElementNS(ns, "text");
    centerTotal.setAttribute("class", "zd-donut-total"); centerTotal.setAttribute("x", "60"); centerTotal.setAttribute("y", "58");
    centerTotal.textContent = total.toLocaleString();
    const centerCaption = document.createElementNS(ns, "text");
    centerCaption.setAttribute("class", "zd-donut-caption"); centerCaption.setAttribute("x", "60"); centerCaption.setAttribute("y", "69");
    centerCaption.textContent = "TOTAL";
    center.append(centerTotal, centerCaption); svg.append(center);
    const legend = document.createElement("ul");
    legend.className = "zd-chart-legend";
    for (const row of rows) {
      const item = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "zd-legend-dot"; dot.style.color = row.color; dot.style.background = row.color;
      const name = document.createElement("span"); name.textContent = row.label;
      const value = document.createElement("b"); value.textContent = `${row.value.toLocaleString()} · ${Math.round(row.value / total * 100)}%`;
      item.append(dot, name, value); legend.append(item);
    }
    container.append(svg, legend);
  }

  let visitorTimeline = [];
  let timelineRangeDays = 30;
  function renderVisitorTimeline(rangeDays = timelineRangeDays) {
    timelineRangeDays = rangeDays;
    const container = layer.querySelector('[data-chart="timeline"]');
    if (!container) return;
    container.replaceChildren();
    const values = rangeDays === "all" ? visitorTimeline : visitorTimeline.slice(-Number(rangeDays));
    const total = values.reduce((sum, point) => sum + point.visitors, 0);
    const summary = layer.querySelector("[data-timeline-visitors]");
    const trend = layer.querySelector("[data-timeline-trend]");
    if (summary) summary.textContent = total.toLocaleString();
    if (trend) {
      const midpoint = Math.floor(values.length / 2);
      const firstHalf = values.slice(0, midpoint).reduce((sum, point) => sum + point.visitors, 0);
      const secondHalf = values.slice(midpoint).reduce((sum, point) => sum + point.visitors, 0);
      const change = firstHalf ? Math.round((secondHalf - firstHalf) / firstHalf * 100) : secondHalf ? null : 0;
      trend.textContent = change === null ? "New activity in this view" : `${change > 0 ? "↗ +" : change < 0 ? "↘ " : "→ "}${change}% vs first half`;
      trend.style.color = change > 0 ? "#82e2d4" : change < 0 ? "#ffab80" : "#b3c2bd";
    }
    layer.querySelectorAll("[data-timeline-range]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.timelineRange === String(rangeDays)));
    });
    if (!values.length) {
      const empty = document.createElement("div");
      empty.className = "zd-timeline-empty";
      empty.textContent = "No visitor history is available yet.";
      container.append(empty);
      return;
    }

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "zd-timeline-svg");
    svg.setAttribute("viewBox", "0 0 1000 310");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", rangeDays === "all" ? "Daily opt-in visitor activity across all available history, up to 12 months" : `Daily opt-in visitor activity for the last ${rangeDays} days`);
    const make = (name, attrs = {}) => {
      const element = document.createElementNS(ns, name);
      Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, String(value)));
      return element;
    };
    const defs = make("defs");
    const fill = make("linearGradient", { id: "zd-timeline-fill", x1: "0", y1: "0", x2: "0", y2: "1" });
    fill.append(make("stop", { offset: "0%", "stop-color": "#ff9864", "stop-opacity": ".25" }));
    fill.append(make("stop", { offset: "55%", "stop-color": "#62d4c3", "stop-opacity": ".10" }));
    fill.append(make("stop", { offset: "100%", "stop-color": "#62d4c3", "stop-opacity": "0" }));
    const stroke = make("linearGradient", { id: "zd-timeline-line", x1: "0", y1: "0", x2: "1", y2: "0" });
    stroke.append(make("stop", { offset: "0%", "stop-color": "#ff9864" }));
    stroke.append(make("stop", { offset: "48%", "stop-color": "#ffba79" }));
    stroke.append(make("stop", { offset: "100%", "stop-color": "#82e2d4" }));
    defs.append(fill, stroke);
    svg.append(defs);

    const plot = { left: 64, right: 976, top: 28, bottom: 252 };
    const peak = Math.max(0, ...values.map((point) => point.visitors));
    const axisMax = Math.max(4, Math.ceil(peak * 1.15));
    const points = values.map((point, index) => ({
      ...point,
      x: plot.left + (values.length < 2 ? .5 : index / (values.length - 1)) * (plot.right - plot.left),
      y: plot.bottom - point.visitors / axisMax * (plot.bottom - plot.top),
    }));
    for (let tick = 0; tick <= 4; tick++) {
      const y = plot.bottom - tick / 4 * (plot.bottom - plot.top);
      svg.append(make("line", { x1: plot.left, x2: plot.right, y1: y, y2: y, class: "zd-timeline-grid" }));
      const label = make("text", { x: plot.left - 12, y: y + 3, class: "zd-timeline-y-label" });
      label.textContent = Math.round(axisMax * tick / 4).toLocaleString();
      svg.append(label);
    }

    const curvePath = (list) => {
      if (!list.length) return "";
      let path = `M ${list[0].x} ${list[0].y}`;
      for (let index = 0; index < list.length - 1; index++) {
        const previous = list[Math.max(0, index - 1)];
        const current = list[index];
        const next = list[index + 1];
        const after = list[Math.min(list.length - 1, index + 2)];
        const c1x = current.x + (next.x - previous.x) / 6;
        const c1y = current.y + (next.y - previous.y) / 6;
        const c2x = next.x - (after.x - current.x) / 6;
        const c2y = next.y - (after.y - current.y) / 6;
        path += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${next.x} ${next.y}`;
      }
      return path;
    };
    const line = curvePath(points);
    const area = `${line} L ${points.at(-1).x} ${plot.bottom} L ${points[0].x} ${plot.bottom} Z`;
    svg.append(make("path", { d: area, class: "zd-timeline-area" }));
    svg.append(make("path", { d: line, class: "zd-timeline-glow" }));
    svg.append(make("path", { d: line, class: "zd-timeline-line" }));

    const xLabelIndexes = [...new Set([0, Math.round((values.length - 1) / 3), Math.round((values.length - 1) * 2 / 3), values.length - 1])];
    xLabelIndexes.forEach((index) => {
      const point = points[index];
      const label = make("text", { x: point.x, y: 286, class: "zd-timeline-x-label" });
      label.textContent = new Date(`${point.date}T00:00:00Z`).toLocaleDateString(undefined, { month: "short", day: "numeric" });
      svg.append(label);
    });

    const guide = make("line", { x1: 0, x2: 0, y1: plot.top, y2: plot.bottom, class: "zd-timeline-guide", visibility: "hidden" });
    const marker = make("circle", { cx: 0, cy: 0, r: 5, class: "zd-timeline-point", visibility: "hidden" });
    const tooltip = make("g", { visibility: "hidden", "pointer-events": "none" });
    const tooltipBox = make("rect", { x: 0, y: 0, width: 150, height: 42, rx: 5, fill: "#151b1c", stroke: "#82e2d466" });
    const tooltipDate = make("text", { x: 11, y: 16, fill: "#a7b3ae", "font-size": 9, "font-family": "Inter, sans-serif" });
    const tooltipValue = make("text", { x: 11, y: 33, fill: "#fff8ed", "font-size": 12, "font-weight": 800, "font-family": "Inter, sans-serif" });
    tooltip.append(tooltipBox, tooltipDate, tooltipValue);
    svg.append(guide, marker, tooltip);
    points.forEach((point) => {
      const hit = make("circle", { cx: point.x, cy: point.y, r: 8, fill: "transparent", tabindex: 0, role: "button", "aria-label": `${point.date}: ${point.visitors} visitors` });
      const showPoint = () => {
        guide.setAttribute("x1", String(point.x)); guide.setAttribute("x2", String(point.x)); guide.setAttribute("visibility", "visible");
        marker.setAttribute("cx", String(point.x)); marker.setAttribute("cy", String(point.y)); marker.setAttribute("visibility", "visible");
        const boxX = Math.min(840, Math.max(66, point.x - 75));
        const boxY = point.y < 76 ? point.y + 16 : point.y - 54;
        tooltip.setAttribute("transform", `translate(${boxX} ${boxY})`);
        tooltip.setAttribute("visibility", "visible");
        tooltipDate.textContent = new Date(`${point.date}T00:00:00Z`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
        tooltipValue.textContent = `${point.visitors.toLocaleString()} opt-in visitors`;
      };
      hit.addEventListener("pointerenter", showPoint);
      hit.addEventListener("focus", showPoint);
      hit.addEventListener("pointerleave", () => { if (!hit.matches(":focus")) { guide.setAttribute("visibility", "hidden"); marker.setAttribute("visibility", "hidden"); tooltip.setAttribute("visibility", "hidden"); } });
      hit.addEventListener("blur", () => { guide.setAttribute("visibility", "hidden"); marker.setAttribute("visibility", "hidden"); tooltip.setAttribute("visibility", "hidden"); });
      svg.append(hit);
    });
    if (!peak) {
      const empty = make("text", { x: (plot.left + plot.right) / 2, y: (plot.top + plot.bottom) / 2, fill: "#81908b", "font-size": 13, "font-family": "Inter, sans-serif", "text-anchor": "middle" });
      empty.textContent = "No opt-in visits in this period yet";
      svg.append(empty);
    }
    container.append(svg);
  }

  layer.querySelectorAll("[data-timeline-range]").forEach((button) => {
    button.addEventListener("click", () => renderVisitorTimeline(button.dataset.timelineRange === "all" ? "all" : Number(button.dataset.timelineRange)));
  });

  layer.querySelector(".zd-admin-close").addEventListener("click", closeAdmin);
  layer.addEventListener("click", (event) => { if (event.target === layer) closeAdmin(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !layer.hidden) closeAdmin(); });
  layer.querySelector("[data-show-password]").addEventListener("click", (event) => {
    const input = layer.querySelector("#zd-admin-password");
    const visible = input.type === "text";
    input.type = visible ? "password" : "text";
    event.currentTarget.textContent = visible ? "Show" : "Hide";
  });

  async function loadStats() {
    error.textContent = "Loading your dashboard…";
    try {
      const response = await fetch("/api/analytics/stats", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load the stats.");
      visitorTimeline = Array.isArray(data.visitor_timeline)
        ? data.visitor_timeline.filter((point) => point && /^\d{4}-\d{2}-\d{2}$/.test(point.date)).map((point) => ({ date: point.date, visitors: Math.max(0, Number(point.visitors) || 0) }))
        : [];
      renderVisitorTimeline(timelineRangeDays);
      const overall = data.overall || data;
      layer.querySelector('[data-stat="overall_sessions"]').textContent = Number(overall.unique_sessions || 0).toLocaleString();
      layer.querySelector('[data-stat="overall_views"]').textContent = Number(overall.page_views || 0).toLocaleString();
      layer.querySelector('[data-stat="active_last_7d"]').textContent = Number(data.active_last_7d || 0).toLocaleString();
      const average = Number(overall.average_seconds || 0);
      layer.querySelector('[data-stat="overall_average"]').textContent = formatDuration(average, true);
      const total = Number(overall.total_seconds || 0);
      layer.querySelector('[data-stat="overall_time"]').textContent = formatDuration(total, true);
      const pageNames = { "/": "Home", "/play": "Online game", "/download": "Downloads" };
      renderDonut('[data-chart="pages"]', overall.pages, pageNames, { "/": "#ff762b", "/play": "#ffd166", "/download": "#66c7ed" });
      renderDonut('[data-chart="downloads"]', overall.downloads, { zip: "Game ZIP", apk: "Android APK", macos: "macOS app", windows: "Windows app", other: "Other" }, { zip: "#ff762b", apk: "#70d6a4", macos: "#66c7ed", windows: "#bc9cff", other: "#ffd166" });
      layer.querySelector("[data-updated]").textContent = `Updated ${new Date(data.generated_at || Date.now()).toLocaleString()}. Visitors are anonymous sessions, not verified individuals.`;
      error.textContent = "";
      form.hidden = true;
      loginIntro.hidden = true;
      dashboard.hidden = false;
    } catch (cause) {
      error.textContent = cause.message || "Could not load the stats.";
      if (error.textContent.includes("Sign in")) {
        form.hidden = false;
        dashboard.hidden = true;
        loginIntro.hidden = false;
      }
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "Signing in…";
    const password = layer.querySelector("#zd-admin-password").value;
    try {
      const response = await fetch("/api/analytics/login", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not sign in.");
      layer.querySelector("#zd-admin-password").value = "";
      await loadStats();
    } catch (cause) { error.textContent = cause.message || "Could not sign in."; }
  });

  layer.querySelector("[data-refresh]").addEventListener("click", loadStats);
  layer.querySelector("[data-logout]").addEventListener("click", async () => {
    await fetch("/api/analytics/logout", { method: "POST" }).catch(() => {});
    dashboard.hidden = true;
    form.hidden = false;
    loginIntro.hidden = false;
    error.textContent = "Signed out.";
  });

  const trigger = document.querySelector("#hero-title");
  let clicks = 0;
  let clickTimer;
  trigger?.addEventListener("click", () => {
    clicks++;
    clearTimeout(clickTimer);
    if (clicks >= 3) { clicks = 0; openAdmin(); }
    else clickTimer = setTimeout(() => { clicks = 0; }, 1600);
  });

  document.querySelectorAll("[data-analytics-preferences]").forEach((button) => button.addEventListener("click", () => showConsent(true)));
  showConsent();
  let hasConsent = false;
  try { hasConsent = localStorage.getItem(CONSENT_KEY) === "yes"; } catch {}
  if (hasConsent) {
    sendEvent("page_view");
    const flush = () => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      const seconds = Math.floor((now - lastEngagementAt) / 1000);
      if (seconds >= 5) {
        sendEvent("engagement", { seconds: Math.min(seconds, 60) }, true);
        lastEngagementAt = now;
      }
    };
    setInterval(flush, 15000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush();
      else lastEngagementAt = Date.now();
    });
    addEventListener("pagehide", flush);
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      let item = null;
      if (/\.zip(?:$|\?)/i.test(href)) item = "zip";
      else if (/\.apk(?:$|\?)/i.test(href)) item = "apk";
      else if (/\.dmg(?:$|\?)/i.test(href)) item = "macos";
      else if (/\.exe(?:$|\?)/i.test(href)) item = "windows";
      if (item) sendEvent("download_click", { item }, true);
    }, true);
  }

  const resetPreferences = document.querySelector("[data-analytics-preferences]");
  if (resetPreferences && analyticsConfigured) resetPreferences.hidden = false;
  if (!analyticsConfigured) {
    loginIntro.textContent = "This dashboard is waiting for its password and database key to be added in the website host settings.";
  }
})();
