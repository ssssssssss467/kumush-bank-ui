import { CircleCheck } from 'lucide-react'
import type { SessionUser } from '../types'
import Button from './Button'
import '../styles/hero.scss'

interface HeroProps {
  user: SessionUser | null
}

// Главный баннер на главной странице.
// Вёрстка — Tailwind, рисунок карт — SCSS (файл styles/hero.scss).
export default function Hero({ user }: HeroProps) {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Карта, вклады и переводы в одном кабинете
          </h1>
          <p className="mt-5 max-w-md text-base text-slate-300 sm:text-lg">
            Откройте счёт онлайн за минуту, переводите деньги по номеру телефона и следите за каждым
            сомом.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {user ? (
              <Button to="/dashboard">Перейти в кабинет</Button>
            ) : (
              <Button to="/register">Открыть счёт</Button>
            )}
            <Button to="/#products" variant="light">
              Смотреть продукты
            </Button>
          </div>

          <ul className="mt-10 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <CircleCheck className="h-4 w-4 text-saffron" />
              Обслуживание карты 0 сом
            </li>
            <li className="flex items-center gap-2">
              <CircleCheck className="h-4 w-4 text-saffron" />
              Переводы без комиссии
            </li>
          </ul>
        </div>

        {/* Рисунок двух карт (стили в hero.scss) */}
        <div className="hero__stage" aria-hidden="true">
          <div className="hero__card hero__card--back">
            <div className="hero__top">
              <span className="font-display text-sm font-bold">Кумуш Gold</span>
            </div>
            <div className="hero__bottom">
              <span className="hero__number">•••• 7310</span>
            </div>
          </div>

          <div className="hero__card hero__card--front">
            <div className="hero__top">
              <span className="font-display text-base font-bold">Кумуш</span>
              <span className="text-xs font-semibold">Classic</span>
            </div>
            <div className="hero__chip" />
            <div>
              <p className="hero__number">5321 •••• •••• 4821</p>
              <div className="hero__bottom mt-2">
                <span className="hero__holder">{user ? user.name : 'Ваше имя'}</span>
                <span className="hero__holder">12/29</span>
              </div>
            </div>
          </div>

          <div className="hero__toast flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-700">
              <CircleCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs text-mist">Перевод получен</span>
              <span className="block font-display text-sm font-bold">+2 500 сом</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
