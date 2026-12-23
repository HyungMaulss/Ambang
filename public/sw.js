/* Service worker Ambang: menjaga materi dan soal tetap terbuka saat luring.
   Kunci jawaban ikut tersimpan di perangkat karena tryout luring menilai sendiri.
   Itu pilihan yang disengaja: banknya memang sudah terbuka di repositori publik. */
const CACHE = "ambang-v3";
const LURING = "/luring";
const INTI = ["/", "/latihan", "/latihan/bebas", "/tryout", LURING];

// Halaman yang isinya statis saat build. Sertifikat butuh progres dari server, jadi tidak disimpan.
const bolehSimpan = (p) =>
  !p.startsWith("/latihan/sertifikat") &&
  (INTI.includes(p) || p === "/excel" || /^\/(latihan|excel)\/[^/]+(\/[^/]+)?$/.test(p));

const kabari = async (pesan) => (await self.clients.matchAll()).forEach((k) => k.postMessage(pesan));

// Nama font hanya muncul di dalam CSS, jadi CSS yang sudah disimpan ikut dipindai.
// Dua pola karena jalur chunk memuat tanda kurung (app/(site)/...) sedangkan CSS menulis url(...).
const POLA_HTML = /\/_next\/static\/[^"'\\\s>]+/g;
const POLA_CSS = /\/_next\/static\/[^"'\s)]+/g;

const simpanAset = async (c, teks, pola) => {
  for (const a of new Set(teks.match(pola))) {
    if (await c.match(a)) continue;
    await c.add(a).catch(() => {});
    if (a.endsWith(".css")) await simpanAset(c, (await (await c.match(a))?.text()) ?? "", POLA_CSS);
  }
};

// Service worker baru mengambil alih setelah halaman pertama selesai dimuat, jadi berkas
// build halaman itu tidak lewat sini. Tanpa disimpan sekarang, halaman tersimpan tapi
// skripnya hilang saat luring dan React gagal dipasang.
const simpanHalaman = async (c, jalur) => {
  const res = await fetch(jalur);
  if (!res.ok) return;
  const html = await res.clone().text();
  await c.put(jalur, res);
  await simpanAset(c, html, POLA_HTML);
};

/** Unduh seluruh halaman materi sekali jalan, dipicu aplikasi saat masih daring. */
const unduhSemua = async () => {
  const c = await caches.open(CACHE);
  const daftar = await (await fetch("/luring-daftar")).json();
  let ke = 0;
  for (const jalur of daftar) {
    ke++;
    if (await c.match(jalur)) continue;
    await simpanHalaman(c, jalur);
    await kabari({ tipe: "unduh", ke, total: daftar.length });
  }
  await kabari({ tipe: "siap" });
};

self.addEventListener("message", (e) => {
  if (e.data === "unduh") e.waitUntil(unduhSemua().catch(() => kabari({ tipe: "siap" })));
});

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.all([c.add("/manifest.webmanifest").catch(() => {}), ...INTI.map((j) => simpanHalaman(c, j))]))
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
