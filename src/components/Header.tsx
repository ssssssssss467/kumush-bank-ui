import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogOut, Menu, UserRound, X } from 'lucide-react'
import type { SessionUser } from '../types'
import Logo from './Logo'
import Button from './Button'
import ThemeToggle from './ThemeToggle'

interface HeaderProps {
  user: SessionUser | null
  onLogout: () => void
}

// Пункты меню
const links = [
  { to: '/#products', label: 'Продукты' },
  { to: '/#steps', label: 'Как открыть счёт' },
]

export default function Header({ user, onLogout }: HeaderProps) {
  // Открыто ли мобильное меню
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleLogout() {
    closeMenu()
    onLogout()
  }

  const linkClass =
    'rounded-lg px-1 py-1 text-sm font-medium text-mist transition-colors hover:text-ink dark:text-slate-400 dark:hover:text-white'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur dark:border-night-line dark:bg-night/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo onClick={closeMenu} />

        {/* Меню для планшета и компьютера */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </Link>
          ))}
          {user && (
            <Link to="/dashboard" className={linkClass}>
              Личный кабинет
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Условный рендер: гостю — «Войти», вошедшему — имя и «Выйти» */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 rounded-lg text-sm font-semibold hover:text-saffron-dark"
                >
                  <UserRound className="h-4 w-4" />
                  {user.name}
                </Link>
                <Button variant="ghost" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
                  Выйти
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" to="/login">
                  Войти
                </Button>
                <Button to="/register">Открыть счёт</Button>
              </>
            )}
          </div>

          {/* Кнопка-«бургер», видна только на телефоне */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/40 md:hidden dark:border-night-line"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <div className="border-t border-line px-4 pb-6 pt-4 md:hidden dark:border-night-line">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 text-base font-medium hover:bg-white dark:hover:bg-night-2"
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                to="/dashboard"
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 text-base font-medium hover:bg-white dark:hover:bg-night-2"
              >
                Личный кабинет
              </Link>
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-3">
            {user ? (
              <>
                <p className="px-2 text-sm text-mist dark:text-slate-400">
                  Вы вошли как <span className="font-semibold text-ink dark:text-white">{user.name}</span>
                </p>
                <Button variant="ghost" onClick={handleLogout} fullWidth>
                  <LogOut className="h-4 w-4" />
                  Выйти
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" to="/login" onClick={closeMenu} fullWidth>
                  Войти
                </Button>
                <Button to="/register" onClick={closeMenu} fullWidth>
                  Открыть счёт
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
