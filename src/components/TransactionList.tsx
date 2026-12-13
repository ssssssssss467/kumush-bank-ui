import { useState } from 'react'
import type { Account, Transaction, TransactionType } from '../types'
import TransactionItem from './TransactionItem'

interface TransactionListProps {
  transactions: Transaction[]
  accounts: Account[]
}

type Filter = 'all' | TransactionType

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'income', label: 'Поступления' },
  { value: 'expense', label: 'Списания' },
]

// История операций с фильтром
export default function TransactionList({ transactions, accounts }: TransactionListProps) {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = transactions.filter((t) => filter === 'all' || t.type === filter)

  // Название счёта по его id
  function getAccountTitle(id: number): string {
    const account = accounts.find((a) => a.id === id)
    return account ? account.title : 'Счёт'
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-6 dark:border-night-line dark:bg-night-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold">История операций</h2>
        <div className="flex gap-1 rounded-full bg-paper p-1 dark:bg-night">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                filter === f.value
                  ? 'bg-white shadow-sm dark:bg-night-2'
                  : 'text-mist hover:text-ink dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-4 divide-y divide-line dark:divide-night-line">
          {visible.map((t) => (
            <TransactionItem key={t.id} transaction={t} accountTitle={getAccountTitle(t.accountId)} />
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-mist dark:text-slate-400">
          Операций такого типа пока нет. Сделайте перевод, и он появится здесь.
        </p>
      )}
    </section>
  )
}
