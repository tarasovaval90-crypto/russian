(() => {
  "use strict";
  const DAYS = window.DAYS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PAL = ["#f7f4ed", "#e8d9ed", "#d2b3db", "#e9f3ff", "#a9c0f0"];
  const BULBS = ["#e8d9ed", "#d2b3db", "#e9f3ff", "#f7f4ed", "#7f9fe6"];
  const MONTH = "декабря";
  const esc = (s) => String(s).replace(/ ([?!:;])/g, " $1").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[(Math.random() * a.length) | 0];

  /* ---------- Прогресс ---------- */
  const KEY = "advent-ru-v1";
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const params = new URLSearchParams(location.search);
  if (params.has("test")) params.get("test") === "0" ? store.del("advent-ru-test") : store.set("advent-ru-test", "1");
  if (params.has("reset")) store.del(KEY);
  const testMode = store.get("advent-ru-test") === "1";

  let state = { opened: [], done: {} };
  try { state = Object.assign(state, JSON.parse(store.get(KEY) || "{}")); } catch (e) {}
  const save = () => store.set(KEY, JSON.stringify(state));
  const isOpened = (d) => state.opened.includes(d);

  function unlockedUpTo() {
    if (testMode) return 24;
    const n = new Date(), m = n.getMonth();
    if (m === 11) return Math.min(24, n.getDate());
    if (m === 0) return 24;
    return 0;
  }
  const todayNum = () => { const n = new Date(); return n.getMonth() === 11 && n.getDate() <= 24 ? n.getDate() : 0; };

  /* ---------- Небо и эффекты ---------- */
  const sky = $("#sky"), sctx = sky.getContext("2d");
  const fx = $("#fx"), fctx = fx.getContext("2d");
  let W = 0, H = 0, DPR = 1, stars = [], flares = [], flakes = [], shooters = [], parts = [];
  let nextShoot = 0;

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    for (const c of [sky, fx]) { c.width = W * DPR; c.height = H * DPR; }
    sctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const area = W * H;
    stars = Array.from({ length: Math.min(700, Math.round(area / 1500)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.pow(Math.random(), 3) * 1.5 + .35,
      p: Math.random() * 6.3, s: rand(.6, 2.4), c: pick(PAL), z: rand(.02, .12)
    }));
    flares = Array.from({ length: Math.round(area / 45000) + 5 }, () => ({
      x: Math.random() * W, y: Math.random() * H * .9, r: rand(4, 11), p: Math.random() * 6.3, s: rand(.4, 1.1), c: pick(PAL), z: rand(.05, .15)
    }));
    flakes = Array.from({ length: Math.min(110, Math.round(W / 6)) }, () => newFlake(true));
  }
  function newFlake(anyY) {
    return { x: Math.random() * W, y: anyY ? Math.random() * H : -10, r: rand(.6, 2.6), vy: rand(.18, .7), sw: Math.random() * 6.3, sp: rand(.005, .02), a: rand(.35, .9) };
  }

  function sparklePath(ctx, x, y, r, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.fill(); ctx.restore();
  }
  function glow(ctx, x, y, r, color, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hexA(color, a)); g.addColorStop(1, hexA(color, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
  }
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }

  function drawSky(t) {
    sctx.clearRect(0, 0, W, H);
    const sc = window.scrollY || 0;
    for (const s of stars) {
      const a = .25 + .75 * (.5 + .5 * Math.sin(t * .001 * s.s + s.p));
      const y = ((s.y - sc * s.z) % H + H) % H;
      sctx.fillStyle = hexA(s.c, a);
      sctx.beginPath(); sctx.arc(s.x, y, s.r, 0, 6.3); sctx.fill();
    }
    sctx.globalCompositeOperation = "lighter";
    for (const f of flares) {
      const k = .5 + .5 * Math.sin(t * .001 * f.s + f.p);
      const y = ((f.y - sc * f.z) % H + H) % H;
      glow(sctx, f.x, y, f.r * 2.4, f.c, .22 * k);
      sctx.fillStyle = hexA(f.c, .35 + .65 * k);
      sparklePath(sctx, f.x, y, f.r * (.55 + .45 * k), t * .0002 * f.s);
    }
    // падающие звёзды
    if (!reduce && t > nextShoot) {
      nextShoot = t + rand(2500, 6500);
      const fromLeft = Math.random() < .5;
      shooters.push({ x: fromLeft ? rand(-50, W * .4) : rand(W * .6, W + 50), y: rand(-20, H * .35), vx: (fromLeft ? 1 : -1) * rand(7, 11), vy: rand(2.5, 4.5), life: 0, max: rand(50, 80) });
    }
    for (let i = shooters.length - 1; i >= 0; i--) {
      const s = shooters[i]; s.life++; s.x += s.vx; s.y += s.vy;
      const k = Math.sin(Math.PI * s.life / s.max);
      const g = sctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
      g.addColorStop(0, `rgba(247,244,237,${.95 * k})`); g.addColorStop(.3, `rgba(210,179,219,${.4 * k})`); g.addColorStop(1, "rgba(210,179,219,0)");
      sctx.strokeStyle = g; sctx.lineWidth = 1.6; sctx.lineCap = "round";
      sctx.beginPath(); sctx.moveTo(s.x, s.y); sctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); sctx.stroke();
      glow(sctx, s.x, s.y, 8, "#f7f4ed", .6 * k);
      if (s.life >= s.max) shooters.splice(i, 1);
    }
    sctx.globalCompositeOperation = "source-over";
    // снег
    for (const f of flakes) {
      if (!reduce) { f.y += f.vy; f.sw += f.sp; f.x += Math.sin(f.sw) * .35; }
      if (f.y > H + 10) Object.assign(f, newFlake(false));
      sctx.fillStyle = `rgba(247,244,237,${f.a})`;
      sctx.beginPath(); sctx.arc(f.x, f.y, f.r, 0, 6.3); sctx.fill();
      if (f.r > 2) glow(sctx, f.x, f.y, f.r * 3, "#e9f3ff", .15);
    }
  }

  function burst(x, y, n = 30, power = 1) {
    if (reduce) n = Math.min(n, 10);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = rand(1.2, 5.5) * power;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - rand(0, 1.5), life: 0, max: rand(45, 95), r: rand(2, 6.5), rot: Math.random() * 6, vr: rand(-.15, .15), c: pick(PAL), star: Math.random() < .7, g: .045 });
    }
  }
  function burstAt(el, n, power) {
    const r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, n, power);
  }
  function celebrate() {
    const waves = reduce ? 1 : 4;
    for (let w = 0; w < waves; w++) setTimeout(() => burst(rand(W * .2, W * .8), rand(H * .2, H * .55), 46, 1.3), w * 260);
    // золотой дождь сверху
    for (let i = 0; i < (reduce ? 10 : 60); i++) parts.push({ x: Math.random() * W, y: rand(-80, -5), vx: rand(-.4, .4), vy: rand(1.5, 3.5), life: 0, max: rand(120, 200), r: rand(2, 5), rot: 0, vr: rand(-.1, .1), c: pick(PAL), star: true, g: .01 });
  }
  function trail(x, y) {
    if (reduce || parts.length > 500) return;
    parts.push({ x: x + rand(-4, 4), y: y + rand(-4, 4), vx: rand(-.5, .5), vy: rand(-.2, .8), life: 0, max: rand(30, 55), r: rand(1.5, 3.5), rot: Math.random() * 6, vr: rand(-.1, .1), c: pick(PAL), star: true, g: .02 });
  }

  function drawFx() {
    fctx.clearRect(0, 0, W, H);
    if (!parts.length) return;
    fctx.globalCompositeOperation = "lighter";
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life++;
      p.vx *= .975; p.vy = p.vy * .975 + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      const k = 1 - p.life / p.max;
      if (k <= 0) { parts.splice(i, 1); continue; }
      const tw = .6 + .4 * Math.sin(p.life * .5 + p.rot * 3);
      glow(fctx, p.x, p.y, p.r * 3, p.c, .28 * k);
      fctx.fillStyle = hexA(p.c, k * tw);
      if (p.star) sparklePath(fctx, p.x, p.y, p.r * (.6 + .4 * k), p.rot);
      else { fctx.beginPath(); fctx.arc(p.x, p.y, p.r * .45, 0, 6.3); fctx.fill(); }
    }
    fctx.globalCompositeOperation = "source-over";
  }

  let running = true;
  function loop(t) {
    if (running) { drawSky(t); drawFx(); }
    requestAnimationFrame(loop);
  }
  document.addEventListener("visibilitychange", () => { running = !document.hidden; });

  let lastTrail = 0;
  addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastTrail < 28) return;
    lastTrail = now; trail(e.clientX, e.clientY);
  }, { passive: true });
  addEventListener("pointerdown", (e) => { if (!reduce) burst(e.clientX, e.clientY, 7, .45); }, { passive: true });

  /* ---------- Озвучка ---------- */
  let ruVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices();
    const ru = vs.filter((v) => /^ru[-_]RU/i.test(v.lang));
    const pref = ["Milena", "Yuri", "Katya", "Google русский", "Svetlana", "Dariya", "Dmitry"];
    ruVoice = pref.map((n) => ru.find((v) => v.name.includes(n))).find(Boolean) || ru.find((v) => v.localService) || ru[0] || vs.find((v) => /^ru/i.test(v.lang)) || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function speak(text, btn) {
    if (!("speechSynthesis" in window)) { toast("Speech is not available in this browser"); return; }
    const clean = text.replace(/\([а-я]+\)/g, "").replace(/…/g, "").replace(/\s\/\s/g, ", ");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "ru-RU"; if (ruVoice) u.voice = ruVoice; u.rate = .82; u.pitch = 1.02;
    $$(".talking").forEach((b) => b.classList.remove("talking"));
    if (btn) { btn.classList.add("talking"); u.onend = u.onerror = () => btn.classList.remove("talking"); }
    speechSynthesis.speak(u);
  }
  const isRussian = (s) => /[а-яё]/i.test(s);
  const ICON_SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* ---------- Тост ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Созвездие ---------- */
  const MAP_PTS = (() => {
    const pts = [];
    // ствол: дни 1–3
    [[150, 222], [150, 209], [150, 196]].forEach((p) => pts.push(p));
    // ярусы ёлки снизу вверх, змейкой: 6, 5, 4, 3, 2, 1
    const rows = [6, 5, 4, 3, 2, 1], ys = [178, 148, 118, 90, 64, 40];
    rows.forEach((n, ri) => {
      const span = n === 1 ? 0 : 36 * (n - 1);
      const row = Array.from({ length: n }, (_, i) => [150 - span / 2 + i * 36 + (ri % 2 ? 2 : -2) * Math.sin(i * 2.1), ys[ri] + 4 * Math.sin(i * 1.7 + ri)]);
      (ri % 2 ? row.reverse() : row).forEach((p) => pts.push(p));
    });
    return pts;
  })();

  function renderMap() {
    const svg = $("#map"), today = todayNum();
    let h = '<defs><radialGradient id="halo"><stop offset="0" stop-color="#d2b3db" stop-opacity=".55"/><stop offset="1" stop-color="#d2b3db" stop-opacity="0"/></radialGradient></defs>';
    h += `<path class="guide" d="M${MAP_PTS.map((p) => p.join(",")).join(" L")}"/>`;
    for (let i = 1; i < 24; i++) {
      if (isOpened(i) && isOpened(i + 1)) {
        const [a, b] = [MAP_PTS[i - 1], MAP_PTS[i]];
        h += `<path class="link" style="animation-delay:${i * 40}ms" d="M${a.join(",")} L${b.join(",")}"/>`;
      }
    }
    MAP_PTS.forEach((p, i) => {
      const d = i + 1, on = isOpened(d);
      if (d === 24) {
        const r = on ? 11 : 8, [x, y] = p;
        if (on) h += `<circle class="halo" cx="${x}" cy="${y}" r="26"/>`;
        h += `<path class="apex ${on ? "on" : ""}" d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z"/>`;
        return;
      }
      if (on) h += `<circle class="halo" cx="${p[0]}" cy="${p[1]}" r="${state.done[d] ? 11 : 8}"/>`;
      h += `<circle class="pt ${on ? "on" : ""} ${d === today ? "today" : ""}" style="animation-delay:${(i * 0.37) % 3}s" cx="${p[0]}" cy="${p[1]}" r="${on ? (state.done[d] ? 3.2 : 2.6) : 2}"/>`;
      if (d > 3) h += `<text class="lbl ${on ? "on" : ""}" x="${p[0].toFixed(1)}" y="${(p[1] + 11).toFixed(1)}">${d}</text>`;
    });
    svg.innerHTML = h;
    const opened = state.opened.length, stars = Object.keys(state.done).length;
    $("#stat-open").textContent = `${opened} of 24 lit`;
    $("#stat-stars").textContent = `★ ${stars} ${stars === 1 ? "star" : "stars"}`;
  }
  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  /* ---------- Гирлянда ---------- */
  const garland = $("#garland");
  let cols = 0, opening = false;
  const WIRE = '<svg class="wire" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0,6 Q50,42 100,6"/><path d="M0,8 Q50,39 100,8"/></svg>';

  function renderGarland() {
    cols = innerWidth >= 900 ? 6 : 4;
    const up = unlockedUpTo(), today = todayNum();
    let h = "";
    for (let r = 0; r < 24 / cols; r++) {
      h += `<div class="row">${WIRE}<div class="row-grid" style="--cols:${cols}">`;
      for (let c = 0; c < cols; c++) {
        const d = r * cols + c + 1, day = DAYS[d - 1];
        const opened = isOpened(d), locked = d > up;
        const cls = ["win", locked ? "locked" : opened ? "open" : "ready", d === today ? "today" : "", state.done[d] ? "done" : ""].join(" ");
        const label = `December ${d}, ${day.en}${locked ? ", locked" : opened ? ", opened" : ", ready to open"}`;
        h += `<div class="slot ${opened ? "lit" : ""}" style="--c:${BULBS[d % BULBS.length]};--d:${((d * 0.53) % 2.8).toFixed(2)}s">
          <span class="cord"></span><span class="bulb"></span>
          <button class="${cls}" data-day="${d}" aria-label="${esc(label)}">
            <span class="inside"><span class="g">${day.icon}︎</span><span class="n">${d}</span></span>
            <span class="shutter l"></span><span class="shutter r"></span>
            <span class="face"><b>${d}</b><small>${locked ? "❄" : "дек"}</small></span>
            <span class="badge">★</span>
          </button></div>`;
      }
      h += "</div></div>";
    }
    garland.innerHTML = h;
    hang();
  }
  function hang() {
    $$(".row", garland).forEach((row) => {
      const w = row.clientWidth;
      $$(".slot", row).forEach((s) => {
        const t = (s.offsetLeft + s.offsetWidth / 2) / w;
        s.style.setProperty("--sag", (6 + 72 * t * (1 - t)).toFixed(1) + "px");
      });
    });
  }

  garland.addEventListener("click", (e) => {
    const win = e.target.closest(".win");
    if (!win || opening || currentDay) return;
    const d = +win.dataset.day;
    if (win.classList.contains("locked")) {
      win.classList.remove("nope"); void win.offsetWidth; win.classList.add("nope");
      const n = new Date();
      toast(n.getMonth() < 11 && !testMode ? "The calendar wakes up on December 1 ✦" : `This window opens on December ${d} ✦`);
      return;
    }
    if (!isOpened(d)) {
      state.opened.push(d); save();
      win.classList.remove("ready"); win.classList.add("open");
      win.closest(".slot").classList.add("lit");
      burstAt(win, 50, 1.1);
      setTimeout(() => burstAt(win.closest(".slot").querySelector(".bulb"), 14, .5), 200);
      renderMap();
      opening = true;
      setTimeout(() => { opening = false; openDay(d); }, reduce ? 200 : 900);
    } else {
      burstAt(win, 12, .6);
      openDay(d);
    }
  });

  /* ---------- Окно дня ---------- */
  const sheet = $("#sheet"), sheetIn = $("#sheet-in");
  let currentDay = 0;

  function openDay(d, fromHistory) {
    currentDay = d;
    const day = DAYS[d - 1];
    sheetIn.innerHTML = `
      <div class="sheet-top">
        <button class="round" id="close" aria-label="Close">${ICON_X}</button>
        <span class="date">${d} ${MONTH}</span>
        <span style="width:44px"></span>
      </div>
      <div class="hero">
        <span class="glyph" aria-hidden="true">${day.icon}︎</span>
        <h2 id="day-title">${esc(day.title)}</h2>
        <p>Day ${d}. ${esc(day.en)}</p>
      </div>
      <section class="sec">
        <h3 class="sec-h">Cards</h3>
        <div class="cards" id="cards">${day.cards.map((c, i) => `
          <div class="card" data-i="${i}">
            <div class="card-in" role="button" tabindex="0" aria-label="${esc(c[0])}. Flip">
              <div class="face-f">
                <div class="c-top"><span>${i + 1} / ${day.cards.length}</span><button class="speak" data-say="${esc(c[0])}" aria-label="Listen">${ICON_SPEAK}</button></div>
                <p class="c-fr">${esc(c[0])}</p>
                <p class="c-hint">tap to see the translation</p>
              </div>
              <div class="face-b">
                <div class="c-top"><span>${esc(c[0])}</span><button class="speak" data-say="${esc(c[0])}" aria-label="Listen">${ICON_SPEAK}</button></div>
                <p class="c-ru">${esc(c[1])}</p>
                <p class="c-say"><span>say it </span>${esc(c[2])}</p>
              </div>
            </div>
          </div>`).join("")}
        </div>
        <div class="dots" id="dots">${day.cards.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
      </section>
      <section class="sec">
        <h3 class="sec-h">${{ quiz: "Quiz", match: "Find the pair", build: "Build the phrase", picture: "Guess the picture" }[day.game.type]}</h3>
        <div class="game" id="game"></div>
      </section>
      <section class="sec">
        <h3 class="sec-h">Live phrase</h3>
        <div class="live">
          <p class="fr">${esc(day.phrase[0])}</p>
          <p class="say">${esc(day.phrase[2])}</p>
          <p class="ru">${esc(day.phrase[1])}</p>
          <button class="btn main" data-say="${esc(day.phrase[0])}">${ICON_SPEAK} Listen</button>
          <small>Listen, then say it out loud right now</small>
        </div>
      </section>`;

    sheet.hidden = false;
    sheet.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add("show")));
    document.body.classList.add("noscroll");
    if (!fromHistory) history.pushState({ day: d }, "", "#day-" + d);

    $("#close").onclick = () => history.back();
    const cardsEl = $("#cards");
    cardsEl.addEventListener("click", (e) => {
      const sp = e.target.closest(".speak");
      if (sp) { e.stopPropagation(); speak(sp.dataset.say, sp); return; }
      const card = e.target.closest(".card");
      if (card) card.classList.toggle("flipped");
    });
    cardsEl.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card-in")) { e.preventDefault(); e.target.parentElement.classList.toggle("flipped"); }
    });
    cardsEl.addEventListener("scroll", () => {
      const i = Math.round(cardsEl.scrollLeft / (cardsEl.firstElementChild.offsetWidth + 12));
      $$("#dots i").forEach((dot, k) => dot.classList.toggle("on", k === i));
    }, { passive: true });
    $(".live .btn").onclick = (e) => { speak(e.currentTarget.dataset.say, e.currentTarget); burstAt(e.currentTarget, 16, .6); };

    startGame(d);
  }

  function closeDay() {
    if (!currentDay) return;
    currentDay = 0;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    sheet.classList.remove("show");
    document.body.classList.remove("noscroll");
    setTimeout(() => { if (!currentDay) { sheet.hidden = true; sheetIn.innerHTML = ""; } }, 700);
    renderGarland(); renderMap();
  }
  addEventListener("popstate", (e) => {
    const d = e.state && e.state.day;
    if (d && d <= unlockedUpTo()) openDay(d, true); else closeDay();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && currentDay) history.back(); });

  /* ---------- Игры ---------- */
  function startGame(d) {
    const box = $("#game"), g = DAYS[d - 1].game, cards = DAYS[d - 1].cards;
    const done = (score, total) => finish(box, d, score, total);
    if (g.type === "quiz") quiz(box, g.items, false, done);
    else if (g.type === "picture") quiz(box, g.items, true, done);
    else if (g.type === "match") match(box, cards, done);
    else if (g.type === "build") build(box, g.items, done);
  }

  function finish(box, d, score, total) {
    const first = !state.done[d];
    state.done[d] = true; save();
    const perfect = score === total;
    box.innerHTML = `<div class="result">
      <span class="big">★</span>
      <h4>${first ? "Your star is lit!" : "You did it again!"}</h4>
      <p>${perfect ? "All right on the first try. Молодец!" : `First try: ${score} of ${total}. Отлично!`}</p>
      <button class="btn ghost" id="again">Play again</button></div>`;
    celebrate();
    speak(perfect ? "Молодец!" : "Отлично!");
    $("#again").onclick = () => startGame(d);
  }

  function prog(n, i) { return `<div class="gprog">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? "on" : k === i ? "cur" : ""}"></i>`).join("")}</div>`; }
  function wrong(el) { el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); if (navigator.vibrate) navigator.vibrate(30); }

  function quiz(box, items, picture, done) {
    let i = 0, score = 0;
    const show = () => {
      const it = items[i], opts = shuffle([it.a, ...it.o]);
      let missed = false, locked = false;
      box.innerHTML = prog(items.length, i) +
        (picture ? `<div class="emoji" aria-hidden="true">${it.e}</div><p class="q" style="text-align:center">What is in the picture?</p>` : `<p class="q">${esc(it.q)}</p>`) +
        `<div class="opts ${opts.some((o) => o.length > 16) ? "two" : ""}">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
      $$(".opt", box).forEach((b) => b.onclick = () => {
        if (locked) return;
        const val = opts[+b.dataset.k];
        if (val === it.a) {
          locked = true; b.classList.add("right"); burstAt(b, 34, .9);
          if (!missed) score++;
          if (isRussian(val)) speak(val);
          setTimeout(() => { i++; i < items.length ? show() : done(score, items.length); }, 1100);
        } else { missed = true; wrong(b); }
      });
    };
    show();
  }

  function match(box, cards, done) {
    const L = shuffle(cards.map((c, i) => ({ i, t: c[0] }))), R = shuffle(cards.map((c, i) => ({ i, t: c[1] })));
    box.innerHTML = `<p class="g-label">Match each Russian word with its translation</p>
      <div class="match"><div class="col">${L.map((x) => `<button class="tile" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div>
      <div class="col">${R.map((x) => `<button class="tile" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div></div>`;
    let sel = null, left = cards.length, misses = new Set();
    box.querySelector(".match").addEventListener("click", (e) => {
      const t = e.target.closest(".tile");
      if (!t || t.classList.contains("ok")) return;
      if (t.dataset.s === "L") speak(cards[+t.dataset.i][0]);
      if (!sel || sel.dataset.s === t.dataset.s) {
        if (sel) sel.classList.remove("sel");
        sel = t === sel ? null : t; if (sel) sel.classList.add("sel");
        return;
      }
      const a = sel, b = t; sel = null; a.classList.remove("sel");
      if (a.dataset.i === b.dataset.i) {
        a.classList.add("ok"); b.classList.add("ok");
        burstAt(a, 18, .7); burstAt(b, 18, .7);
        if (--left === 0) setTimeout(() => done(cards.length - misses.size, cards.length), 700);
      } else {
        misses.add(a.dataset.s === "L" ? a.dataset.i : b.dataset.i);
        wrong(a); wrong(b);
        setTimeout(() => { a.classList.remove("wrong"); b.classList.remove("wrong"); }, 600);
      }
    });
  }

  function build(box, items, done) {
    let i = 0, score = 0;
    const show = () => {
      const it = items[i], bank = shuffle([...it.w, ...(it.x || [])]), answer = [];
      let missed = false;
      const target = it.w.join(" ");
      box.innerHTML = prog(items.length, i) + `<p class="build-ru">${esc(it.en)}</p>
        <div class="target" id="target"></div>
        <div class="bank" id="bank">${bank.map((w, k) => `<button class="chip" data-k="${k}">${esc(w)}</button>`).join("")}</div>
        <div class="actions"><button class="btn main" id="check">Check</button><button class="round" id="hint" aria-label="Listen to a hint">${ICON_SPEAK}</button></div>`;
      const tEl = $("#target", box), bEl = $("#bank", box);
      const draw = () => {
        tEl.innerHTML = answer.map((k, n) => `<button class="chip" data-n="${n}">${esc(bank[k])}</button>`).join("");
        $$(".chip", bEl).forEach((c) => c.classList.toggle("used", answer.includes(+c.dataset.k)));
      };
      bEl.onclick = (e) => { const c = e.target.closest(".chip"); if (!c) return; answer.push(+c.dataset.k); draw(); trailAt(c); };
      tEl.onclick = (e) => { const c = e.target.closest(".chip"); if (!c) return; answer.splice(+c.dataset.n, 1); draw(); };
      $("#hint", box).onclick = (e) => { missed = true; speak(target, e.currentTarget); };
      $("#check", box).onclick = (e) => {
        if (!answer.length) { toast("Build the phrase from the words first"); return; }
        if (answer.map((k) => bank[k]).join(" ") === target) {
          tEl.classList.add("yes"); burstAt(tEl, 46, 1.1); speak(target);
          if (!missed) score++;
          e.currentTarget.disabled = true;
          setTimeout(() => { i++; i < items.length ? show() : done(score, items.length); }, 1600);
        } else { missed = true; wrong(tEl); toast("Almost! Try changing the order"); }
      };
    };
    show();
  }
  function trailAt(el) { const r = el.getBoundingClientRect(); for (let k = 0; k < 6; k++) trail(r.left + r.width / 2, r.top + r.height / 2); }

  /* ---------- Установка на экран ---------- */
  function setupInstall() {
    const box = $("#install");
    const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (standalone) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) {
      box.innerHTML = "<span>Add the calendar to your screen: tap Share, then Add to Home Screen ✦</span>";
      box.hidden = false;
    }
    let deferred;
    addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault(); deferred = e;
      box.innerHTML = '<span>Install the calendar as an app ✦</span><button class="btn main" style="flex:none" id="inst">Install</button>';
      box.hidden = false;
      $("#inst").onclick = async () => { deferred.prompt(); await deferred.userChoice; box.hidden = true; };
    });
  }

  function footer() {
    const up = unlockedUpTo();
    let t = up === 0 ? "The windows start opening on December 1." : up < 24 ? `The next window opens on December ${up + 1}.` : "All windows are open. С праздником!";
    if (testMode) t += " Test mode: everything is open (turn off with ?test=0).";
    $("#foot").textContent = t;
  }

  /* ---------- Старт ---------- */
  resize();
  renderGarland(); renderMap(); footer(); setupInstall();
  requestAnimationFrame(loop);

  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      resize();
      const c = innerWidth >= 900 ? 6 : 4;
      if (c !== cols) renderGarland(); else hang();
    }, 150);
  });

  const m = location.hash.match(/^#day-(\d+)$/);
  if (m && +m[1] <= unlockedUpTo() && isOpened(+m[1])) { history.replaceState(null, "", location.pathname + location.search); history.pushState({ day: +m[1] }, "", location.hash || "#day-" + m[1]); openDay(+m[1], true); }
  else if (m) history.replaceState(null, "", location.pathname + location.search);

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
