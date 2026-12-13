import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-white dark:border-night-line dark:bg-night-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-mist dark:text-slate-400">
            Учебный проект онлайн-банка на React и TypeScript. Банк вымышленный, деньги в кабинете
            ненастоящие.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Разделы</h2>
          <ul className="mt-3 space-y-2 text-sm text-mist dark:text-slate-400">
            <li>
              <Link to="/#products" className="hover:text-ink dark:hover:text-white">
                Продукты
              </Link>
            </li>
            <li>
              <Link to="/#steps" className="hover:text-ink dark:hover:text-white">
                Как открыть счёт
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-ink dark:hover:text-white">
                Личный кабинет
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Аккаунт</h2>
          <ul className="mt-3 space-y-2 text-sm text-mist dark:text-slate-400">
            <li>
              <Link to="/login" className="hover:text-ink dark:hover:text-white">
                Вход
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-ink dark:hover:text-white">
                Регистрация
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line dark:border-night-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-mist sm:px-6 dark:text-slate-500">
          © 2026 Арлекова Акмаржан, группа ПВКС-24-9
        </p>
      </div>
    </footer>
  )
}
