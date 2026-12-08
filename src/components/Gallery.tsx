const tiles = [10, 30, 95, 350, 42, 20, 5, 28]

export function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-3xl font-bold">Gallery</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((hue, i) => (
          <div
            key={i}
            className="aspect-square rounded-xl"
            style={{ background: `radial-gradient(circle at 30% 30%, hsl(${hue} 70% 90%), hsl(${hue} 55% 72%))` }}
            role="img"
            aria-label="Illustrative restaurant ambience artwork"
          />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-[var(--color-muted)]">
        Illustrative artwork standing in for restaurant photography in this concept demo.
      </p>
    </section>
  )
}
