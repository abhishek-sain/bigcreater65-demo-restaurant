import { useMemo, useState } from 'react'
import { Star } from 'lucide-react'
import { menu, categories, type Dish } from '../data/menu'
import { DishArt } from './DishArt'

export function MenuSection({ onOpenDish }: { onOpenDish: (d: Dish) => void }) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')

  const filtered = useMemo(() => (category === 'All' ? menu : menu.filter((d) => d.category === category)), [category])

  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">The Menu</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-white' : 'border-black/15 hover:border-black/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dish) => (
          <button
            key={dish.id}
            type="button"
            onClick={() => onOpenDish(dish)}
            className="group overflow-hidden rounded-xl border border-black/10 bg-white text-left transition-transform hover:-translate-y-1"
          >
            <div className="relative">
              <DishArt dish={dish} className="aspect-[4/3] w-full" />
              {dish.popular && (
                <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[10px] font-semibold text-white">
                  <Star className="h-3 w-3" fill="white" aria-hidden="true" /> Popular
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold">{dish.name}</h3>
                <span className="flex-shrink-0 text-sm font-semibold text-[var(--color-accent)]">₹{dish.price}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">{dish.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
