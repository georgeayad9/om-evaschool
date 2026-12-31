// ===================== Phones (iPhone and Android): comfort fixes (Dec 2026) =====================
// Used by the teacher, admin and board pages. Each part only acts on touch screens or narrow screens.
//  1  text boxes use 16 pt text (the iPhone no longer zooms in when you tap one)
//  2  buttons are at least 44 pt tall (easy to tap), checkboxes bigger
//  4  the floating tab bar steps away while the keyboard is open
//  5  teacher: one round "me" button (name, face, theme, help, what's new, sign out) instead of two rows
//  6  board: one menu button (language, dark, help, sign out); the title fits on one line
//  7  board: the date range is one chip; the choices slide up from the bottom (pull down refreshes)
//  8  admin Students: one card per student instead of a wide table
//  9  no text under 12 pt on phones
// 10  ⋯ menus open as bottom sheets, under the thumb
// 11  rows that scroll sideways fade at the edge, so you see there is more
// 12  offline: a calm line at the top; marks and comments wait on the phone and are sent when it's back
// (3 Android Back and 13 the sliding tab highlight are in nav.js)
(function mobMain() {
  "use strict";
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", mobMain); return; }
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const touch = matchMedia("(hover:none) and (pointer:coarse)").matches || navigator.maxTouchPoints > 0 && matchMedia("(pointer:coarse)").matches;
  const narrow = () => innerWidth <= 899;
  const PAGE = $("asTOvl") || document.querySelector("#nav .tab[data-sec]") ? "teacher" : document.querySelector(".n2Bar, nav.side #tabHome") ? "admin" : document.querySelector("#app .tabs .tab[data-group]") ? "board" : "";
  const rtl = () => (document.documentElement.dir || "").toLowerCase() === "rtl";
  const AR = () => rtl() || document.documentElement.lang === "ar";

  // ---------- styles ----------
  const st = document.createElement("style"); st.id = "mobCss";
  const SMALL_OK = ".mkuBox button,.navBadge,#nav .tab,.n2Bar button,#app .tabs .tab,.aeChip.ses,.mkuT,.tzBox button,.mobNoTap,.mobNoTap *,.navPill,.wnFootBtn,.asWyAskP,.pill";
  st.textContent = `
@media (hover:none) and (pointer:coarse){
  input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),select,textarea{font-size:16px!important}
  :is(button,select,[role=button]):not(:where(${SMALL_OK})){min-height:44px}
  button:not(:where(${SMALL_OK})){min-width:44px}
  input[type=checkbox],input[type=radio]{width:22px!important;height:22px!important;flex:none}
  label:has(> input[type=checkbox]),label:has(> input[type=radio]){min-height:44px;display:inline-flex;align-items:center;gap:10px}
}
body.mobTyping #nav,body.mobTyping .n2Bar,body.mobTyping #app .tabs{opacity:0!important;pointer-events:none!important;transform:translate(-50%,40px)!important;transition:opacity .15s,transform .15s}
body.mobTyping #app .tabs{transform:translateY(60px)!important}
.mobMe{width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#e4e4e7);background:var(--brand-soft,#FEF3C7);color:var(--ink,#18181b);font-weight:700;font-size:15px;cursor:pointer;display:none;align-items:center;justify-content:center;overflow:hidden;padding:0;flex:none}
.mobMe img,.mobMe svg{width:100%;height:100%}
.mobMenu{position:fixed;z-index:300;min-width:210px;background:var(--card,#fff);color:var(--ink,#18181b);border:1px solid var(--line,#e4e4e7);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.18);padding:6px}
.mobMenu button{display:flex;gap:10px;align-items:center;width:100%;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-size:15px;text-align:start;padding:0 12px;border-radius:10px;cursor:pointer}
.mobMenu button:hover{background:var(--line,#f4f4f5)}.mobMenu .mobWho{font-weight:700;padding:10px 12px 6px;font-size:14px}.mobMenu .rm{color:#B91C1C;border-top:1px solid var(--line,#e4e4e7);border-radius:0 0 10px 10px}
body.mobTeacherMe .who{display:none!important}
body.mobTeacherMe #helpBtn,body.mobTeacherMe #themeBtn{display:none!important}
body.mobTeacherMe .mobMe{display:inline-flex}
body.mobBoardMe header #helpBtn,body.mobBoardMe header #langBtn,body.mobBoardMe header #themeBtn,body.mobBoardMe header #signOut{display:none!important}
body.mobBoardMe .mobMe{display:inline-flex;background:var(--brand-tint,#FEF3C7)}
.mobMe{margin-inline-start:auto}.mobMe svg.mobP{width:22px;height:22px}
@media (max-width:899px){
}
@media (max-width:700px){
  body.mobBoardMe header h1,body.mobBoardMe header .brandT{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.mobRange #range{display:none}
  body.mobRange #range.mobOpen{display:flex;flex-wrap:wrap;gap:8px;position:fixed;inset-inline:0;bottom:0;z-index:310;background:var(--card,#fff);padding:14px 14px calc(18px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0;box-shadow:0 0 0 100vmax rgba(0,0,0,.35)}
  body.mobRange #range.mobOpen::before{content:"";flex:1 1 100%;height:4px;max-width:40px;margin:0 auto 6px;border-radius:9px;background:var(--line,#ddd)}
  body.mobRange #range.mobOpen .chip{flex:1 1 40%;min-height:46px;justify-content:center}
  body.mobRange #refresh,body.mobRange #rangeNote{display:none}
  .mobRangeChip{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border-radius:999px;border:0;background:var(--ink,#18181b);color:var(--card,#fff);font:inherit;font-weight:600;font-size:14px;margin:4px 0 8px;cursor:pointer}
  .mobRangeChip small{font-weight:400;opacity:.8;font-size:12.5px}
  #stT.mobCards,#stT.mobCards tbody{display:block;min-width:0!important;width:100%!important;max-width:100%}
  .ttWrap:has(> #stT.mobCards){overflow:visible}
  #stT.mobCards tr:first-child{display:none}
  #stT.mobCards tr{display:block;border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:8px 12px;margin:0 0 8px;background:var(--card,#fff)}
  #stT.mobCards td{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:3px 0;border:0;text-align:end;font-size:14px;width:auto!important;min-width:0!important;white-space:normal}
  #stT.mobCards td::before{content:attr(data-l);color:var(--muted,#71717a);text-align:start;font-size:12.5px}
  #stT.mobCards td:first-child{font-weight:700;font-size:15px;justify-content:flex-start}#stT.mobCards td:first-child::before{display:none}
  .mobFade{-webkit-mask-image:linear-gradient(to var(--fadeTo,right),#000 calc(100% - 44px),transparent);mask-image:linear-gradient(to var(--fadeTo,right),#000 calc(100% - 44px),transparent)}
  .mobFade.both{-webkit-mask-image:linear-gradient(to right,transparent,#000 40px,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(to right,transparent,#000 40px,#000 calc(100% - 44px),transparent)}
  .aeMenu,.asTMenu:not([hidden]){position:fixed!important;left:0!important;right:0!important;top:auto!important;bottom:0!important;width:auto!important;max-width:none!important;border-radius:18px 18px 0 0!important;padding:8px 8px calc(14px + env(safe-area-inset-bottom))!important;box-shadow:0 0 0 100vmax rgba(0,0,0,.35)!important;z-index:320!important}
  .aeMenu::before,.asTMenu:not([hidden])::before{content:"";display:block;width:40px;height:4px;border-radius:9px;background:var(--line,#ddd);margin:2px auto 8px}
  .aeMenu button,.asTMenu button{min-height:50px!important;font-size:15px!important}
}
.mobOff{position:fixed;left:0;right:0;top:0;z-index:400;padding:calc(6px + env(safe-area-inset-top)) 12px 6px;background:#FEF3C7;color:#92400E;font-size:13px;font-weight:600;text-align:center;transform:translateY(-100%);transition:transform .25s}
.mobOff.on{transform:none}.mobOff.ok{background:#DCFCE7;color:#166534}
[data-theme="dark"] .mobOff{background:#3a2e10;color:#FDE68A}[data-theme="dark"] .mobOff.ok{background:#12301d;color:#86EFAC}`;
  document.head.appendChild(st);
  if (!PAGE) return;

  // ---------- 4 · the tab bar steps away while typing ----------
  if (touch) {
    let t = 0;
    document.addEventListener("focusin", ev => { if (ev.target.matches && ev.target.matches("input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,select,[contenteditable]")) { clearTimeout(t); document.body.classList.add("mobTyping"); } });
    document.addEventListener("focusout", () => { clearTimeout(t); t = setTimeout(() => { const a = document.activeElement; if (!a || !a.matches || !a.matches("input,textarea,select,[contenteditable]")) document.body.classList.remove("mobTyping"); }, 120); });
  }

  // ---------- small menu (5, 6) ----------
  function menu(btn, items) {
    closeMenu();
    const m = document.createElement("div"); m.className = "mobMenu"; m.setAttribute("role", "menu");
    m.innerHTML = items.map((it, i) => it.head ? `<div class="mobWho">${esc(it.head)}</div>` : `<button type="button" role="menuitem" data-i="${i}" class="${it.danger ? "rm" : ""}">${it.ic ? `<span aria-hidden="true">${it.ic}</span>` : ""}<span>${esc(it.t)}</span></button>`).join("");
    document.body.appendChild(m);
    const r = btn.getBoundingClientRect();
    m.style.top = (r.bottom + 8) + "px";
    if (rtl()) m.style.left = Math.max(8, r.left) + "px"; else m.style.right = Math.max(8, innerWidth - r.right) + "px";
    m.addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (!b) return; closeMenu(); setTimeout(() => items[+b.dataset.i].go(), 0); });
    setTimeout(() => document.addEventListener("click", function off(ev) { if (!ev.target.closest(".mobMenu")) { closeMenu(); document.removeEventListener("click", off, true); } }, true), 0);
  }
  function closeMenu() { const m = document.querySelector(".mobMenu"); if (m) m.remove(); }
  const clickId = id => () => { const b = $(id); if (b) b.click(); };
  const txt = id => (($(id) || {}).textContent || "").trim();

  // ---------- 5 · teacher: one "me" button ----------
  if (PAGE === "teacher" && $("helpBtn") && $("signOut")) {
    const me = document.createElement("button"); me.type = "button"; me.className = "mobMe"; me.setAttribute("aria-label", "Me: theme, help, sign out");
    $("helpBtn").parentNode.insertBefore(me, $("helpBtn"));
    const face = () => { const f = $("meFace"); me.innerHTML = f && f.innerHTML.trim() ? f.innerHTML : esc((txt("whoName") || "?").charAt(0)); };
    const sync = () => { const on = $("app") && !$("app").hidden; document.body.classList.toggle("mobTeacherMe", on); if (on) face(); };
    new MutationObserver(sync).observe($("app"), { attributes: true, attributeFilter: ["hidden"] });
    if ($("meFace")) new MutationObserver(face).observe($("meFace"), { childList: true, subtree: true });
    sync();
    me.addEventListener("click", () => menu(me, [
      { head: txt("whoName") || "Me" },
      { ic: "☺", t: "My face", go: clickId("meFace") },
      { ic: "◐", t: "Theme: " + (txt("themeBtn") || "Auto"), go: clickId("themeBtn") },
      { ic: "?", t: "Help", go: clickId("helpBtn") },
      { ic: "★", t: "What's new", go: () => { const w = document.querySelector('[data-wn="history"]'); if (w) w.click(); } }
    ].concat(window.ROLES ? ROLES.menuItems() : [], [
      { ic: "⎋", t: "Sign out", danger: true, go: window.ROLES ? () => { if ((!window.confirmDiscard || confirmDiscard()) && (!window.confirmGradeDiscard || confirmGradeDiscard())) ROLES.signOutAll(); } : clickId("signOut") }
    ])));
  }

  // ---------- 6 · board: one menu button ----------
  if (PAGE === "board" && $("langBtn")) {
    const me = document.createElement("button"); me.type = "button"; me.className = "mobMe"; me.innerHTML = '<svg class="mobP" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"/></svg>';
    $("helpBtn").parentNode.insertBefore(me, $("helpBtn"));
    document.body.classList.add("mobBoardMe");
    me.setAttribute("aria-label", "Menu");
    me.addEventListener("click", () => {
      const out = !$("signOut").hidden;
      menu(me, [
        { ic: "A", t: txt("langBtn") || "English", go: clickId("langBtn") },
        { ic: "◐", t: txt("themeBtn") || "Dark", go: clickId("themeBtn") },
        { ic: "?", t: AR() ? "مساعدة" : "Help", go: clickId("helpBtn") }
      ].concat(window.ROLES ? ROLES.menuItems().map(v => Object.assign({}, v, { t: AR() ? v.t.replace("View as Teacher", "عرض المعلم").replace("View as Admin", "عرض الإدارة") : v.t })) : [], out ? [{ ic: "⎋", t: txt("signOut"), danger: true, go: clickId("signOut") }] : []));
    });
  }

  // ---------- 7 · board: the date range as one chip ----------
  if (PAGE === "board" && $("range")) {
    const R = $("range");
    const chip = document.createElement("button"); chip.type = "button"; chip.className = "mobRangeChip";
    R.parentNode.insertBefore(chip, R);
    const lab = () => { const on = R.querySelector(".chip.on") || R.querySelector(".chip"); const note = txt("rangeNote"); chip.innerHTML = `<span>${esc(on ? on.textContent.trim() : "")} ▾</span>${note ? `<small>${esc(note.replace(/^[^0-9]*/, ""))}</small>` : ""}`; };
    const mq = matchMedia("(max-width:700px)");
    const apply = () => { document.body.classList.toggle("mobRange", mq.matches); chip.hidden = !mq.matches; if (!mq.matches) R.classList.remove("mobOpen"); };
    (mq.addEventListener ? mq.addEventListener("change", apply) : mq.addListener(apply)); apply();
    new MutationObserver(lab).observe(R, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true, characterData: true });
    if ($("rangeNote")) new MutationObserver(lab).observe($("rangeNote"), { childList: true, characterData: true, subtree: true });
    lab();
    chip.addEventListener("click", ev => { ev.stopPropagation(); R.classList.add("mobOpen"); });
    R.addEventListener("click", ev => { const c = ev.target.closest(".chip[data-range]"); if (c && c.dataset.range !== "custom") setTimeout(() => R.classList.remove("mobOpen"), 120); });
    R.addEventListener("change", () => { if (R.querySelectorAll('input[type=date]').length && [...R.querySelectorAll('input[type=date]')].every(i => i.value)) setTimeout(() => R.classList.remove("mobOpen"), 200); });
    document.addEventListener("click", ev => { if (R.classList.contains("mobOpen") && !ev.target.closest("#range") && ev.target !== chip) R.classList.remove("mobOpen"); }, true);
  }

  // ---------- 8 · admin Students: cards on a phone ----------
  if (PAGE === "admin" && $("stT")) {
    const T = $("stT"), mq = matchMedia("(max-width:700px)");
    const label = () => {
      T.classList.toggle("mobCards", mq.matches);
      const head = T.querySelector("tr"); if (!head) return;
      const H = [...head.children].map(th => th.textContent.replace(/[↑↓▲▼]/g, "").trim());
      [...T.querySelectorAll("tr")].slice(1).forEach(tr => [...tr.children].forEach((td, i) => { if (H[i] && td.getAttribute("data-l") !== H[i]) td.setAttribute("data-l", H[i]); }));
    };
    new MutationObserver(label).observe(T, { childList: true });
    (mq.addEventListener ? mq.addEventListener("change", label) : mq.addListener(label)); label();
  }

  // ---------- 9 and 11 · small text and rows that scroll ----------
  let q = 0;
  function pass() {
    q = 0;
    if (!narrow()) return;
    // 9: nothing under 12 pt (badges keep their size)
    document.querySelectorAll("#app *, main *, .aeIn *, .asTIn *").forEach(el => {
      if (el.dataset.mob12 || !el.firstChild || el.closest(".navBadge,.nbadge,.mkuRt,.mobNo12,svg")) return;
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) return;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs && fs < 12) { el.style.fontSize = "12px"; el.dataset.mob12 = "1"; }
    });
    // 11: a soft fade on the side that still has more
    document.querySelectorAll(".tabs,.subtabs,.stTabs,[role=tablist],.asTTabs,#asTTabs,.chips,.seg,.kindTabs").forEach(el => {
      const cs = getComputedStyle(el); if (!/(auto|scroll)/.test(cs.overflowX) || cs.position === "fixed") return;
      if (!el.dataset.mobFade) { el.dataset.mobFade = "1"; el.addEventListener("scroll", () => fade(el), { passive: true }); }
      fade(el);
    });
  }
  function fade(el) {
    const max = el.scrollWidth - el.clientWidth;
    if (max < 4) { el.classList.remove("mobFade", "both"); return; }
    const x = Math.abs(el.scrollLeft), r = rtl();
    const atStart = x < 4, atEnd = x > max - 4;
    el.classList.toggle("mobFade", !(atStart && atEnd));
    el.classList.toggle("both", !atStart && !atEnd);
    el.style.setProperty("--fadeTo", (atStart !== r) ? "right" : "left");
  }
  new MutationObserver(() => { if (!q) q = setTimeout(pass, 250); }).observe(document.body, { childList: true, subtree: true });
  addEventListener("resize", () => { if (!q) q = setTimeout(pass, 250); });
  pass();

  // ---------- 12 · offline: a calm line, and marks / comments wait on the phone ----------
  const bar = document.createElement("div"); bar.className = "mobOff"; bar.setAttribute("role", "status"); document.body.appendChild(bar);
  let lastOk = Date.now();
  const hhmm = t => new Date(t).toTimeString().slice(0, 5);
  function off(on, text) {
    if (on) { bar.className = "mobOff on"; bar.textContent = text || (AR() ? "● لا يوجد اتصال · آخر بيانات من " : "● No connection · showing the last data from ") + hhmm(lastOk); }
    else if (bar.classList.contains("on") && !bar.classList.contains("ok")) { bar.className = "mobOff on ok"; bar.textContent = AR() ? "✓ عاد الاتصال" : "✓ Back online"; setTimeout(() => { bar.className = "mobOff"; }, 1800); }
  }
  addEventListener("offline", () => off(true));
  addEventListener("online", () => { off(false); flush(); });
  // notice failed requests made by the page (fetch)
  if (window.fetch && !window.fetch.mobWrapped) {
    const f0 = window.fetch;
    window.fetch = function () { return f0.apply(this, arguments).then(r => { lastOk = Date.now(); if (bar.classList.contains("on") && !bar.classList.contains("ok")) off(false); return r; }, e => { if (!navigator.onLine || /fetch|network|load failed/i.test(String(e && e.message))) off(true); throw e; }); };
    window.fetch.mobWrapped = true;
  }
  if (!navigator.onLine) off(true);

  // the waiting list (teacher marks and comments): { id, action, body, label, at }
  const QK = "mobQueue";
  const Q = () => { try { return JSON.parse(localStorage.getItem(QK) || "[]"); } catch (e) { return []; } };
  const Qsave = L => { try { localStorage.setItem(QK, JSON.stringify(L)); } catch (e) {} };
  function add(action, body, label) {
    const L = Q().filter(x => !(x.action === action && x.body && body && x.body.id === body.id)); // the newest wins for the same assessment
    L.push({ id: Date.now() + "" + Math.random().toString(36).slice(2, 6), action, body, label, at: Date.now() });
    Qsave(L);
    off(true, (AR() ? "● لا يوجد اتصال · " : "● No connection · ") + L.length + (AR() ? " في الانتظار، تُرسل عند عودة الاتصال" : " waiting to send when the signal is back"));
  }
  let flushing = false;
  async function flush() {
    if (flushing || !navigator.onLine || typeof window.post !== "function") return;
    const L = Q(); if (!L.length) return;
    flushing = true; let sent = 0;
    for (const x of L) {
      try { await window.post(x.action, x.body); sent++; Qsave(Q().filter(y => y.id !== x.id)); }
      catch (e) { if (/fetch|network|load failed|HTTP 5/i.test(String(e && e.message))) break; Qsave(Q().filter(y => y.id !== x.id)); alertBox((x.label || x.action) + ": " + e.message); }
    }
    flushing = false;
    if (sent) { bar.className = "mobOff on ok"; bar.textContent = "✓ " + (AR() ? "تم الإرسال: " : "Sent: ") + sent + (AR() ? "" : " saved while offline"); setTimeout(() => { bar.className = "mobOff"; }, 2600); if (window.asTLoad) try { window.asTLoad(); } catch (e) {} }
  }
  function alertBox(t) { const b = $("hMsg"); if (b) b.insertAdjacentHTML("beforeend", `<div class="msg">${esc(t)}</div>`); }
  setTimeout(flush, 2500);
  const isOffErr = e => !navigator.onLine || /failed to fetch|network|load failed|networkerror/i.test(String(e && e.message));
  window.MOBQ = { add, flush, list: Q, isOffErr };
})();
