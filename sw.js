/* Service worker: cho phép học liệu chạy offline sau lần mở đầu tiên (phòng học mạng yếu). */
const CACHE = "ruatay-v10";
const CORE = [
    "./",
    "./index.html",
    "./style.css?v=10",
    "./data-khbd.js?v=10",
    "./app.js?v=10",
    "./sim.js?v=10",
    "./manifest.webmanifest",
    "./assets/demo_poster.jpg",
    "./assets/g_aaa.jpg",
    "./assets/g_bom.jpg",
    "./assets/g_carton.jpg",
    "./assets/g_cb.jpg",
    "./assets/g_day.jpg",
    "./assets/g_glue.jpg",
    "./assets/g_ong.jpg",
    "./assets/g_pin.jpg",
    "./assets/g_relay.jpg",
    "./assets/g_tray.jpg",
    "./assets/g_wago.jpg",
    "./assets/icon-192.png",
    "./assets/icon-512.png",
    "./assets/logo_hcmute.png",
    "./assets/s1.jpg",
    "./assets/s10.jpg",
    "./assets/s11a.jpg",
    "./assets/s11b.jpg",
    "./assets/s12.jpg",
    "./assets/s12b.jpg",
    "./assets/s2.jpg",
    "./assets/s3.jpg",
    "./assets/s4.jpg",
    "./assets/s5.jpg",
    "./assets/s6.jpg",
    "./assets/s7.jpg",
    "./assets/s8.jpg",
    "./assets/s9.jpg",
    "./assets/so_do_khoi.png",
    "./assets/so_do_noi_day.png",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.headers.has("range")) return; // video tua: để trình duyệt tự xử lý
  if (req.mode === "navigate") {
    // Trang HTML: ưu tiên mạng để luôn có bản mới, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", cp)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && r.type === "basic") { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
    return r;
  })));
});
