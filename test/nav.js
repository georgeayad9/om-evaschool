// ===================== Swipe between pages, pull to refresh, edge swipe to close, badges (Dec 2026) =====================
// Works on the teacher page, the admin page and the board page (each describes its tabs below).
// Phone and tablet (touch): swipe sideways on the page → a dark pill with an arrow names the page you are going to, and
// the page slides in from that side. Pull down at the top → a circle turns and the page refreshes. Thumb on the left
// edge (right edge in Arabic) of an open window and pull → the window follows and closes; a short pull springs back.
// Laptop: ← and → move between pages (not while typing). Wide tables, text boxes and open windows keep their own
// gestures. Reduce Motion: no sliding.
(function navMain() {
  "use strict";
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", navMain); return; }   // the admin page loads it in <head>
  const $ = id => document.getElementById(id);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rtl = () => (document.documentElement.dir || "").toLowerCase() === "rtl";
  const PAGE = document.getElementById("asTOvl") || document.querySelector('#nav .tab[data-sec]') ? "teacher"
    : document.querySelector("nav.side #tabHome") ? "admin" : document.querySelector('#app .tabs .tab[data-group]') ? "board" : "";
  if (!PAGE) return;
  const CFG = {
    teacher: { tabs: '#nav .tab[data-sec]', on: b => b.classList.contains("on"), content: () => [...document.querySelectorAll("#app > *")].filter(el => el.id !== "nav" && !el.classList.contains("who")) },
    // admin: on a phone the floating bar (and its More list) is the row of pages; on a laptop the grouped side menu
    admin: { get tabs() { const bar = document.querySelector(".n2Bar"); return bar && getComputedStyle(bar).display !== "none" ? '.n2Bar > button[data-n2], #n2Sheet .n2List > button[data-n2]' : '.n2Side > button[data-n2]'; },
      on: b => b.classList.contains("on"), content: () => [...document.querySelectorAll('[id^="pane"]')].filter(p => !p.hidden) },
    // board: only the page that is shown slides
    board: { tabs: '#app .tabs .tab[data-group]', on: b => b.classList.contains("on"), content: () => [...document.querySelectorAll('#app > [id^="v"]')].filter(el => !el.hidden) }
  }[PAGE];
  const OVERLAYS = '.ovl:not([hidden]),#asTOvl:not([hidden]),#asWhyOvl,#tzOv,#aeOvl:not([hidden]),#bpOv,#bpPrev,[aria-modal="true"]';
  function css() {
    if ($("navCss")) return;
    const s = document.createElement("style"); s.id = "navCss";
    s.textContent = `
.navPill{position:fixed;top:50%;z-index:200;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;background:#18181B;color:#fff;font-weight:600;font-size:14px;line-height:1;opacity:0;pointer-events:none;transform:translateY(-50%) scale(.9);transition:opacity .12s,transform .12s;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.navPill.l{left:10px}.navPill.r{right:10px}.navPill.go{transform:translateY(-50%) scale(1.06)}
[data-theme="dark"] .navPill{background:#fafafa;color:#18181b}
.navPill svg{width:16px;height:16px;flex:none}
.navPtr{position:fixed;left:50%;top:0;z-index:200;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:var(--card,#fff);border:1px solid var(--line,#e4e4e7);box-shadow:0 6px 18px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;transform:translateY(-60px);pointer-events:none;color:var(--ink,#18181b)}
.navPtr svg{width:20px;height:20px}.navPtr.spin svg{animation:navSp .8s linear infinite}@keyframes navSp{to{transform:rotate(360deg)}}
.navPtr.ready{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .navPtr.ready{background:#fafafa;color:#18181b}
.navToast{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:201;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:999px;background:#DCFCE7;color:#166534;opacity:0;transition:opacity .2s;pointer-events:none}
[data-theme="dark"] .navToast{background:#12301d;color:#86EFAC}
@keyframes navInR{from{transform:translateX(40%);opacity:.2}to{transform:none;opacity:1}}
@keyframes navInL{from{transform:translateX(-40%);opacity:.2}to{transform:none;opacity:1}}
.navInR{animation:navInR .28s cubic-bezier(.2,.8,.2,1)}.navInL{animation:navInL .28s cubic-bezier(.2,.8,.2,1)}
.navBadge{position:absolute;top:2px;right:6px;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#DC2626;color:#fff;font-size:10.5px;font-weight:700;line-height:17px;text-align:center;pointer-events:none;box-shadow:0 0 0 2px var(--card,#fff)}
#nav .tab,nav.side > button{position:relative}
.navClosing{transition:transform .22s ease-in,opacity .22s ease-in!important}
#hFreshBtn{display:none!important}
.navInd{position:absolute;left:0;top:0;z-index:0;pointer-events:none;will-change:transform,width}
.navHasInd > :not(.navInd){position:relative;z-index:1}
.navHasInd > .on,#nav.navHasInd > .tab.on,.n2Bar.navHasInd > button.on,.n2Tabs.navHasInd > button.on,.n2Tabs.navHasInd > .n2MoreW > button.on,#app .tabs.navHasInd > .tab.on{background:transparent!important;box-shadow:none!important}
.navLine > .tab.on{border-bottom-color:transparent!important}.navLine > .navInd{z-index:2}
.n2Tabs.navHasInd > .n2MoreW{z-index:3}
@media (max-width:899px){
  #app > .tabs.navHasInd > .tab > span{display:block!important;font-size:13.5px!important;width:auto!important;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .28s ease,opacity .2s ease}
  #app > .tabs.navHasInd > .tab.on > span{max-width:96px;opacity:1}
  #nav.navHasInd .tab .lbl,.n2Bar.navHasInd > button > span{display:block!important;font-size:13.5px!important;width:auto!important;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .28s ease,opacity .2s ease}
  #nav.navHasInd .tab.on .lbl,.n2Bar.navHasInd > button.on > span{max-width:96px;opacity:1}
  #nav.navHasInd .tab,.n2Bar.navHasInd > button{transition:padding .28s ease,gap .28s ease}
}`;
    document.head.appendChild(s);
  }
  const ARROW = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d === "l" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}"/></svg>`;
  const SPIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>`;
  const tabs = () => [...document.querySelectorAll(CFG.tabs)].filter(b => !b.hidden && !(b.closest(".moreWrap") && b.id === "tabMore") && (PAGE !== "teacher" || b.offsetParent !== null) && getComputedStyle(b).display !== "none");
  const curIdx = () => tabs().findIndex(CFG.on);
  const label = b => ((b.querySelector(".lbl") || b.querySelector("span:not(.ic)") || b).textContent || "").trim() || "";
  // which way is "next": in Arabic (right to left) the next page is on the left
  const nextOf = dx => (dx < 0) !== rtl() ? 1 : -1;
  function blocked(el) {
    if (!el || !el.closest) return true;
    if (el.closest('input,textarea,select,[contenteditable],#nav,nav.side,.tabs,.mkuBox,.subtabs')) return true;
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const st = getComputedStyle(n);
      if (/(auto|scroll)/.test(st.overflowX) && n.scrollWidth > n.clientWidth + 4) return true;
    }
    return false;
  }
  // the window on top, if one is open
  function topOverlay() {
    // (a window fixed to the screen has no offsetParent: look at its size and style instead)
    const L = [...document.querySelectorAll(OVERLAYS)].filter(o => !o.hidden && getComputedStyle(o).display !== "none" && getComputedStyle(o).visibility !== "hidden" && o.getBoundingClientRect().width > 200 && o.getBoundingClientRect().height > 100);
    return L.length ? L[L.length - 1] : null;
  }
  function closeOverlay(o) {
    const b = o.querySelector('[data-close],[data-ae-x],.tzX,.aeX,#asTClose,[data-wylater],button[aria-label="Close"],button[aria-label^="Close"]')
      || [...o.querySelectorAll("button")].find(x => /^\s*[✕×]\s*$/.test(x.textContent));
    if (b) { b.click(); return true; }
    if (o.id && !o.matches('[aria-modal="true"]')) { o.hidden = true; return true; }
    return false;
  }

  // what "refresh" means on each page
  async function refresh() {
    try {
      if (PAGE !== "teacher") { sessionStorage.setItem("navToast", "1"); location.reload(); return "reload"; }
      const on = (tabs()[curIdx()] || {}).dataset || {};
      if (on.sec === "home") { if (window.myTTClear) myTTClear(); if (window.homeLoad) await homeLoad(true); }
      else if (on.sec === "assess") { if (window.asTLoad) await window.asTLoad(); if (window.asTTab) window.asTTab(); }
      else if (on.sec === "time") { if (window.myTTClear) myTTClear(); if (window.tLoad) await tLoad(); }
      else if (on.sec === "team") { if (window.hubLoad) await hubLoad(true); }
      else if (window.showSection) showSection();
      if (window.NAVX && NAVX.onRefresh) NAVX.onRefresh();
      return true;
    } catch (e) { return e; }
  }
  function toast(t, bad) {
    let el = document.querySelector(".navToast"); if (!el) { el = document.createElement("div"); el.className = "navToast"; el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
    el.textContent = t; el.style.background = bad ? "#FEE2E2" : ""; el.style.color = bad ? "#991B1B" : ""; el.style.opacity = 1;
    clearTimeout(el._h); el._h = setTimeout(() => { el.style.opacity = 0; }, 1600);
  }
  function go(to, side) {
    const T = tabs(); if (!T[to]) return false;
    T[to].click(); window.scrollTo(0, 0);
    if (!calm()) requestAnimationFrame(() => slideIn(side));
    return true;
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
    // a tapped tab: its page slides in from the side it is on
    document.addEventListener("click", ev => {
      const b = ev.target.closest && ev.target.closest(CFG.tabs); if (!b || calm() || !ev.isTrusted) return;
      const from = curIdx(), to = tabs().indexOf(b); if (from === -1 || to === -1 || from === to) return;
      requestAnimationFrame(() => slideIn((to > from) !== rtl() ? "R" : "L"));
    }, true);
    // laptop: ← → between pages
    document.addEventListener("keydown", ev => {
      if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight")) return;
      const t = ev.target; if (t && t.closest && t.closest("input,textarea,select,[contenteditable],[role=slider]")) return;
      if (topOverlay()) return;
      const i = curIdx(); if (i === -1) return;
      const step = (ev.key === "ArrowRight") !== rtl() ? 1 : -1;
      if (go(i + step, (ev.key === "ArrowRight") ? "R" : "L")) ev.preventDefault();
    });
    if (sessionStorage.getItem("navToast")) { sessionStorage.removeItem("navToast"); setTimeout(() => toast(rtl() ? "تم التحديث الآن" : "Updated just now"), 400); }
  }
  function slideIn(side) {
    CFG.content().forEach(el => { el.classList.remove("navInR", "navInL"); void el.offsetWidth; el.classList.add("navIn" + side); el.addEventListener("animationend", () => el.classList.remove("navIn" + side), { once: true }); });
  }
  function start(ev) {
    if (ev.touches.length !== 1) { S = null; return; }
    const t = ev.touches[0], o = topOverlay();
    if (o) {   // a window is open: only the edge swipe that closes it
      const edge = rtl() ? window.innerWidth - t.clientX : t.clientX;
      S = edge < 28 ? { kind: "close", o, panel: o.firstElementChild && o.firstElementChild.getBoundingClientRect().width > 200 ? o.firstElementChild : o, x: t.clientX, y: t.clientY, dx: 0, dy: 0, mode: "" } : null;
      return;
    }
    const app = $("app"); if (app && app.hidden) { S = null; return; }
    S = { kind: "page", x: t.clientX, y: t.clientY, dx: 0, dy: 0, mode: "", top: (window.scrollY || document.documentElement.scrollTop) <= 0, el: ev.target, blocked: blocked(ev.target) };
  }
  function move(ev) {
    if (!S || busy) return;
    const t = ev.touches[0]; S.dx = t.clientX - S.x; S.dy = t.clientY - S.y;
    if (S.kind === "close") {
      const away = rtl() ? -S.dx : S.dx;
      if (!S.mode) { if (away > 10 && Math.abs(S.dx) > Math.abs(S.dy)) S.mode = "x"; else if (Math.abs(S.dy) > 10) { S = null; return; } else return; }
      ev.preventDefault();
      S.panel.style.transition = "none"; S.panel.style.transform = `translateX(${Math.max(0, away) * (rtl() ? -1 : 1)}px)`; S.panel.style.opacity = String(Math.max(.5, 1 - away / 600));
      return;
    }
    if (!S.mode) {
      if (Math.abs(S.dx) > 12 && Math.abs(S.dx) > Math.abs(S.dy) * 1.4 && !S.blocked) S.mode = "x";
      else if (S.dy > 12 && S.top && Math.abs(S.dy) > Math.abs(S.dx) * 1.4 && !S.el.closest("textarea,select,input")) S.mode = "y";
      else if (Math.abs(S.dx) > 12 || Math.abs(S.dy) > 12) S.mode = "none";
      if (!S.mode || S.mode === "none") return;
    }
    if (S.mode === "x") {
      ev.preventDefault();
      const T = tabs(), i = curIdx(), to = i + nextOf(S.dx), pill = S.dx < 0 ? pillR : pillL, other = S.dx < 0 ? pillL : pillR;
      other.style.opacity = 0;
      const shift = Math.max(-90, Math.min(90, S.dx * 0.35));
      if (!calm()) CFG.content().forEach(el => { el.style.transform = `translateX(${shift}px)`; el.style.transition = "none"; });
      if (i !== -1 && T[to]) {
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
    CFG.content().forEach(el => { el.style.transition = "transform .2s"; el.style.transform = ""; });
    if (S && S.kind === "close" && S.panel) { S.panel.style.transition = "transform .2s, opacity .2s"; S.panel.style.transform = ""; S.panel.style.opacity = ""; }
    if (!busy) { ptr.style.transition = "transform .2s"; ptr.style.transform = "translateY(-60px)"; ptr.classList.remove("ready"); }
    S = null;
  }
  async function end() {
    if (!S) return;
    const s = S;
    if (s.kind === "close") {
      const away = rtl() ? -s.dx : s.dx;
      if (s.mode === "x" && away > 90) {
        const p = s.panel; p.classList.add("navClosing"); p.style.transform = `translateX(${rtl() ? "-" : ""}100%)`; p.style.opacity = "0"; S = null;
        setTimeout(() => { closeOverlay(s.o); p.classList.remove("navClosing"); p.style.transform = ""; p.style.opacity = ""; p.style.transition = ""; }, 200);
        return;
      }
      reset(); return;
    }
    if (s.mode === "x" && Math.abs(s.dx) > 80) {
      const i = curIdx(), to = i + nextOf(s.dx);
      CFG.content().forEach(el => { el.style.transition = ""; el.style.transform = ""; });
      pillL.style.opacity = 0; pillR.style.opacity = 0; S = null;
      if (i !== -1) go(to, s.dx < 0 ? "R" : "L");
      return;
    }
    if (s.mode === "y" && s.dy > 120) {
      busy = true; S = null;
      ptr.style.transition = "transform .2s"; ptr.style.transform = "translateY(16px)"; ptr.classList.add("spin"); ptr.classList.remove("ready");
      const r = await refresh();
      if (r === "reload") return;
      ptr.classList.remove("spin"); ptr.style.transform = "translateY(-60px)"; busy = false;
      toast(r === true ? "Updated just now" : "No connection: try again in a moment", r !== true);
      return;
    }
    reset();
  }
  // a small red number on a tab: badge('assess', 2) on the teacher page; 0 hides it
  function badge(sec, n) {
    const b = PAGE === "teacher" ? document.querySelector(`#nav .tab[data-sec="${sec}"]`) : $(sec); if (!b) return;
    let el = b.querySelector(".navBadge");
    if (!n) { if (el) el.remove(); b.removeAttribute("data-badge"); return; }
    if (!el) { el = document.createElement("span"); el.className = "navBadge"; el.setAttribute("aria-hidden", "true"); b.appendChild(el); }
    el.textContent = n > 99 ? "99+" : String(n); b.setAttribute("data-badge", n);
    const lb = b.querySelector(".lbl"); if (lb) b.setAttribute("aria-label", lb.textContent.trim() + ", " + n + " waiting");
  }
  // ---------- the highlight slides from tab to tab (phone bars, the laptop side menu, header row and board tabs) ----------
  const BAR = () => PAGE === "admin" ? (vis(document.querySelector(".n2Bar")) ? ".n2Bar" : ".n2Side") : { teacher: "#nav", board: "#app .tabs" }[PAGE];
  const vis = el => !!el && getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0;
  function setupSlide() {
    if (calm()) return;
    // the bar may be drawn later (admin builds it after sign-in) and redrawn on each page change: find it every time
    let bar = null, ind = null, pos = null, raf = 0, until = 0, mo = null, ro = null;
    const kids = () => bar ? [...bar.children, ...bar.querySelectorAll(":scope > .n2MoreW > button")].filter(el => el.matches("button,.tab") && !el.hidden) : [];
    const onTab = () => kids().find(el => el.classList.contains("on"));
    const shown = () => vis(bar);
    let line = false;                                                  // board on a laptop: a line under the tab, not a block
    function bind() {
      const b = document.querySelector(BAR());
      if (b === bar) return;
      if (mo) mo.disconnect(); if (ro) ro.disconnect();
      bar = b; ind = null; pos = null; if (!bar) return;
      if (getComputedStyle(bar).position === "static") bar.style.position = "relative";
      mo = new MutationObserver(run); mo.observe(bar, { attributes: true, subtree: true, childList: true, attributeFilter: ["class", "hidden"] });
      if (window.ResizeObserver) { ro = new ResizeObserver(() => run()); ro.observe(bar); }
      run();
    }
    function target() { const t = onTab(); if (!t) return null; const b = bar.getBoundingClientRect(), r = t.getBoundingClientRect(); const x = r.left - b.left + bar.scrollLeft - bar.clientLeft, y = r.top - b.top + bar.scrollTop - bar.clientTop;
      if (line) { const bw = parseFloat(getComputedStyle(bar).getPropertyValue('--navLineW')) || 2; return { x, y: y + r.height - bw, w: r.width, h: bw, rad: '0px' }; }
      return { x, y, w: r.width, h: r.height, rad: getComputedStyle(t).borderRadius }; }
    function paint() {
      if (!bar) return;
      if (ind && !bar.contains(ind)) { ind = null; }                     // the bar was redrawn: put the highlight back
      if (!shown() || !onTab()) { if (ind) { ind.remove(); ind = null; } if (bar.classList.contains("navHasInd")) bar.classList.remove("navHasInd"); pos = null; return; }
      if (!ind) {
        if (bar.classList.contains("navHasInd")) bar.classList.remove("navHasInd");
        const t = onTab(), st = getComputedStyle(t), color = st.backgroundColor, bw = parseFloat(st.borderBottomWidth) || 0;
        line = (!color || color === "rgba(0, 0, 0, 0)") && bw > 0;
        ind = document.createElement("span"); ind.className = "navInd"; ind.setAttribute("aria-hidden", "true");
        ind.style.background = line ? st.borderBottomColor : (color && color !== "rgba(0, 0, 0, 0)" ? color : "#F7C948");
        bar.style.setProperty("--navLineW", bw + "px"); bar.classList.toggle("navLine", line);
        bar.insertBefore(ind, bar.firstChild); if (!bar.classList.contains("navHasInd")) bar.classList.add("navHasInd");
      }
      const T = target(); if (!T) return;
      if (!pos) pos = Object.assign({}, T);                                // first time: straight onto the open tab
      ["x", "y", "w", "h"].forEach(k => { pos[k] += (T[k] - pos[k]) * 0.28; if (Math.abs(T[k] - pos[k]) < 0.4) pos[k] = T[k]; });
      ind.style.transform = `translate(${pos.x}px,${pos.y}px)`; ind.style.width = pos.w + "px"; ind.style.height = pos.h + "px"; ind.style.borderRadius = T.rad;
    }
    function run() { cancelAnimationFrame(raf); until = performance.now() + 700; const step = () => { paint(); if (performance.now() < until) raf = requestAnimationFrame(step); }; step(); }
    let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; bind(); }); }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", () => { pos = null; run(); });
    window.addEventListener("load", () => { pos = null; run(); });
    bind();
  }

  // ---------- Android Back: closes the open window first, then goes back to the previous tab ----------
  let SKIP = 0, hadOv = false, fromPop = false;
  function setupBack() {
    try { history.replaceState(Object.assign({}, history.state || {}, { navx: "base", tab: curIdx() }), ""); } catch (e) { return; }
    // a tab chosen by the person (tap, swipe, keys) is one step back
    document.addEventListener("click", ev => {
      const b = ev.target.closest && ev.target.closest(CFG.tabs); if (!b || fromPop) return;
      setTimeout(() => { const i = curIdx(); if (i !== -1 && (history.state || {}).tab !== i) history.pushState({ navx: "tab", tab: i }, ""); }, 0);
    }, true);
    // a window that opens is one step back; closed with its own button: that step is taken away again
    const watch = () => {
      const ov = !!topOverlay();
      if (ov && !hadOv) history.pushState({ navx: "ov", tab: curIdx() }, "");
      else if (!ov && hadOv && (history.state || {}).navx === "ov") { SKIP++; history.back(); }
      hadOv = ov;
    };
    let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; watch(); }); })
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("popstate", ev => {
      if (SKIP) { SKIP--; return; }
      const o = topOverlay();
      if (o) { hadOv = false; closeOverlay(o); return; }
      const st = ev.state || {};
      const want = st.tab != null && st.tab >= 0 ? st.tab : (st.navx === "base" ? 0 : null);   // the first page (before sign-in no tab was open)
      if (want != null && want !== curIdx() && tabs()[want]) { fromPop = true; tabs()[want].click(); fromPop = false; }
    });
  }

  setup();
  setupSlide();
  if ("ontouchstart" in window || navigator.maxTouchPoints > 0) setupBack();
  window.NAVX = Object.assign(window.NAVX || {}, { refresh, badge, page: PAGE });
})();
