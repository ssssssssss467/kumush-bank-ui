import { useState } from 'react'
import { SearchX } from 'lucide-react'
import type { CategoryFilter, SessionUser } from '../types'
import { products } from '../data/products'
import Hero from '../components/Hero'
import Card from '../components/Card'
import SearchBar from '../components/SearchBar'
import CategoryTabs from '../components/CategoryTabs'
import Button from '../components/Button'

interface HomeProps {
  user: SessionUser | null
}

// Шаги открытия счёта — это последовательность, поэтому они пронумерованы
const steps = [
  { title: 'Зарегистрируйтесь', text: 'Укажите имя, e-mail и придумайте пароль. Это займёт меньше минуты.' },
  { title: 'Войдите в кабинет', text: 'Банк сразу откроет вам карту Кумуш Classic и вклад «Копилка».' },
  { title: 'Переводите и копите', text: 'Отправляйте деньги по номеру телефона и оформляйте новые продукты.' },
]

export default function Home({ user }: HomeProps) {
  // Состояние поиска и фильтра
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')

  // Фильтруем массив продуктов по категории и тексту поиска
  const search = query.trim().toLowerCase()
  const filtered = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const text = `${product.title} ${product.short}`.toLowerCase()
    return matchesCategory && text.includes(search)
  })

  function resetFilters() {
    setQuery('')
    setCategory('all')
  }

  return (
    <>
      <Hero user={user} />

      {/* Продукты: поиск, фильтр и карточки */}
      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Продукты банка</h2>
            <p className="mt-2 text-mist dark:text-slate-400">
              Карты, вклады, кредиты и услуги. Найдено: {filtered.length}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <CategoryTabs active={category} onChange={setCategory} />
          <SearchBar value={query} onChange={setQuery} />
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-14 text-center dark:border-night-line">
            <SearchX className="h-8 w-8 text-mist" />
            <p className="mt-4 font-semibold">По запросу «{query}» ничего не нашлось</p>
            <p className="mt-1 text-sm text-mist dark:text-slate-400">
              Проверьте написание или покажите все продукты.
            </p>
            <div className="mt-5">
              <Button variant="secondary" onClick={resetFilters}>
                Показать все продукты
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Как открыть счёт */}
      <section id="steps" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Как открыть счёт</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-5 dark:border-slate-300">
              <span className="font-display text-4xl font-bold text-saffron">{index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-mist dark:text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
        {!user && (
          <div className="mt-10">
            <Button to="/register" variant="secondary">
              Открыть счёт
            </Button>
          </div>
        )}
      </section>
    </>
  )
}
