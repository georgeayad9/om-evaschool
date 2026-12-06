// ===================== NOTIFICATIONS on this device (teacher and board pages) =====================
// PUSH.init({ call, role, swUrl, place }) shows a small card "Get notifications on this device" when it can be turned on.
//   call(action, data) → the page's own request function (it adds the sign-in)
//   role: "teacher" | "board"
// PUSH.badge(n) puts the number on the app icon while the page is open.
// Server side: apps-script/Push.gs, convex/push.ts; background: sw.js
(function () {
  const W = {
    en: { title: "Get notifications on this device", text: "Timetable changes, reminders and messages from the seniors, even when the site is closed.",
      on: "Turn on", later: "Not now", done: "Notifications are on for this device.", off: "Turn off on this device",
      denied: "Notifications are blocked for this site. Allow them in the browser or phone settings, then try again.",
      ios: "On iPhone: first add this site to the Home Screen (Share → Add to Home Screen), open it from there, then turn notifications on.",
      fail: "Could not turn on notifications: " },
    ar: { title: "استقبل الإشعارات على هذا الجهاز", text: "تغييرات الجدول والتذكيرات ورسائل رؤساء الأقسام، حتى والموقع مغلق.",
      on: "تفعيل", later: "ليس الآن", done: "الإشعارات مفعّلة على هذا الجهاز.", off: "إيقاف على هذا الجهاز",
      denied: "الإشعارات محظورة لهذا الموقع. اسمح بها من إعدادات المتصفح أو الهاتف ثم حاول مرة أخرى.",
      ios: "على الآيفون: أضف الموقع أولًا إلى الشاشة الرئيسية (مشاركة ← إضافة إلى الشاشة الرئيسية)، وافتحه من هناك، ثم فعّل الإشعارات.",
      fail: "تعذّر تفعيل الإشعارات: " }
  };
  let C = null;
  const lang = () => (C && C.lang && C.lang()) || "en";
  const t = k => (W[lang()] || W.en)[k];
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const supported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  const b64 = s => { const p = "=".repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, c => c.charCodeAt(0)); };
  const device = () => (isIOS ? "iPhone/iPad" : /Android/.test(navigator.userAgent) ? "Android" : /Mac/.test(navigator.platform) ? "Mac" : /Win/.test(navigator.platform) ? "Windows" : "Device") +
    " · " + (/Edg\//.test(navigator.userAgent) ? "Edge" : /Chrome\//.test(navigator.userAgent) ? "Chrome" : /Firefox\//.test(navigator.userAgent) ? "Firefox" : "Safari");

  async function reg() { return navigator.serviceWorker.register(C.swUrl, { scope: C.scope || "./" }); }
  async function current() { try { const r = await navigator.serviceWorker.getRegistration(C.scope || "./"); return r && await r.pushManager.getSubscription(); } catch (e) { return null; } }

  async function enable() {
    if (isIOS && !standalone()) throw new Error(t("ios"));
    const perm = await Notification.requestPermission();
    if (perm !== "granted") throw new Error(t("denied"));
    const r = await reg(); await navigator.serviceWorker.ready;
    const key = (await C.call("pushKey", {})).key;
    if (!key) throw new Error("the server has no notification key yet");
    let sub = await r.pushManager.getSubscription();
    if (!sub) sub = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(key) });
    await C.call(C.role === "board" ? "pushBoardSubscribe" : "pushSubscribe", { endpoint: sub.endpoint, device: device() });
    store("pushOn:" + C.role, "1");
    return sub;
  }
  async function disable() {
    const sub = await current();
    if (sub) { try { await C.call("pushForget", { endpoint: sub.endpoint }); } catch (e) {} await sub.unsubscribe(); }
    store("pushOn:" + C.role, "");
  }

  function css() {
    if (document.getElementById("pushCss")) return;
    const s = document.createElement("style"); s.id = "pushCss";
    s.textContent = `.pushCard{display:flex;gap:12px;align-items:center;flex-wrap:wrap;border:1px solid #FCD34D;background:#FEF9E7;color:#5B4500;border-radius:14px;padding:12px 14px;margin:0 0 14px;font-size:14.5px;line-height:1.5}
[data-theme="dark"] .pushCard{background:#2A2414;border-color:#78350F;color:#F5D27A}
.pushCard b{display:block;font-size:15px}.pushCard .pushTx{flex:1;min-width:200px}
.pushCard button{border:1px solid currentColor;background:transparent;color:inherit;border-radius:10px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer}
.pushCard button.go{background:#18181B;color:#fff;border-color:#18181B;font-weight:600}
[data-theme="dark"] .pushCard button.go{background:#F7C948;color:#141414;border-color:#F7C948}
.pushCard .pushErr{flex-basis:100%;font-size:13.5px}`;
    document.head.appendChild(s);
  }
  // the card: shown when notifications are possible here and not on yet, unless "Not now" in the last 14 days
  async function card() {
    const place = typeof C.place === "function" ? C.place() : C.place;
    if (!place || !supported() && !(isIOS && !standalone())) return;
    const old = document.getElementById("pushCard"); if (old) old.remove();
    if (supported() && Notification.permission === "granted" && await current()) return;
    if (Number(store("pushLater:" + C.role) || 0) > Date.now()) return;
    css();
    const box = document.createElement("div"); box.className = "pushCard"; box.id = "pushCard";
    box.setAttribute("dir", lang() === "ar" ? "rtl" : "ltr");
    const iosFirst = isIOS && !standalone();
    box.innerHTML = `<div class="pushTx"><b>${t("title")}</b>${iosFirst ? t("ios") : t("text")}</div>` +
      (iosFirst ? "" : `<button type="button" class="go" data-p="on">${t("on")}</button>`) + `<button type="button" data-p="later">${t("later")}</button><div class="pushErr"></div>`;
    box.addEventListener("click", async ev => {
      const b = ev.target.closest("[data-p]"); if (!b) return;
      if (b.dataset.p === "later") { store("pushLater:" + C.role, String(Date.now() + 14 * 86400000)); box.remove(); return; }
      b.disabled = true;
      try { await enable(); box.innerHTML = `<div class="pushTx"><b>✓ ${t("done")}</b></div>`; setTimeout(() => box.remove(), 4000); }
      catch (e) { b.disabled = false; box.querySelector(".pushErr").textContent = /blocked|محظورة|iPhone|الآيفون/.test(e.message) ? e.message : t("fail") + e.message; }
    });
    place.prepend(box);
  }

  window.PUSH = {
    init(cfg) {
      C = cfg;
      if (!supported()) return;
      // keep the background script up to date, and tell the server the device is still in use
      navigator.serviceWorker.getRegistration(C.scope || "./").then(r => { if (r) r.update().catch(() => {}); });
      setTimeout(card, 1500);
    },
    refresh: () => C && card(),
    badge(n) { try { if (!navigator.setAppBadge) return; n > 0 ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch (e) {} },
    enable, disable, current, supported
  };
})();
