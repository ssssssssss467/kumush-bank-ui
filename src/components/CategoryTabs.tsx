import type { CategoryFilter } from '../types'
import { categoryFilters } from '../data/products'

interface CategoryTabsProps {
  active: CategoryFilter
  onChange: (value: CategoryFilter) => void
}

// Кнопки-фильтры по категориям: Все, Карты, Вклады, Кредиты, Услуги
export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по категориям">
      {categoryFilters.map((item) => {
        const isActive = item.value === active
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            aria-pressed={isActive}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/40 ${
              isActive
                ? 'bg-ink text-white dark:bg-white dark:text-ink'
                : 'border border-line bg-white hover:border-ink dark:border-night-line dark:bg-night-2 dark:hover:border-slate-400'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
