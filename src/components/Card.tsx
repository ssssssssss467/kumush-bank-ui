import { Link } from 'react-router-dom'
import { CreditCard, Landmark, PiggyBank, Smartphone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Category, Product } from '../types'
import { categoryLabels } from '../data/products'

interface CardProps {
  product: Product
}

// Иконка для каждой категории
const icons: Record<Category, LucideIcon> = {
  card: CreditCard,
  deposit: PiggyBank,
  credit: Landmark,
  service: Smartphone,
}

// Карточка продукта. Один компонент используется для всех 12 продуктов —
// меняются только данные, которые приходят через props.
export default function Card({ product }: CardProps) {
  const Icon = icons[product.category]

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink dark:border-night-line dark:bg-night-2 dark:hover:border-slate-400">
      <span className="inline-flex items-center gap-2 text-sm text-mist dark:text-slate-400">
        <Icon className="h-4 w-4" />
        {categoryLabels[product.category]}
      </span>

      <h3 className="mt-4 font-display text-lg font-bold">{product.title}</h3>
      <p className="mt-2 flex-1 text-sm text-mist dark:text-slate-400">{product.short}</p>

      <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4 dark:border-night-line">
        <div>
          <p className="font-display text-2xl font-bold">{product.figure}</p>
          <p className="text-xs text-mist dark:text-slate-400">{product.figureLabel}</p>
        </div>
        <Link
          to={`/item/${product.id}`}
          className="shrink-0 rounded-full bg-paper px-4 py-2 text-sm font-semibold transition-colors hover:bg-saffron focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/40 dark:bg-night dark:hover:bg-saffron dark:hover:text-ink"
        >
          Подробнее
        </Link>
      </div>
    </article>
  )
}
