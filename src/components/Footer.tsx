export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-line pt-8 text-center sm:mt-20">
      <p className="font-serif text-[16px] italic text-muted">made slowly, with care.</p>
      <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-muted/80">
        rogor.fun &nbsp;·&nbsp; © {year}
      </p>
      <a
        href="#/admin"
        className="mt-4 inline-flex min-h-10 items-center px-3 text-[10px] uppercase tracking-[0.22em] text-muted/60 transition hover:text-ink"
      >
        admin
      </a>
    </footer>
  )
}
