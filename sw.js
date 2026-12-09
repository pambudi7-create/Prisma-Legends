const CACHE_NAME = "prisma-legends-v4.5";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./meja-stabil.html",
  "./misi.js?v=11",
  "./adegan-misi1.js?v=5",
  "./models/alas.glb?v=1",
  "./models/m1_kubus.glb?v=3",
  "./models/m2_balok.glb?v=3",
  "./models/m3_prisma3.glb?v=3",
  "./models/m4_prisma5.glb?v=3",
  "./vendor/three/three.module.min.js",
  "./vendor/three/addons/loaders/GLTFLoader.js",
  "./vendor/three/addons/controls/OrbitControls.js",
  "./vendor/three/addons/environments/RoomEnvironment.js",
  "./vendor/three/addons/utils/BufferGeometryUtils.js",
  "./icons/logo-prisma.png",
  "./fonts/Urbanist-var.woff2",
  "./fonts/Sora-var.woff2",
  "./fonts/BarlowCondensed-600.woff2",
  "./fonts/BarlowCondensed-700.woff2",
  "./fonts/Cinzel-700.woff2",
  "./ranks/warior.png",
  "./ranks/elite.png",
  "./ranks/master.png",
  "./ranks/grandmaster.png",
  "./ranks/epic.png",
  "./ranks/legend.png",
  "./ranks/mythic.png",
  "./ranks/mythicprisma.png",
  "./ranks/mythicvolume.png",
  "./ranks/immortalgeometri.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Jangan cache request API Google Apps Script agar soal dan skor selalu real-time
  if (event.request.url.includes("script.google.com")) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
