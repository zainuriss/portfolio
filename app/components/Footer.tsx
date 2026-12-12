export function Footer() {
  return (
    <footer className="border-t border-on-surface/10 bg-surface/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-[13px] text-on-surface/55 sm:flex-row">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Faiz Zainuri —
          dibuat dengan pixel &amp; kopi.
        </p>
        <a href="#hero" className="font-semibold text-primary hover:underline">
          Balik ke atas ↑
        </a>
      </div>
    </footer>
  );
}