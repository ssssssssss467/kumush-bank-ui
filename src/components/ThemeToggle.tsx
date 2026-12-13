import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

// Переключатель светлой и тёмной темы
export default function ThemeToggle() {
  // Начальное значение берём из localStorage, чтобы тема сохранялась после перезагрузки
  const [dark, setDark] = useState<boolean>(() => localStorage.getItem('theme') === 'dark')

  // Срабатывает при первом рендере и каждый раз, когда меняется dark
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/40 dark:border-night-line dark:hover:border-slate-300"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
