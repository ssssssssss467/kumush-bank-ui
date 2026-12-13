import { Link } from 'react-router-dom'

interface LogoProps {
  onClick?: () => void
}

// Логотип: серебряная монета с буквой К и название банка. Ведёт на главную.
export default function Logo({ onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5 rounded-lg">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-ink ring-2 ring-slate-300 dark:ring-night-line">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-linear-to-br from-slate-100 to-slate-400 font-display text-xs font-bold text-ink">
          К
        </span>
      </span>
      <span className="font-display text-lg font-bold tracking-tight">Кумуш</span>
    </Link>
  )
}
