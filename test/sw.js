// Background script for notifications (OMHG EVA SCHOOL).
// The server wakes this device with an empty message; this script asks the server what's new (pushInbox),
// shows it, and puts the number on the app icon. The same file is in test/ (it reads the config.js next to it).
self.window = self;
try { importScripts("config.js"); } catch (e) {}
const CFG = self.FEEDBACK_CONFIG || {};
const IN_TEST = /\/test\/sw\.js/.test(self.location.pathname);
const ICON = new URL((IN_TEST ? "../" : "") + "icons/icon-192.png", self.location).href;
const BOARD_ICON = new URL((IN_TEST ? "../" : "") + "icons/board-icon-192.png", self.location).href;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => e.waitUntil((async () => {
  const sub = await self.registration.pushManager.getSubscription();
  let out = null;
  try {
    const res = await fetch(CFG.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "pushInbox", key: CFG.key, endpoint: sub ? sub.endpoint : "" }) });
    out = await res.json();
  } catch (err) {}
  if (out && typeof out.badge === "number" && self.navigator.setAppBadge) {
    try { out.badge ? await self.navigator.setAppBadge(out.badge) : await self.navigator.clearAppBadge(); } catch (err) {}
  }
  const board = out && out.role === "board";
  const msgs = (out && out.messages) || [];
  // phones require a visible notification for every wake-up
  if (!msgs.length) return self.registration.showNotification("OMHG EVA SCHOOL", { body: "You have an update.", icon: board ? BOARD_ICON : ICON, tag: "omhg-update" });
  for (const m of msgs) {
    await self.registration.showNotification(m.title || "OMHG EVA SCHOOL", {
      body: m.body || "", icon: board ? BOARD_ICON : ICON, badge: ICON, tag: m.id || undefined,
      data: { url: new URL(m.url || "./", self.registration.scope).href } });
  }
})()));

// tap a notification: open the page (or bring it to the front)
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const same = wins.find(w => w.url.split("#")[0] === url.split("#")[0]);
    if (same) { await same.focus(); if (url.includes("#")) try { same.navigate(url); } catch (err) {} return; }
    await self.clients.openWindow(url);
  })());
});
