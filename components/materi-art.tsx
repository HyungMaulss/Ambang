/**
 * Ilustrasi kepala sub-materi.
 *
 * Digambar sebagai SVG di dalam kode, bukan berkas gambar: 96 sub-materi tidak mungkin diberi
 * ilustrasi satu per satu, dan gambar raster akan menambah unduhan di tiap halaman. Bentuknya
 * memakai currentColor sehingga ikut tema terang dan gelap, serta tetap tajam di layar mana pun.
 *
 * Satu gambar dipakai bersama oleh sub-materi yang sebidang, dipilih dari kata kunci pada slug.
 */

type Props = { className?: string };

const svg = {
  viewBox: "0 0 120 120",
  fill: "none" as const,
  xmlns: "http://www.w3.org/2000/svg",
};
const garis = { stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Perisai berbintang: Pancasila, pilar negara, ideologi. */
const Perisai = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M60 14 L100 28 V60c0 24-17 38-40 46-23-8-40-22-40-46V28Z" className="fill-accent/15" />
    <path d="M60 14 L100 28 V60c0 24-17 38-40 46-23-8-40-22-40-46V28Z" {...garis} />
    <path d="M20 60h80" {...garis} opacity={0.5} />
    <path d="m60 40 5.6 11.8 12.4 1.8-9 9.1 2.1 12.8L60 69.4l-11.1 6.1 2.1-12.8-9-9.1 12.4-1.8Z" className="fill-accent" stroke="none" />
  </svg>
);

/** Bendera berkibar: simbol negara, nasionalisme, bela negara. */
const Bendera = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M30 24c18-9 36 9 54 0v26c-18 9-36-9-54 0Z" className="fill-accent/70" stroke="none" />
    <path d="M30 50c18-9 36 9 54 0v26c-18 9-36-9-54 0Z" className="fill-accent/15" />
    <path d="M30 24c18-9 36 9 54 0v52c-18 9-36-9-54 0Z" {...garis} />
    <path d="M30 50c18-9 36 9 54 0" {...garis} />
    <path d="M30 18v88" {...garis} />
  </svg>
);

/** Timbangan: hukum, peradilan, hierarki peraturan, integritas. */
const Timbangan = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M60 22v72M38 94h44M26 40h68" {...garis} />
    <circle cx={60} cy={34} r={5} className="fill-accent" stroke="none" />
    <path d="M26 40 14 66h24ZM94 40 82 66h24Z" className="fill-accent/15" />
    <path d="M26 40 14 66h24ZM94 40 82 66h24Z" {...garis} />
    <path d="M26 40v-6M94 40v-6" {...garis} opacity={0.5} />
  </svg>
);

/** Gedung berpilar: lembaga negara, otonomi, desa, administrasi. */
const Gedung = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M60 18 18 40h84Z" className="fill-accent/25" />
    <path d="M60 18 18 40h84Z" {...garis} />
    <path d="M18 98h84" {...garis} />
    <path d="M30 48v42M48 48v42M72 48v42M90 48v42" {...garis} />
    <path d="M24 40h72" {...garis} opacity={0.5} />
    <circle cx={60} cy={30} r={3.4} className="fill-accent" stroke="none" />
  </svg>
);

/** Gugus pulau: wawasan nusantara, politik luar negeri, pertahanan. */
const Peta = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <circle cx={60} cy={60} r={42} className="fill-accent/10" />
    <circle cx={60} cy={60} r={42} {...garis} />
    <path d="M18 60h84" {...garis} opacity={0.4} />
    <path d="M26 46c12 8 26-4 38 2s22-2 30 2" {...garis} />
    <path d="M24 74c14-6 24 6 38 2s24 2 34-4" {...garis} />
    <circle cx={44} cy={58} r={4} className="fill-accent" stroke="none" />
    <circle cx={76} cy={66} r={3} className="fill-accent" stroke="none" />
  </svg>
);

/** Angka dan tombol: seluruh sub numerik. */
const Angka = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <rect x={22} y={16} width={76} height={88} rx={10} className="fill-accent/10" />
    <rect x={22} y={16} width={76} height={88} rx={10} {...garis} />
    <rect x={34} y={28} width={52} height={18} rx={4} className="fill-accent/35" stroke="none" />
    <circle cx={38} cy={62} r={5} {...garis} />
    <circle cx={60} cy={62} r={5} {...garis} />
    <circle cx={82} cy={62} r={5} className="fill-accent" stroke="none" />
    <circle cx={38} cy={84} r={5} {...garis} />
    <circle cx={60} cy={84} r={5} className="fill-accent" stroke="none" />
    <circle cx={82} cy={84} r={5} {...garis} />
  </svg>
);

/** Bangun datar: figural dan penalaran ruang. */
const Bentuk = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <rect x={18} y={18} width={36} height={36} rx={5} className="fill-accent/20" />
    <rect x={18} y={18} width={36} height={36} rx={5} {...garis} />
    <circle cx={84} cy={36} r={18} {...garis} />
    <circle cx={84} cy={36} r={8} className="fill-accent" stroke="none" />
    <path d="M36 66 18 100h36Z" {...garis} />
    <path d="M84 66 66 100h36Z" className="fill-accent/20" />
    <path d="M84 66 66 100h36Z" {...garis} />
  </svg>
);

/** Petikan kata: verbal, bacaan, bahasa, kalimat. */
const Kata = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <rect x={16} y={24} width={76} height={54} rx={10} className="fill-accent/12" />
    <rect x={16} y={24} width={76} height={54} rx={10} {...garis} />
    <path d="M34 78v18l18-18" {...garis} />
    <path d="M32 44h44M32 58h28" {...garis} />
    <circle cx={88} cy={88} r={14} className="fill-accent/25" />
    <circle cx={88} cy={88} r={14} {...garis} />
    <path d="M83 88h10" {...garis} />
  </svg>
);

/** Percabangan: logika, silogisme, penalaran, penugasan. */
const Cabang = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <circle cx={60} cy={24} r={11} className="fill-accent" stroke="none" />
    <circle cx={30} cy={70} r={11} className="fill-accent/20" />
    <circle cx={30} cy={70} r={11} {...garis} />
    <circle cx={90} cy={70} r={11} className="fill-accent/20" />
    <circle cx={90} cy={70} r={11} {...garis} />
    <circle cx={60} cy={102} r={10} {...garis} />
    <path d="M52 33 38 60M68 33l14 27M38 79l15 17M82 79 67 96" {...garis} />
  </svg>
);

/** Tiga orang: pelayanan, sosial, jejaring, kepemimpinan, empati. */
const Orang = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <circle cx={60} cy={34} r={13} className="fill-accent" stroke="none" />
    <path d="M36 92c0-13 11-22 24-22s24 9 24 22" {...garis} />
    <circle cx={26} cy={48} r={10} className="fill-accent/25" />
    <circle cx={26} cy={48} r={10} {...garis} />
    <path d="M10 92c0-11 7-18 16-18" {...garis} />
    <circle cx={94} cy={48} r={10} className="fill-accent/25" />
    <circle cx={94} cy={48} r={10} {...garis} />
    <path d="M110 92c0-11-7-18-16-18" {...garis} />
  </svg>
);

/** Kepala dan keping: psikotes. */
const Pikir = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M78 102V88c12-6 20-18 20-32 0-21-17-38-38-38S22 35 22 56c0 12 6 23 15 30v16Z" className="fill-accent/12" />
    <path d="M78 102V88c12-6 20-18 20-32 0-21-17-38-38-38S22 35 22 56c0 12 6 23 15 30v16Z" {...garis} />
    <path d="M60 32v20M60 52l-14 9M60 52l14 9" {...garis} />
    <circle cx={60} cy={30} r={5} className="fill-accent" stroke="none" />
    <circle cx={44} cy={64} r={5} className="fill-accent" stroke="none" />
    <circle cx={76} cy={64} r={5} className="fill-accent" stroke="none" />
  </svg>
);

/** Layar dan simpul: SPBE, informatika, keamanan siber, data, TIK. */
const Layar = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <rect x={14} y={22} width={92} height={62} rx={9} className="fill-accent/10" />
    <rect x={14} y={22} width={92} height={62} rx={9} {...garis} />
    <path d="M46 98h28M60 84v14" {...garis} />
    <circle cx={42} cy={44} r={6} className="fill-accent" stroke="none" />
    <circle cx={78} cy={44} r={6} {...garis} />
    <circle cx={60} cy={66} r={6} {...garis} />
    <path d="M47 48 56 61M73 48 65 61" {...garis} opacity={0.7} />
  </svg>
);

/** Dokumen bersegel: SKB, kebijakan, keuangan, kearsipan. */
const Dokumen = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <path d="M28 14h40l24 24v68H28Z" className="fill-accent/12" />
    <path d="M28 14h40l24 24v68H28Z" {...garis} />
    <path d="M68 14v24h24" {...garis} />
    <path d="M42 56h36M42 70h36M42 84h20" {...garis} opacity={0.75} />
    <circle cx={86} cy={88} r={14} className="fill-accent" stroke="none" />
    <path d="m80 88 4 4 8-8" stroke="var(--on-accent)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Jam dan garis waktu: sejarah, mengelola waktu, hari tes. */
const Waktu = (p: Props) => (
  <svg {...svg} {...p} aria-hidden>
    <circle cx={60} cy={56} r={38} className="fill-accent/12" />
    <circle cx={60} cy={56} r={38} {...garis} />
    <path d="M60 32v24l16 10" {...garis} />
    <circle cx={60} cy={56} r={4} className="fill-accent" stroke="none" />
    <path d="M18 104h84" {...garis} opacity={0.5} />
    <circle cx={32} cy={104} r={4} className="fill-accent" stroke="none" />
    <circle cx={60} cy={104} r={4} className="fill-accent" stroke="none" />
    <circle cx={88} cy={104} r={4} className="fill-accent" stroke="none" />
  </svg>
);

const GAMBAR = { Perisai, Bendera, Timbangan, Gedung, Peta, Angka, Bentuk, Kata, Cabang, Orang, Pikir, Layar, Dokumen, Waktu };
type Nama = keyof typeof GAMBAR;

/** Kata kunci pada slug, diperiksa berurutan. Yang lebih khusus diletakkan lebih dahulu. */
const ATURAN: [RegExp, Nama][] = [
  [/simbol-negara|lagu-kebangsaan|nasionalisme|bela-negara|tokoh-dan-peristiwa/, "Bendera"],
  [/pilar-negara|ideologi|kewarganegaraan/, "Perisai"],
  [/peradilan|hukum|hierarki|korupsi|integritas|netralitas|ujaran|radikal|kebangsaan/, "Timbangan"],
  [/lembaga-negara|otonomi|pemerintahan-desa|demokrasi|pemilu|administrasi|manajemen-asn|kedudukan|reformasi-birokrasi/, "Gedung"],
  [/nusantara|luar-negeri|pertahanan|ancaman|ekonomi|keuangan|kebijakan-publik/, "Peta"],
  [/numerik|aljabar|persen|barisan|berpangkat|fpb|geometri|kecepatan|himpunan|tabel|rata-rata|kuantitatif|satuan|hitung/, "Angka"],
  [/figural|ketelitian|ruang/, "Bentuk"],
  [/verbal|bacaan|padanan|analogi|bahasa|kalimat|tanda-baca|komunikasi|wawancara|sandi/, "Kata"],
  [/logika|silogisme|penalaran|jadwal|penugasan|kesetaraan|keputusan|deret/, "Cabang"],
  [/ham-warga|pelayanan|sosial|toleransi|empati|jejaring|kepemimpinan|rentan|keluhan|kelompok|karakter|profesionalisme|inisiatif|tekanan/, "Orang"],
  [/psikotes|kepribadian|kraepelin|army|menggambar|hari-tes/, "Pikir"],
  [/teknologi|spbe|informatika|siber|data|digital|hoaks|kecerdasan/, "Layar"],
  [/alur-seleksi|pengantar-skb|studi-kasus|praktik|kesamaptaan|kearsipan/, "Dokumen"],
  [/sejarah|ketatanegaraan|waktu|prioritas/, "Waktu"],
];

const BAWAAN: Record<string, Nama> = { TWK: "Perisai", TIU: "Angka", TKP: "Orang", PSI: "Pikir", SKB: "Dokumen" };

/** Ilustrasi untuk satu sub-materi, dipilih dari slug-nya lalu dari modulnya. */
export function MateriArt({ slug, modul, className }: { slug: string; modul: string; className?: string }) {
  const nama = ATURAN.find(([pola]) => pola.test(slug))?.[1] ?? BAWAAN[modul] ?? "Dokumen";
  const Gambar = GAMBAR[nama];
  return <Gambar className={className} />;
}
