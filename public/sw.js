/* Service worker Ambang: menjaga materi tetap terbuka saat luring.
   Soal latihan dan tryout datang dari Supabase (lintas-asal) dan sengaja tidak pernah disimpan di sini. */
const CACHE = "ambang-v2";
const LURING = "/luring";

// Halaman yang isinya statis saat build, jadi aman disimpan setelah dibuka: materi, pelajaran Excel, dan daftarnya.
const bolehSimpan = (p) =>
  !/^\/latihan\/(bebas|sertifikat)/.test(p) &&
  (p === "/" || p === "/latihan" || p === "/excel" || p === LURING || /^\/(latihan|excel)\/[^/]+(\/[^/]+)?$/.test(p));

// Service worker baru mengambil alih setelah halaman pertama selesai dimuat, jadi berkas
// build halaman itu tidak lewat sini. Tanpa disimpan sekarang, halaman tersimpan tapi
// skripnya hilang saat luring dan React gagal dipasang.
const simpanHalaman = async (c, jalur) => {
  const res = await fetch(jalur);
  if (!res.ok) return;
  const html = await res.clone().text();
  await c.put(jalur, res);
  const aset = new Set(html.match(/\/_next\/static\/[^"'\\\s>]+/g));
  await Promise.all([...aset].map((a) => c.add(a).catch(() => {})));
};

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        Promise.all([c.add("/manifest.webmanifest").catch(() => {}), ...["/", "/latihan", LURING].map((j) => simpanHalaman(c, j))]),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()),
  );
});

const simpan = async (req, res) => {
  if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  // Berkas build bernama hash: isinya tidak pernah berubah, jadi ambil dari simpanan lebih dulu.
  if (url.pathname.startsWith("/_next/static/")) {
    e.respondWith(caches.match(request).then((c) => c || fetch(request).then((r) => simpan(request, r))));
    return;
  }

  if (request.mode !== "navigate") return;

  // Jaringan dulu agar materi yang diperbarui selalu terbaca; simpanan hanya dipakai saat jaringan mati.
  e.respondWith(
    fetch(request)
      .then((r) => (bolehSimpan(url.pathname) ? simpan(request, r) : r))
      .catch(async () => (await caches.match(request)) || (await caches.match(LURING)) || Response.error()),
  );
});
