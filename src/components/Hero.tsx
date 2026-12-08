export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-24 text-center text-white sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(232,194,122,0.25), transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-light)]">Modern Indian &bull; Open Fire</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">A table worth lingering at.</h1>
        <p className="mt-5 text-white/70">Seasonal ingredients, open-flame cooking, and a menu that changes with the harvest.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#reserve" className="rounded-full bg-[var(--color-accent-light)] px-7 py-3 text-sm font-semibold text-[var(--color-ink)]">
            Reserve a Table
          </a>
          <a href="#menu" className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10">
            View Menu
          </a>
        </div>
      </div>
    </section>
  )
}
