// ===================== HELP: a short first-time tour and a "?" help panel =====================
// Shared by the teacher page (index.html) and the board page (board/index.html).
// The page calls HELP.init({ ... }) with its own steps, questions and "what's new" list, in English and Arabic.
// The tour shows once per device; when the page adds new things, raise "version" and it shows again.
(function () {
  const UI = {
    en: { help: "Help", news: "What's new", tour: "Take the tour", close: "Close", next: "Next", back: "Back",
      skip: "Skip", done: "Done", step: "{i} of {n}", lang: "عربي", ask: "Still stuck? Ask George or Ramy." },
    ar: { help: "مساعدة", news: "الجديد", tour: "ابدأ الجولة التعريفية", close: "إغلاق", next: "التالي", back: "السابق",
      skip: "تخطي", done: "تم", step: "{i} من {n}", lang: "English", ask: "ما زالت لديك مشكلة؟ اسأل جورج أو رامي." }
  };
  let C = null, L = "en", panel = null, tourBox = null, ring = null, dim = null, steps = [], at = 0;
  const esc = x => String(x == null ? "" : x).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
  const u = k => (UI[L] || UI.en)[k];
  const txt = o => o ? (o[L] || o.en || "") : "";
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  function css() {
    if (document.getElementById("helpCss")) return;
    const s = document.createElement("style"); s.id = "helpCss";
    s.textContent = `
.hpBack{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:200;display:flex;justify-content:flex-end}
.hpPanel{background:var(--card,#fff);color:var(--ink,#18181B);width:min(440px,100%);height:100%;overflow:auto;padding:20px 20px 40px;box-shadow:-8px 0 30px rgba(0,0,0,.18);font-family:inherit}
[dir="rtl"] .hpBack{justify-content:flex-start}
.hpHead{display:flex;align-items:center;gap:10px;margin-bottom:14px}.hpHead b{font-size:19px;flex:1}
.hpHead button,.hpBtn{border:1px solid var(--line,#E4E4E7);background:var(--card,#fff);color:var(--ink,#18181B);border-radius:10px;padding:8px 12px;font:inherit;font-size:14px;cursor:pointer}
.hpBtn.go{background:#18181B;color:#fff;border-color:#18181B;font-weight:600}
[data-theme="dark"] .hpBtn.go{background:#F7C948;color:#141414;border-color:#F7C948}
.hpNews{background:#FEF6DA;color:#7A5A00;border-radius:12px;padding:12px 14px;margin-bottom:14px;font-size:14.5px;line-height:1.6}
[data-theme="dark"] .hpNews{background:#2A2414;color:#F5D27A}
.hpNews b{display:block;margin-bottom:4px}.hpNews ul{margin:0;padding-inline-start:18px}
.hpQ{border:1px solid var(--line,#E4E4E7);border-radius:12px;margin-bottom:8px;overflow:hidden}
.hpQ summary{padding:12px 14px;cursor:pointer;font-weight:600;font-size:15px;list-style:none;display:flex;gap:8px;align-items:center}
.hpQ summary::-webkit-details-marker{display:none}.hpQ summary::after{content:"+";margin-inline-start:auto;color:var(--muted,#52525B);font-size:18px}
.hpQ[open] summary::after{content:"–"}
.hpQ .hpA{padding:0 14px 14px;font-size:14.5px;line-height:1.7;color:var(--ink,#18181B)}
.hpQ .hpA ol,.hpQ .hpA ul{margin:4px 0;padding-inline-start:20px}
.hpFoot{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;align-items:center}
.hpAsk{font-size:13px;color:var(--muted,#52525B);margin-top:12px}
.hpDim{position:fixed;inset:0;z-index:205;background:rgba(0,0,0,.5)}
.hpRing{position:fixed;z-index:210;border-radius:12px;box-shadow:0 0 0 4px #F7C948;pointer-events:none}
.hpTip{position:fixed;z-index:220;background:var(--card,#fff);color:var(--ink,#18181B);border-radius:14px;padding:16px;width:min(340px,calc(100vw - 24px));box-shadow:0 10px 30px rgba(0,0,0,.25);font-family:inherit}
.hpTip b{display:block;font-size:16px;margin-bottom:6px}.hpTip p{margin:0 0 12px;font-size:14.5px;line-height:1.65}
.hpTip .hpRow{display:flex;gap:8px;align-items:center}.hpTip .hpN{font-size:12.5px;color:var(--muted,#52525B);flex:1}
@media print{.hpBack,.hpRing,.hpDim,.hpTip{display:none !important}}`;
    document.head.appendChild(s);
  }

  // ---------- the panel ----------
  function open() {
    close(); endTour(false);
    panel = document.createElement("div"); panel.className = "hpBack";
    panel.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    const news = (C.news || []).map(txt).filter(Boolean);
    panel.innerHTML = `<div class="hpPanel" role="dialog" aria-modal="true" aria-label="${esc(u("help"))}">
      <div class="hpHead"><b>${esc(u("help"))}</b>${C.ownLang ? `<button type="button" data-hp="lang">${esc(u("lang"))}</button>` : ""}<button type="button" data-hp="x" aria-label="${esc(u("close"))}">✕</button></div>
      ${news.length ? `<div class="hpNews"><b>${esc(u("news"))}</b><ul>${news.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}
      ${(C.cards || []).map(c => `<details class="hpQ"><summary>${esc(txt(c.q))}</summary><div class="hpA">${txt(c.a)}</div></details>`).join("")}
      <div class="hpFoot"><button type="button" class="hpBtn go" data-hp="tour">${esc(u("tour"))}</button><button type="button" class="hpBtn" data-hp="x">${esc(u("close"))}</button></div>
      <div class="hpAsk">${esc(u("ask"))}</div></div>`;
    panel.addEventListener("click", e => {
      const b = e.target.closest("[data-hp]");
      if (e.target === panel || (b && b.dataset.hp === "x")) return close();
      if (b && b.dataset.hp === "tour") { close(); tour(); }
      if (b && b.dataset.hp === "lang") { L = L === "ar" ? "en" : "ar"; store(C.key + "Lang", L); open(); }
    });
    document.body.appendChild(panel);
    const first = panel.querySelector("[data-hp='x']"); if (first) first.focus();
  }
  function close() { if (panel) { panel.remove(); panel = null; } }

  // ---------- the tour: one highlighted button at a time ----------
  const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  function tour() {
    close(); endTour(false);
    steps = (C.steps || []).filter(s => visible(document.querySelector(s.sel)));
    if (!steps.length) return;
    at = 0;
    ring = document.createElement("div"); ring.className = "hpRing";
    dim = document.createElement("div"); dim.className = "hpDim";
    tourBox = document.createElement("div"); tourBox.className = "hpTip";
    tourBox.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    tourBox.addEventListener("click", e => {
      const b = e.target.closest("[data-tp]"); if (!b) return;
      if (b.dataset.tp === "next") { if (at < steps.length - 1) { at++; place(); } else endTour(true); }
      if (b.dataset.tp === "back" && at > 0) { at--; place(); }
      if (b.dataset.tp === "skip") endTour(true);
    });
    document.body.append(dim, ring, tourBox);
    window.addEventListener("resize", place); window.addEventListener("scroll", place, true);
    document.addEventListener("keydown", onKey);
    place();
  }
  function onKey(e) { if (e.key === "Escape") endTour(true); }
  function place() {
    if (!tourBox) return;
    const s = steps[at], el = document.querySelector(s.sel);
    if (!el) return endTour(true);
    const r0 = el.getBoundingClientRect();
    if (r0.top < 0 || r0.bottom > innerHeight) { el.scrollIntoView({ block: "center" }); }
    const r = el.getBoundingClientRect(), pad = 6;
    const x = r.left - pad, y = r.top - pad, w0 = r.width + pad * 2, h0 = r.height + pad * 2;
    Object.assign(ring.style, { left: x + "px", top: y + "px", width: w0 + "px", height: h0 + "px" });
    // dim the page with a hole around the highlighted button
    dim.style.clipPath = `path(evenodd, "M0 0H${innerWidth}V${innerHeight}H0Z M${x} ${y}h${w0}v${h0}h${-w0}Z")`;
    const last = at === steps.length - 1;
    tourBox.innerHTML = `<b>${esc(txt(s.title))}</b><p>${esc(txt(s.body))}</p>
      <div class="hpRow"><span class="hpN">${esc(u("step").replace("{i}", at + 1).replace("{n}", steps.length))}</span>
      ${last ? "" : `<button type="button" class="hpBtn" data-tp="skip">${esc(u("skip"))}</button>`}
      ${at ? `<button type="button" class="hpBtn" data-tp="back">${esc(u("back"))}</button>` : ""}
      <button type="button" class="hpBtn go" data-tp="next">${esc(last ? u("done") : u("next"))}</button></div>`;
    // below the button when there is room, otherwise above it
    const h = tourBox.offsetHeight, w = tourBox.offsetWidth;
    let top = r.bottom + 14; if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 14);
    let left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
    Object.assign(tourBox.style, { top: top + "px", left: left + "px" });
  }
  function endTour(seen) {
    if (ring) ring.remove(); if (dim) dim.remove(); if (tourBox) tourBox.remove(); ring = tourBox = dim = null;
    window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true);
    document.removeEventListener("keydown", onKey);
    if (seen && C) store(C.key, String(C.version));
  }

  window.HELP = {
    init(cfg) {
      C = cfg; css();
      L = (cfg.ownLang && store(cfg.key + "Lang")) || cfg.lang || "en";
      const b = cfg.button && document.getElementById(cfg.button);
      if (b) b.addEventListener("click", open);
    },
    lang(l) { if (!C || C.ownLang) return; L = l; if (panel) open(); },
    open, tour,
    // the first time on this device (or after an update with new things): wait for the page to settle, then show the tour
    autoTour() {
      if (!C || store(C.key) === String(C.version)) return;
      setTimeout(() => { if (!panel && !tourBox && store(C.key) !== String(C.version)) tour(); }, 900);
    }
  };
})();
