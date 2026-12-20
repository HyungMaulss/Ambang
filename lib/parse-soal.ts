// Parser template soal (E1/E3). Murni, tanpa dependensi.
// Format per soal:
//   Soal: <teks>            (boleh "Soal 1:" / "Soal 1.")
//   A. <opsi> … E. <opsi>
//   Kunci: C                (TWK/TIU/psikotes)  ATAU  Bobot: A=3, B=5, C=1, D=2, E=4  (TKP)
//   Pembahasan: <teks>      (opsional)
//   Tulis [gambar] di teks soal bila ada gambar — ditandai untuk diisi manual (E6).
//
// Selain template itu, parser juga menerima bentuk umum di PDF kumpulan soal:
//   1. <teks soal> A. <opsi> B. <opsi> C. <opsi> D. <opsi> E. <opsi>
// Nomor soal harus berurutan, sehingga daftar bernomor di dalam teks soal tidak ikut terpotong.
// Berkas seperti itu biasanya tanpa kunci jawaban; kuncinya diisi sendiri di pratinjau.

export type ParsedQuestion = {
  body: string;
  options: { label: string; body: string; score: number }[];
  type: "single" | "weighted";
  explanation: string;
  needsImage: boolean;
  errors: string[];
};

const SOAL = /^soal\s*\d*\s*[:.)]\s*/i;
const NOMOR = /^(\d{1,3})\s*[.)]\s+/;
const OPT = /^([A-E])\s*[.)]\s*(.*)$/;
// label opsi di tengah baris: harus didahului spasi atau kurung agar "Pasal 28 E," tidak ikut tertangkap
const OPT_SEBARIS = /(?:^|[\s(])([A-E])\s*[.)]\s+/g;
const KUNCI = /^kunci(?:\s+jawaban)?\s*:\s*([A-E])\b/i;
const BOBOT = /^bobot\s*:\s*(.*)$/i;
const BAHAS = /^pembahasan\s*:\s*(.*)$/i;

/** Kepala/kaki halaman yang berulang di PDF (mis. alamat situs penerbit) dibuang supaya tidak masuk ke teks soal. */
function tanpaHiasanHalaman(lines: string[]) {
  const hitung = new Map<string, number>();
  for (const l of lines) if (l.length >= 20) hitung.set(l, (hitung.get(l) ?? 0) + 1);
  const buang = new Set([...hitung].filter(([l, n]) => n >= 3 && !OPT.test(l) && !NOMOR.test(l) && !SOAL.test(l)).map(([l]) => l));
  return lines.filter((l) => !buang.has(l));
}

/**
 * Pecah "A. satu B. dua C. tiga D. empat E. lima" yang menyatu dalam satu baris.
 * Hanya diterima bila kelima label muncul berurutan A→E, supaya huruf di tengah kalimat tidak disalahartikan.
 */
function pecahOpsiSebaris(teks: string) {
  const temu: { label: string; mulai: number; isi: number }[] = [];
  let next = "A";
  OPT_SEBARIS.lastIndex = 0;
  for (let m: RegExpExecArray | null; (m = OPT_SEBARIS.exec(teks)); ) {
    if (m[1] !== next) continue;
    const at = m.index + m[0].indexOf(m[1]);
    temu.push({ label: m[1], mulai: at, isi: m.index + m[0].length });
    next = String.fromCharCode(next.charCodeAt(0) + 1);
    if (next > "E") break;
  }
  if (temu.length !== 5) return null;
  return {
    body: teks.slice(0, temu[0].mulai).trim(),
    options: temu.map((t, i) => ({ label: t.label, body: teks.slice(t.isi, temu[i + 1]?.mulai ?? teks.length).trim() })),
  };
}

export function parseSoal(text: string): ParsedQuestion[] {
  const lines = tanpaHiasanHalaman(text.replace(/\r/g, "").split("\n").map((l) => l.trim()));
  const blocks: string[][] = [];
  let berikutnya = 0; // nomor soal yang ditunggu; 0 = belum ada soal bernomor
  // Soal baru hanya diterima bila soal sebelumnya sudah punya opsi A–E. Tanpa syarat ini, daftar bernomor
  // di dalam teks soal ("1) … 2) … 3) …") bisa kebetulan menyamai nomor berikutnya dan memotong soal jadi dua.
  const sudahBeropsi = (b?: string[]) => !b || b.some((l) => OPT.test(l) || !!pecahOpsiSebaris(l));
  for (const line of lines) {
    const n = line.match(NOMOR);
    if (SOAL.test(line)) (blocks.push([line.replace(SOAL, "")]), (berikutnya = 0));
    else if (n && (berikutnya === 0 ? !blocks.length : Number(n[1]) === berikutnya) && sudahBeropsi(blocks[blocks.length - 1])) {
      blocks.push([line.replace(NOMOR, "")]);
      berikutnya = Number(n[1]) + 1;
    } else if (blocks.length && line) blocks[blocks.length - 1].push(line);
  }
  return blocks.map(parseBlock);
}

/** Baris yang memuat seluruh opsi sekaligus dipecah dulu, supaya loop di bawah memperlakukannya seperti opsi biasa. */
function ratakanBlok(block: string[]) {
  const out: string[] = [];
  for (const line of block) {
    const pecah = OPT.test(line) || KUNCI.test(line) || BOBOT.test(line) || BAHAS.test(line) ? null : pecahOpsiSebaris(line);
    if (!pecah) out.push(line);
    else {
      if (pecah.body) out.push(pecah.body);
      for (const o of pecah.options) out.push(`${o.label}. ${o.body}`);
    }
  }
  return out;
}

function parseBlock(blokMentah: string[]): ParsedQuestion {
  const block = ratakanBlok(blokMentah);
  let body = "";
  let explanation = "";
  let key: string | null = null;
  let weights: Record<string, number> | null = null;
  const opts: { label: string; body: string }[] = [];
  let section: "body" | "opt" | "bahas" = "body";

  for (const line of block) {
    let m: RegExpMatchArray | null;
    if ((m = line.match(KUNCI))) {
      key = m[1].toUpperCase();
      section = "opt";
    } else if ((m = line.match(BOBOT))) {
      weights = {};
      for (const [, l, v] of m[1].matchAll(/([A-E])\s*[=:]\s*([1-5])/gi)) weights[l.toUpperCase()] = Number(v);
      section = "opt";
    } else if ((m = line.match(BAHAS))) {
      explanation = m[1];
      section = "bahas";
    } else if (section !== "bahas" && (m = line.match(OPT))) {
      opts.push({ label: m[1].toUpperCase(), body: m[2] });
      section = "opt";
    } else if (section === "body") body += (body ? "\n" : "") + line;
    else if (section === "bahas") explanation += " " + line;
    else if (opts.length) opts[opts.length - 1].body += " " + line;
  }

  const type = weights ? "weighted" : "single";
  const options = opts.map((o) => ({ ...o, score: weights ? weights[o.label] ?? 0 : o.label === key ? 5 : 0 }));
  const errors: string[] = [];
  if (!body) errors.push("Teks soal kosong.");
  if (opts.length !== 5) errors.push(`Butuh 5 opsi A–E, ditemukan ${opts.length}.`);
  if (new Set(opts.map((o) => o.label)).size !== opts.length) errors.push("Ada label opsi ganda.");
  if (!key && !weights) errors.push("Tidak ada baris Kunci: atau Bobot:.");
  if (key && !opts.some((o) => o.label === key)) errors.push(`Kunci ${key} tidak ada di opsi.`);
  if (weights && opts.some((o) => !weights![o.label])) errors.push("Bobot TKP harus diisi 1–5 untuk setiap opsi.");

  return { body, options, type, explanation: explanation.trim(), needsImage: /\[gambar\]/i.test(body), errors };
}
