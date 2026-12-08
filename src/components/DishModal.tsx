import { X } from 'lucide-react'
import type { Dish } from '../data/menu'
import { DishArt } from './DishArt'

export function DishModal({ dish, onClose }: { dish: Dish; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={dish.name}
      >
        <div className="relative">
          <DishArt dish={dish} className="aspect-[16/9] w-full" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 hover:bg-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{dish.category}</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold">{dish.name}</h2>
            <span className="flex-shrink-0 text-lg font-semibold text-[var(--color-accent)]">₹{dish.price}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{dish.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {dish.ingredients.map((ing) => (
              <span key={ing} className="rounded-full bg-black/5 px-3 py-1 text-xs text-[var(--color-ink)]">
                {ing}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
