import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

// Поле поиска. Само значение хранится в родителе (Home), сюда приходит через props.
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full md:max-w-sm">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Найти продукт, например «вклад»"
        aria-label="Поиск по продуктам"
        className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-11 text-sm transition-colors placeholder:text-mist/80 focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/10 dark:border-night-line dark:bg-night-2 dark:focus:border-saffron dark:focus:ring-saffron/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Очистить поиск"
          className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-mist hover:bg-paper hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron dark:hover:bg-night"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
