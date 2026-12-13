import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  to?: string // если передан — кнопка становится ссылкой React Router
  type?: 'button' | 'submit'
  onClick?: () => void
  fullWidth?: boolean
  disabled?: boolean
}

// Классы для каждого вида кнопки
const variantClasses: Record<Variant, string> = {
  primary:
    'bg-saffron text-ink hover:bg-saffron-dark focus-visible:ring-saffron/50',
  secondary:
    'bg-ink text-white hover:bg-ink-soft focus-visible:ring-ink/40 dark:bg-white dark:text-ink dark:hover:bg-slate-200',
  ghost:
    'border border-line bg-transparent hover:border-ink focus-visible:ring-ink/30 dark:border-night-line dark:hover:border-slate-300',
  light: 'border border-white/30 bg-transparent text-white hover:border-white focus-visible:ring-white/30',
}

// Одна кнопка на весь проект: меняется только вид (variant) и действие
export default function Button({
  children,
  variant = 'primary',
  to,
  type = 'button',
  onClick,
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
    'focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    fullWidth ? 'w-full' : '',
  ].join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
