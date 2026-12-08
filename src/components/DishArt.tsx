import { Soup, UtensilsCrossed, IceCreamBowl, Coffee } from 'lucide-react'
import type { Dish } from '../data/menu'

const categoryIcon: Record<Dish['category'], typeof Soup> = {
  Starters: Soup,
  Mains: UtensilsCrossed,
  Desserts: IceCreamBowl,
  Drinks: Coffee,
}

/** Stylized generated artwork standing in for food photography. */
export function DishArt({ dish, className = '' }: { dish: Dish; className?: string }) {
  const Icon = categoryIcon[dish.category]
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 30% 30%, hsl(${dish.hue} 75% 92%), hsl(${dish.hue} 60% 78%))` }}
      role="img"
      aria-label={`${dish.name} — illustrative artwork`}
    >
      <Icon className="h-12 w-12" style={{ color: `hsl(${dish.hue} 45% 32%)` }} strokeWidth={1.25} aria-hidden="true" />
    </div>
  )
}
