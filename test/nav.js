// ===================== Teacher page: swipe between pages, pull to refresh (Dec 2026, prototype) =====================
// Phone and tablet (touch) only. Swipe sideways on the page: a dark pill with an arrow names the page you are going to,
// and the page slides in from that side. Pull down at the top: a circle turns and the page reloads its data quietly.
// Wide tables, the timetable grid, text boxes and open windows keep their own gestures. Reduce Motion: no sliding.
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function css() {
    if ($("navCss")) return;
    const s = document.createElement("style"); s.id = "navCss";
    s.textContent = `
.navPill{position:fixed;top:50%;z-index:60;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;background:#18181B;color:#fff;font:600 14px/1 inherit;font-family:inherit;opacity:0;pointer-events:none;transform:translateY(-50%) scale(.9);transition:opacity .12s,transform .12s;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.navPill.l{left:10px}.navPill.r{right:10px}.navPill.go{transform:translateY(-50%) scale(1.06)}
[data-theme="dark"] .navPill{background:#fafafa;color:#18181b}
.navPill svg{width:16px;height:16px}
.navPtr{position:fixed;left:50%;top:0;z-index:60;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:var(--card,#fff);border:1px solid var(--line,#e4e4e7);box-shadow:0 6px 18px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;transform:translateY(-60px);pointer-events:none;color:var(--ink,#18181b)}
.navPtr svg{width:20px;height:20px}.navPtr.spin svg{animation:navSp .8s linear infinite}@keyframes navSp{to{transform:rotate(360deg)}}
.navPtr.ready{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .navPtr.ready{background:#fafafa;color:#18181b}
.navToast{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:61;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:999px;background:#DCFCE7;color:#166534;opacity:0;transition:opacity .2s;pointer-events:none}
[data-theme="dark"] .navToast{background:#12301d;color:#86EFAC}
@keyframes navInR{from{transform:translateX(40%);opacity:.2}to{transform:none;opacity:1}}
@keyframes navInL{from{transform:translateX(-40%);opacity:.2}to{transform:none;opacity:1}}
.navInR{animation:navInR .28s cubic-bezier(.2,.8,.2,1)}.navInL{animation:navInL .28s cubic-bezier(.2,.8,.2,1)}
#nav .tab{transition:background .2s,color .2s}
#hFreshBtn{display:none!important}`;
    document.head.appendChild(s);
  }
  const ARROW = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d === "l" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}"/></svg>`;
  const SPIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>`;
  const tabs = () => [...document.querySelectorAll("#nav .tab[data-sec]")].filter(b => !b.hidden && b.offsetParent !== null);
  const curIdx = () => tabs().findIndex(b => b.classList.contains("on"));
  const label = b => (b.querySelector(".lbl, span:not(.ic)") || b).textContent.trim() || b.dataset.sec;
  const content = () => [...document.querySelectorAll("#app > *")].filter(el => el.id !== "nav" && !el.classList.contains("who") && !el.hidden && el.offsetParent !== null);
  // somewhere the swipe must not take over: windows, text boxes, anything that scrolls sideways
  function blocked(el) {
    if (!el || !el.closest) return true;
    if (el.closest("input,textarea,select,[contenteditable],.ovl:not([hidden]),[role=dialog],#asTOvl,#asWhyOvl,#tzOv,#aeOvl,.mkuBox,#nav")) return true;
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const st = getComputedStyle(n);
      if (/(auto|scroll)/.test(st.overflowX) && n.scrollWidth > n.clientWidth + 4) return true;
    }
    return false;
  }
  function anyOverlay() { return [...document.querySelectorAll(".ovl,#asTOvl,#asWhyOvl,#tzOv,#aeOvl,#bpOv")].some(o => !o.hidden && o.offsetParent !== null); }

  // what "refresh" means on each page
  async function refresh() {
    const on = (tabs()[curIdx()] || {}).dataset || {};
    try {
      if (on.sec === "home") { if (window.myTTClear) myTTClear(); if (window.homeLoad) await homeLoad(true); }
      else if (on.sec === "assess") { if (window.asTLoad) await window.asTLoad(); if (window.asTTab) window.asTTab(); }
      else if (on.sec === "time") { if (window.myTTClear) myTTClear(); if (window.tLoad) await tLoad(); }
      else if (on.sec === "team") { if (window.hubLoad) await hubLoad(true); }
      else if (on.sec === "workshop") { if (window.WS && WS.reload) await WS.reload(); else if (window.showSection) showSection(); }
      else if (window.showSection) showSection();
      return true;
    } catch (e) { return e; }
  }
  function toast(t, bad) {
    let el = document.querySelector(".navToast"); if (!el) { el = document.createElement("div"); el.className = "navToast"; el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
    el.textContent = t; el.style.background = bad ? "#FEE2E2" : ""; el.style.color = bad ? "#991B1B" : ""; el.style.opacity = 1;
    clearTimeout(el._h); el._h = setTimeout(() => { el.style.opacity = 0; }, 1600);
  }

  let pillL, pillR, ptr, S = null, busy = false;
  function setup() {
    css();
    pillL = document.createElement("div"); pillL.className = "navPill l"; document.body.appendChild(pillL);
    pillR = document.createElement("div"); pillR.className = "navPill r"; document.body.appendChild(pillR);
    ptr = document.createElement("div"); ptr.className = "navPtr"; ptr.innerHTML = SPIN; document.body.appendChild(ptr);
    document.addEventListener("touchstart", start, { passive: true });
    document.addEventListener("touchmove", move, { passive: false });
    document.addEventListener("touchend", end, { passive: true });
    document.addEventListener("touchcancel", () => reset(), { passive: true });
    // the page that comes in slides from the side it was asked from (also when a tab is tapped)
    document.addEventListener("click", ev => {
      const b = ev.target.closest && ev.target.closest("#nav .tab[data-sec]"); if (!b || calm()) return;
      const from = curIdx(), to = tabs().indexOf(b); if (from === -1 || to === -1 || from === to) return;
      requestAnimationFrame(() => slideIn(to > from ? "R" : "L"));
    }, true);
  }
  function slideIn(side) {
    content().forEach(el => { el.classList.remove("navInR", "navInL"); void el.offsetWidth; el.classList.add("navIn" + side); el.addEventListener("animationend", () => el.classList.remove("navIn" + side), { once: true }); });
  }
  function start(ev) {
    const app = $("app"); if (!app || app.hidden || ev.touches.length !== 1 || anyOverlay()) { S = null; return; }
    const t = ev.touches[0];
    S = { x: t.clientX, y: t.clientY, dx: 0, dy: 0, mode: "", top: (window.scrollY || document.documentElement.scrollTop) <= 0, el: ev.target, blocked: blocked(ev.target) };
  }
  function move(ev) {
    if (!S || busy) return;
    const t = ev.touches[0]; S.dx = t.clientX - S.x; S.dy = t.clientY - S.y;
    if (!S.mode) {
      if (Math.abs(S.dx) > 12 && Math.abs(S.dx) > Math.abs(S.dy) * 1.4 && !S.blocked) S.mode = "x";
      else if (S.dy > 12 && S.top && Math.abs(S.dy) > Math.abs(S.dx) * 1.4 && !S.el.closest("textarea,select,input")) S.mode = "y";
      else if (Math.abs(S.dx) > 12 || Math.abs(S.dy) > 12) S.mode = "none";
      if (!S.mode || S.mode === "none") return;
    }
    if (S.mode === "x") {
      ev.preventDefault();
      const T = tabs(), i = curIdx(), to = S.dx < 0 ? i + 1 : i - 1, pill = S.dx < 0 ? pillR : pillL, other = S.dx < 0 ? pillL : pillR;
      other.style.opacity = 0;
      const shift = Math.max(-90, Math.min(90, S.dx * 0.35));
      if (!calm()) content().forEach(el => { el.style.transform = `translateX(${shift}px)`; el.style.transition = "none"; });
      if (T[to]) {
        pill.innerHTML = S.dx < 0 ? `<span>${label(T[to])}</span>${ARROW("r")}` : `${ARROW("l")}<span>${label(T[to])}</span>`;
        pill.style.opacity = Math.min(1, Math.abs(S.dx) / 70); pill.classList.toggle("go", Math.abs(S.dx) > 80);
      }
    } else if (S.mode === "y") {
      ev.preventDefault();
      const y = Math.min(110, S.dy * 0.5);
      ptr.style.transition = "none"; ptr.style.transform = `translateY(${y - 44}px) rotate(${S.dy * 2}deg)`;
      ptr.classList.toggle("ready", S.dy > 120);
    }
  }
  function reset() {
    pillL.style.opacity = 0; pillR.style.opacity = 0; pillL.classList.remove("go"); pillR.classList.remove("go");
    content().forEach(el => { el.style.transition = "transform .2s"; el.style.transform = ""; });
    if (!busy) { ptr.style.transition = "transform .2s"; ptr.style.transform = "translateY(-60px)"; ptr.classList.remove("ready"); }
    S = null;
  }
  async function end() {
    if (!S) return;
    const s = S;
    if (s.mode === "x" && Math.abs(s.dx) > 80) {
      const T = tabs(), i = curIdx(), to = s.dx < 0 ? i + 1 : i - 1;
      content().forEach(el => { el.style.transition = ""; el.style.transform = ""; });
      pillL.style.opacity = 0; pillR.style.opacity = 0; S = null;
      if (T[to]) { T[to].click(); window.scrollTo(0, 0); }
      return;
    }
    if (s.mode === "y" && s.dy > 120) {
      busy = true; S = null;
      ptr.style.transition = "transform .2s"; ptr.style.transform = "translateY(16px)"; ptr.classList.add("spin"); ptr.classList.remove("ready");
      const r = await refresh();
      ptr.classList.remove("spin"); ptr.style.transform = "translateY(-60px)"; busy = false;
      toast(r === true ? "Updated just now" : "No connection: try again in a moment", r !== true);
      return;
    }
    reset();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
  window.NAVX = { refresh };
})();
