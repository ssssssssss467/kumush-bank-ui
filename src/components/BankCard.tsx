import type { Account, CardColor } from '../types'
import { formatMoney } from '../utils/format'

interface BankCardProps {
  account: Account
}

// Цвет карты зависит от поля color
const colorClasses: Record<CardColor, string> = {
  navy: 'bg-linear-to-br from-ink to-ink-soft text-white ring-1 ring-white/10',
  silver: 'bg-linear-to-br from-slate-100 via-slate-300 to-slate-100 text-ink',
  saffron: 'bg-linear-to-br from-amber-200 to-saffron text-ink',
}

// Пластиковая карта в личном кабинете
export default function BankCard({ account }: BankCardProps) {
  return (
    <div
      className={`flex aspect-[1.586] flex-col justify-between rounded-2xl p-5 shadow-lg ${colorClasses[account.color]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-display text-sm font-bold">{account.title}</span>
        <span className="text-sm tracking-widest opacity-80">•• {account.number}</span>
      </div>
      <div>
        <p className="text-xs opacity-70">Баланс</p>
        <p className="font-display text-2xl font-bold">{formatMoney(account.balance)}</p>
      </div>
    </div>
  )
}
