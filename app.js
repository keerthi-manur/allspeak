(() => {
  "use strict";

  // ---------- storage helpers ----------
  const KEY = "allspeak.v1";
  const SYNC_KEY = "allspeak.sync";
  const SAVE_FILE = "allspeak-cs6120-save.json";
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  const pad = n => String(n).padStart(2, "0");
  const dayStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dayStr(new Date());
  const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); const dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + n); return dayStr(dt); };
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const CARDS = window.CARDS;
  const BYID = Object.fromEntries(CARDS.map(c => [c.id, c]));
  const ORDER = [...CARDS].sort((a, b) => a.pri - b.pri); // stable sort keeps authored order within a priority
  const INTERVAL = [0, 1, 2, 4]; // days until due, by box

  function freshState() {
    return { v: 1, start: today(), cards: {}, days: {}, settings: { target: 15, updated: 0 }, story: [1], updated: Date.now() };
  }
  let S = ls.get(KEY) || freshState();
  if (!S.settings) S.settings = { target: 15, updated: 0 };
  if (!S.story) S.story = [1];

  function save() { S.updated = Date.now(); ls.set(KEY, S); Sync.schedule(); }

  // ---------- derived stats ----------
  const totalXP = () => Object.values(S.cards).reduce((a, r) => a + (r.xp || 0), 0);
  function levelInfo(xp = totalXP()) {
    let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
    const cur = LEVELS[i], nxt = LEVELS[i + 1];
    return { n: i + 1, title: cur.title, xp, floor: cur.xp, next: nxt ? nxt.xp : null };
  }
  const doneToday = () => S.days[today()] || 0;
  function streak() {
    let d = today(), n = 0;
    if ((S.days[d] || 0) < 3) d = addDays(d, -1);
    while ((S.days[d] || 0) >= 3) { n++; d = addDays(d, -1); }
    return n;
  }
  function lastActive() { const ds = Object.keys(S.days).filter(k => S.days[k] > 0).sort(); return ds[ds.length - 1] || null; }
  function dayNumber() {
    const [y, m, d] = S.start.split("-").map(Number), [y2, m2, d2] = today().split("-").map(Number);
    return Math.round((new Date(y2, m2 - 1, d2) - new Date(y, m - 1, d)) / 864e5) + 1;
  }
  function mastery(topic) {
    const cs = CARDS.filter(c => c.topic === topic);
    const sum = cs.reduce((a, c) => a + Math.min((S.cards[c.id] || {}).box || 0, 3) / 3, 0);
    return cs.length ? sum / cs.length : 0;
  }

  // ---------- queue ----------
  function buildQueue(maxMinutes) {
    const t = today();
    const due = ORDER.filter(c => S.cards[c.id] && S.cards[c.id].due <= t);
    due.sort((a, b) => (S.cards[a.id].box - S.cards[b.id].box) || (a.pri - b.pri));
    const fresh = ORDER.filter(c => !S.cards[c.id]);
    let q = [...due, ...fresh];
    if (maxMinutes) {
      const out = []; let m = 0;
      for (const c of q) { if (m >= maxMinutes) break; out.push(c.id); m += c.mins; }
      return out;
    }
    return q.map(c => c.id);
  }

  // ---------- session ----------
  let session = null; // { queue:[ids], answered:Set, quick:bool }

  function startSession(quick) {
    const q = buildQueue(quick ? 10 : 0);
    session = { queue: q, answered: new Set(), quick };
    if (!q.length) { render("home", pick(LOKI.empty)); return; }
    render("card", quick ? pick(LOKI.quick) : null);
  }

  function grade(id, ok) {
    const c = BYID[id], t = today();
    const r = S.cards[id] || { box: 0, due: t, reps: 0, lapses: 0, xp: 0, last: 0 };
    const before = levelInfo().n;
    r.reps++;
    if (ok) {
      r.box = Math.min(r.box + 1, 3);
      r.xp += c.kind === "mcq" ? 10 : (c.type === "Flash" ? 5 : Math.max(5, c.mins * 3));
    } else {
      r.box = 0; r.lapses++; r.xp += 2;
      // bring it back later this session
      const pos = Math.min(session.queue.length, 4);
      session.queue.splice(pos, 0, id);
    }
    r.due = addDays(t, INTERVAL[r.box]);
    r.last = Date.now();
    S.cards[id] = r;
    if (!session.answered.has(id)) { session.answered.add(id); S.days[t] = (S.days[t] || 0) + 1; }
    const after = levelInfo().n;
    if (after > before && !S.story.includes(after)) S.story.push(after);
    save();
    return after > before ? after : 0;
  }

  // ---------- rendering ----------
  const app = document.getElementById("app");
  let pendingLevel = 0;

  function greeting() {
    const n = streak(), la = lastActive(), t = today(), h = new Date().getHours();
    if (!la) return pick(LOKI.greet.first);
    if (doneToday() >= S.settings.target) return pick(LOKI.greet.doneToday);
    if (la < addDays(t, -1)) return pick(LOKI.greet.skipped);
    if (n >= 2 && Math.random() < 0.5) return pick(LOKI.greet.streak).replace("{n}", n);
    if (h < 5 || h >= 23) return pick(LOKI.greet.late);
    if (h < 12) return pick(LOKI.greet.morning);
    if (h < 17) return pick(LOKI.greet.midday);
    return pick(LOKI.greet.evening);
  }

  function bubble(text) {
    return `<div class="loki"><div class="sigil" aria-hidden="true">L</div><div class="say"><span class="who">Loki</span><p>${esc(text)}</p></div></div>`;
  }

  function nav(active) {
    const b = (k, label) => `<button class="tab ${active === k ? "on" : ""}" data-go="${k}">${label}</button>`;
    return `<nav>${b("home", "Home")}${b("story", "Story")}${b("settings", "Settings")}</nav>`;
  }

  function syncBadge() {
    const st = Sync.status();
    return `<button class="sync ${st.cls}" data-go="settings" title="Sync">${esc(st.text)}</button>`;
  }

  function renderHome(msg) {
    const L = levelInfo(), done = doneToday(), tgt = S.settings.target;
    const pctXP = L.next ? (L.xp - L.floor) / (L.next - L.floor) : 1;
    const seen = Object.keys(S.cards).length;
    const topics = Object.entries(TOPICS).map(([k, name]) => {
      const m = mastery(k);
      return `<li><span>${esc(name)}</span><div class="bar sm"><i style="width:${Math.round(m * 100)}%"></i></div><b>${Math.round(m * 100)}%</b></li>`;
    }).join("");
    app.innerHTML = `
      <header><h1>Allspeak <small>CS 6120</small></h1>${syncBadge()}</header>
      ${bubble(msg || greeting())}
      <section class="stats">
        <div><span class="k">Level ${L.n}</span><span class="v">${esc(L.title)}</span>
          <div class="bar"><i style="width:${Math.round(pctXP * 100)}%"></i></div>
          <span class="sub">${L.xp} XP${L.next ? ` · ${L.next - L.xp} to next` : " · max level"}</span></div>
        <div class="row">
          <div class="pill"><span class="k">Today</span><span class="v">${done}/${tgt}</span></div>
          <div class="pill"><span class="k">Streak</span><span class="v">${streak()}d</span></div>
          <div class="pill"><span class="k">Day</span><span class="v">${Math.min(dayNumber(), 99)}</span></div>
          <div class="pill"><span class="k">Seen</span><span class="v">${seen}/${CARDS.length}</span></div>
        </div>
        <div class="bar today"><i style="width:${Math.min(100, Math.round(done / tgt * 100))}%"></i></div>
      </section>
      <div class="actions">
        <button class="primary" data-act="start">${done >= tgt ? "Keep going" : done ? "Continue today's cards" : "Start today's cards"}</button>
        <button class="ghost" data-act="quick">Got 10 minutes?</button>
      </div>
      <section class="topics"><h2>Mastery by topic</h2><ul>${topics}</ul></section>
      ${nav("home")}`;
  }

  function renderCard(msg) {
    if (!session || !session.queue.length) { session = null; render("home", pick(LOKI.empty)); return; }
    const id = session.queue[0], c = BYID[id], rec = S.cards[id];
    const tag = rec ? (rec.box === 0 ? "Review: missed before" : "Review") : "New";
    let body = "";
    if (c.kind === "mcq") {
      body = `<p class="hint">${c.multi ? "Select all that apply." : "Select one."}</p>
        <div class="choices">${c.choices.map((ch, i) => `<button class="choice" data-i="${i}"><span class="ltr">${String.fromCharCode(65 + i)}</span><span>${esc(ch)}</span></button>`).join("")}</div>
        <div class="actions"><button class="primary" data-act="check" disabled>Check</button></div>`;
    } else {
      body = `<p class="hint">Work it out on paper first.</p><div class="actions"><button class="primary" data-act="reveal">Reveal answer</button></div>`;
    }
    app.innerHTML = `
      <header><button class="back" data-go="home" aria-label="Back to home">←</button>
        <div class="meta"><span class="chip">${esc(TOPICS[c.topic])}</span><span class="chip alt">${esc(c.type)}</span><span class="mins">~${c.mins} min · ${tag}</span></div>
        <span class="count">${doneToday()}/${S.settings.target}</span></header>
      ${msg ? bubble(msg) : ""}
      <article class="card">${c.q}${body}<div id="result"></div></article>`;
    window.scrollTo(0, 0);
  }

  function showResult(html, ok, line) {
    const r = document.getElementById("result");
    r.innerHTML = `${html}${line ? bubble(line) : ""}
      <div class="actions"><button class="primary" data-act="next">Next card</button><button class="ghost" data-act="stop">Done for now</button></div>`;
    r.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderStory() {
    const L = levelInfo();
    const items = STORY.map(ch => ch.level <= L.n
      ? `<details ${ch.level === L.n ? "open" : ""}><summary>${esc(ch.title)}</summary><p>${esc(ch.text)}</p></details>`
      : `<div class="locked">${esc(ch.title)} <span>· unlocks at level ${ch.level}</span></div>`).join("");
    app.innerHTML = `<header><h1>The Broken Allspeak</h1>${syncBadge()}</header>
      ${bubble("My story, in chapters. Earn XP and I'll tell you more. I don't give anything away for free.")}
      <section class="story">${items}</section>${nav("story")}`;
  }

  function renderSettings(note) {
    const cfg = Sync.config();
    app.innerHTML = `<header><h1>Settings</h1>${syncBadge()}</header>
      <section class="panel">
        <h2>Daily target</h2>
        <p class="sub">Cards per day. Roughly: 8 ≈ 1 hour, 15 ≈ 2 hours, 25 ≈ 3+ hours.</p>
        <div class="target"><input type="range" min="5" max="40" step="1" value="${S.settings.target}" id="target"><b id="tv">${S.settings.target}</b></div>
      </section>
      <section class="panel">
        <h2>Sync with GitHub Gist</h2>
        ${cfg.token ? `<p class="sub">Connected. Save file: <code>${SAVE_FILE}</code>${cfg.gistId ? ` in gist <code>${esc(cfg.gistId.slice(0, 8))}…</code>` : ""}.</p>
          <div class="actions"><button class="ghost" data-act="syncnow">Sync now</button><button class="ghost danger" data-act="disconnect">Disconnect</button></div>`
        : `<p class="sub">Create a GitHub personal access token with only gist access (classic token: tick <b>gist</b>; fine-grained token: Account permissions → Gists → Read and write). Paste the same token on each device.</p>
          <input type="password" id="token" placeholder="ghp_… or github_pat_…" autocomplete="off">
          <div class="actions"><button class="primary" data-act="connect">Connect</button></div>`}
        ${note ? `<p class="note">${esc(note)}</p>` : ""}
      </section>
      <section class="panel">
        <h2>Backup code</h2>
        <p class="sub">Copy this code on one device and paste it on another. Progress is merged, never lost.</p>
        <div class="actions"><button class="ghost" data-act="export">Copy my code</button></div>
        <textarea id="imp" rows="3" placeholder="Paste a code here"></textarea>
        <div class="actions"><button class="ghost" data-act="import">Merge pasted code</button></div>
      </section>
      <section class="panel">
        <h2>Reset</h2>
        <div class="actions"><button class="ghost danger" data-act="reset">Erase progress on this device</button></div>
      </section>
      ${nav("settings")}`;
  }

  let screen = "home";
  function render(s, msg) {
    screen = s;
    if (s === "home") renderHome(msg);
    else if (s === "card") renderCard(msg);
    else if (s === "story") renderStory();
    else if (s === "settings") renderSettings(msg);
    if (pendingLevel) { const n = pendingLevel; pendingLevel = 0; levelModal(n); }
  }

  function levelModal(n) {
    const ch = STORY.find(x => x.level === n);
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="box"><span class="k">Level ${n}</span><h2>${esc(LEVELS[n - 1].title)}</h2>
      ${ch ? `<h3>${esc(ch.title)}</h3><p>${esc(ch.text)}</p>` : ""}
      <button class="primary" data-close>Onward</button></div>`;
    document.body.appendChild(m);
    m.addEventListener("click", e => { if (e.target.closest("[data-close]") || e.target === m) m.remove(); });
  }

  // ---------- events ----------
  let selected = new Set();
  app.addEventListener("click", async e => {
    const go = e.target.closest("[data-go]");
    if (go) { if (go.dataset.go !== "settings" || screen !== "settings") { selected.clear(); render(go.dataset.go); } return; }

    const choice = e.target.closest(".choice");
    if (choice && !choice.disabled) {
      const c = BYID[session.queue[0]], i = +choice.dataset.i;
      if (c.multi) { selected.has(i) ? selected.delete(i) : selected.add(i); }
      else { selected = new Set([i]); }
      app.querySelectorAll(".choice").forEach(b => b.classList.toggle("sel", selected.has(+b.dataset.i)));
      app.querySelector('[data-act="check"]').disabled = selected.size === 0;
      return;
    }

    const act = e.target.closest("[data-act]");
    if (!act) return;
    const a = act.dataset.act;

    if (a === "start") { selected.clear(); startSession(false); }
    else if (a === "quick") { selected.clear(); startSession(true); }
    else if (a === "check") {
      const id = session.queue[0], c = BYID[id];
      const right = new Set(c.correct);
      const ok = right.size === selected.size && [...right].every(i => selected.has(i));
      app.querySelectorAll(".choice").forEach(b => {
        const i = +b.dataset.i; b.disabled = true;
        if (right.has(i)) b.classList.add("right"); else if (selected.has(i)) b.classList.add("wrong");
      });
      act.closest(".actions").remove();
      session.queue.shift();
      const lv = grade(id, ok);
      if (lv) pendingLevel = lv;
      const ans = `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "Correct" : "Not quite"} · answer: ${c.correct.map(i => String.fromCharCode(65 + i)).join(", ")}</div>${c.why ? `<div class="why">${c.why}</div>` : ""}`;
      showResult(ans, ok, pick(ok ? LOKI.correct : LOKI.wrong));
      selected.clear();
      if (pendingLevel) { const n = pendingLevel; pendingLevel = 0; levelModal(n); }
    }
    else if (a === "reveal") {
      const c = BYID[session.queue[0]];
      act.closest(".actions").remove();
      const r = document.getElementById("result");
      r.innerHTML = `<div class="answer"><span class="k">Answer</span>${c.a}</div>${c.why ? `<div class="why">${c.why}</div>` : ""}
        ${bubble(pick(LOKI.reveal))}
        <div class="actions"><button class="primary ok" data-act="got">Got it</button><button class="ghost no" data-act="missed">Missed it</button></div>`;
      r.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    else if (a === "got" || a === "missed") {
      const id = session.queue.shift(), ok = a === "got";
      const lv = grade(id, ok);
      if (lv) pendingLevel = lv;
      act.closest(".actions").remove();
      const r = document.getElementById("result");
      r.insertAdjacentHTML("beforeend", `${bubble(pick(ok ? LOKI.gotIt : LOKI.missedIt))}
        <div class="actions"><button class="primary" data-act="next">Next card</button><button class="ghost" data-act="stop">Done for now</button></div>`);
      if (pendingLevel) { const n = pendingLevel; pendingLevel = 0; levelModal(n); }
    }
    else if (a === "next") {
      if (session && session.quick && session.queue.length === 0) { session = null; render("home", "Raid complete. Ten well-spent minutes."); return; }
      const hit = doneToday() === S.settings.target && !session.toldTarget;
      if (hit) session.toldTarget = true;
      render("card", hit ? pick(LOKI.greet.doneToday) : null);
    }
    else if (a === "stop") { session = null; render("home"); }
    else if (a === "connect") {
      const tok = (document.getElementById("token").value || "").trim();
      if (!tok) return;
      act.disabled = true; act.textContent = "Connecting…";
      const res = await Sync.connect(tok);
      render("settings", res);
    }
    else if (a === "syncnow") { const res = await Sync.syncNow(); render("settings", res); }
    else if (a === "disconnect") { Sync.disconnect(); render("settings", "Disconnected. Your progress stays on this device and in the gist."); }
    else if (a === "export") {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      try { await navigator.clipboard.writeText(code); render("settings", "Copied. Paste it on your other device."); }
      catch { document.getElementById("imp").value = code; render("settings", "Couldn't copy automatically. Select the code in the box and copy it."); document.getElementById("imp").value = code; }
    }
    else if (a === "import") {
      const raw = (document.getElementById("imp").value || "").trim();
      try { const other = JSON.parse(decodeURIComponent(escape(atob(raw)))); S = merge(S, other); save(); render("settings", "Merged."); }
      catch { render("settings", "That code didn't work. Copy the whole thing and try again."); }
    }
    else if (a === "reset") {
      if (confirm("Erase all progress on this device? If sync is on, the gist keeps its copy and will merge back next sync.")) { S = freshState(); save(); render("home"); }
    }
  });

  app.addEventListener("input", e => {
    if (e.target.id === "target") {
      S.settings.target = +e.target.value; S.settings.updated = Date.now();
      document.getElementById("tv").textContent = e.target.value; save();
    }
  });

  // ---------- merge ----------
  function merge(a, b) {
    if (!b || typeof b !== "object" || !b.cards) return a;
    const out = { ...a, cards: { ...a.cards }, days: { ...a.days } };
    for (const [id, r] of Object.entries(b.cards)) {
      if (!BYID[id]) continue;
      const mine = out.cards[id];
      if (!mine || (r.last || 0) > (mine.last || 0)) out.cards[id] = r;
    }
    for (const [d, n] of Object.entries(b.days || {})) out.days[d] = Math.max(out.days[d] || 0, n);
    if (b.settings && (b.settings.updated || 0) > (out.settings.updated || 0)) out.settings = b.settings;
    if (b.start && b.start < out.start) out.start = b.start;
    out.story = [...new Set([...(a.story || []), ...(b.story || [])])];
    return out;
  }

  // ---------- GitHub Gist sync ----------
  const Sync = (() => {
    let cfg = ls.get(SYNC_KEY) || {};
    let state = { cls: cfg.token ? "idle" : "off", text: cfg.token ? "Sync on" : "Sync off", at: 0 };
    let timer = null, busy = false;
    const API = "https://api.github.com";
    const headers = () => ({ Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" });

    function set(cls, text) { state = { cls, text, at: Date.now() }; const b = document.querySelector(".sync"); if (b) { b.className = `sync ${cls}`; b.textContent = text; } }
    async function api(path, opts = {}) {
      const r = await fetch(API + path, { ...opts, headers: { ...headers(), ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
      if (r.status === 401) throw new Error("GitHub rejected the token (401). Check it has gist access and hasn't expired.");
      if (r.status === 403 || r.status === 404) throw new Error(`GitHub said ${r.status}. The token may lack gist permission.`);
      if (!r.ok) throw new Error(`GitHub error ${r.status}.`);
      return r.json();
    }
    async function findOrCreate() {
      if (cfg.gistId) return cfg.gistId;
      for (let page = 1; page <= 5; page++) {
        const list = await api(`/gists?per_page=100&page=${page}`);
        const hit = list.find(g => g.files && g.files[SAVE_FILE]);
        if (hit) return hit.id;
        if (list.length < 100) break;
      }
      const g = await api("/gists", { method: "POST", body: JSON.stringify({ description: "Allspeak CS 6120 study progress", public: false, files: { [SAVE_FILE]: { content: JSON.stringify(S) } } }) });
      return g.id;
    }
    async function pull() {
      const g = await api(`/gists/${cfg.gistId}`);
      const f = g.files && g.files[SAVE_FILE];
      if (!f) return null;
      let content = f.content;
      if (f.truncated && f.raw_url) content = await (await fetch(f.raw_url)).text();
      try { return JSON.parse(content); } catch { return null; }
    }
    async function push() {
      await api(`/gists/${cfg.gistId}`, { method: "PATCH", body: JSON.stringify({ files: { [SAVE_FILE]: { content: JSON.stringify(S) } } }) });
    }
    async function syncNow() {
      if (!cfg.token) return "Sync is off.";
      if (!navigator.onLine) { set("warn", "Offline · saved here"); return "You're offline. Progress is saved on this device and will sync later."; }
      if (busy) return "Sync already running.";
      busy = true; set("busy", "Syncing…");
      try {
        cfg.gistId = await findOrCreate(); ls.set(SYNC_KEY, cfg);
        const remote = await pull();
        if (remote) { S = merge(S, remote); ls.set(KEY, S); }
        await push();
        set("ok", "Synced");
        if (screen === "home") renderHome();
        return "Synced.";
      } catch (err) {
        set("err", "Sync error");
        return err.message || "Sync failed.";
      } finally { busy = false; }
    }
    return {
      config: () => cfg,
      status: () => state,
      schedule() { if (!cfg.token) return; clearTimeout(timer); timer = setTimeout(syncNow, 2500); },
      syncNow,
      async connect(tok) { cfg = { token: tok }; ls.set(SYNC_KEY, cfg); const r = await syncNow(); if (r !== "Synced.") { cfg = {}; ls.set(SYNC_KEY, cfg); set("off", "Sync off"); return r; } return "Connected and synced. Paste the same token on your other device."; },
      disconnect() { cfg = {}; ls.set(SYNC_KEY, cfg); set("off", "Sync off"); },
      flush() {
        if (!cfg.token || !cfg.gistId) return;
        try { fetch(`${API}/gists/${cfg.gistId}`, { method: "PATCH", keepalive: true, headers: { ...headers(), "Content-Type": "application/json" }, body: JSON.stringify({ files: { [SAVE_FILE]: { content: JSON.stringify(S) } } }) }); } catch {}
      }
    };
  })();

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") Sync.flush();
    else Sync.syncNow();
  });
  window.addEventListener("online", () => Sync.syncNow());

  // ---------- boot ----------
  window.__allspeak = { merge, get state() { return S; } }; // for testing
  render("home");
  Sync.syncNow();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
