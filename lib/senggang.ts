/** Menjalankan `fn` setelah halaman selesai dimuat dan perangkat sedang senggang. Mengembalikan pembatalnya. */
export function saatSenggang(fn: () => void, tunda = 0) {
  let t = 0;
  let batal = false;
  const jalan = () => !batal && fn();
  const antre = () => {
    // Safari belum punya requestIdleCallback
    t = window.setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(jalan, { timeout: 3000 }) : jalan()), tunda);
  };
  if (document.readyState === "complete") antre();
  else addEventListener("load", antre, { once: true });
  return () => ((batal = true), clearTimeout(t), removeEventListener("load", antre));
}
