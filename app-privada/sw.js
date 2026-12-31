// Generado por build_app.py
const VERSION = "vn2027-7eaa99f863";
const ASSETS = ["./", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/cover.jpg", "img/hanoi_lake.jpg", "img/hanoi_temple.jpg", "img/lanha_night.jpg", "img/lanha_boat.jpg", "img/trangan.jpg", "img/ninhbinh.jpg", "img/angkorwat.jpg", "img/bayon.jpg", "img/taprohm.jpg", "img/banteaysrei.jpg", "img/kulen.jpg", "img/hoian.jpg", "img/hoian_bridge.jpg", "img/myson.jpg", "img/haivan.jpg", "img/hue.jpg", "img/mausoleum.jpg", "img/westlake.jpg", "img/tonle.jpg", "img/cham.jpg", "img/kohrong.jpg", "img/th/cover.jpg", "img/th/hanoi_lake.jpg", "img/th/hanoi_temple.jpg", "img/th/lanha_night.jpg", "img/th/lanha_boat.jpg", "img/th/trangan.jpg", "img/th/ninhbinh.jpg", "img/th/angkorwat.jpg", "img/th/bayon.jpg", "img/th/taprohm.jpg", "img/th/banteaysrei.jpg", "img/th/kulen.jpg", "img/th/hoian.jpg", "img/th/hoian_bridge.jpg", "img/th/myson.jpg", "img/th/haivan.jpg", "img/th/hue.jpg", "img/th/mausoleum.jpg", "img/th/westlake.jpg", "img/th/tonle.jpg", "img/th/cham.jpg", "img/th/kohrong.jpg"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(VERSION)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: "reload"}))))
    .then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("vn2027-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(caches.match(key, {ignoreSearch: true}).then(hit => hit || fetch(req)));
});
