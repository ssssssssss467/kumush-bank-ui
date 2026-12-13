import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import type { Transaction } from '../types'
import { formatDate, formatMoney } from '../utils/format'

interface TransactionItemProps {
  transaction: Transaction
  accountTitle: string
}

// Одна строка в истории операций
export default function TransactionItem({ transaction, accountTitle }: TransactionItemProps) {
  const isIncome = transaction.type === 'income'

  return (
    <li className="flex items-center gap-4 py-3">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
          isIncome
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
            : 'bg-paper text-ink dark:bg-night dark:text-slate-300'
        }`}
      >
        {isIncome ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{transaction.title}</p>
        <p className="truncate text-sm text-mist dark:text-slate-400">
          {formatDate(transaction.date)}, {accountTitle}
        </p>
      </div>

      <p
        className={`shrink-0 font-semibold tabular-nums ${
          isIncome ? 'text-emerald-700 dark:text-emerald-400' : ''
        }`}
      >
        {isIncome ? '+' : '−'}
        {formatMoney(transaction.amount)}
      </p>
    </li>
  )
}
