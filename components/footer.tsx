export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1320px] px-5 pt-8 pb-24 text-[14px] leading-[1.6] text-muted md:px-10">
      <div className="flex flex-col gap-2 border-t border-line pt-6 md:flex-row md:justify-between">
        <p>
          Dibuat oleh{" "}
          <a href="https://www.linkedin.com/in/tegarmaulana/" target="_blank" rel="noopener noreferrer" className="font-medium text-fg underline underline-offset-4 transition-colors hover:text-accent-ink">
            Tegar Maulana
          </a>
          , 2026
        </p>
        <p>Tidak berafiliasi dengan BKN atau KemenPANRB. Ambang batas mengikuti KepmenPANRB 321/2024.</p>
      </div>
    </footer>
  );
}
