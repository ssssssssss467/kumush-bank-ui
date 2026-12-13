import { useEffect, useState } from 'react'
import { LogOut } from 'lucide-react'
import type { SessionUser, Transaction, UserData } from '../types'
import { createStartData, getUserData, saveUserData } from '../utils/storage'
import { formatMoney } from '../utils/format'
import BankCard from '../components/BankCard'
import TransferForm from '../components/TransferForm'
import TransactionList from '../components/TransactionList'
import Button from '../components/Button'

interface DashboardProps {
  user: SessionUser
  onLogout: () => void
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  // Данные кабинета: счета и операции. Пока не загружены — null.
  const [data, setData] = useState<UserData | null>(null)

  // useEffect с [user.email]: срабатывает после первого рендера (и если сменился пользователь).
  // Читаем данные из localStorage, а новому пользователю создаём стартовые.
  useEffect(() => {
    let saved = getUserData(user.email)
    if (!saved) {
      saved = createStartData()
      saveUserData(user.email, saved)
    }
    setData(saved)
  }, [user.email])

  if (!data) {
    return <p className="mx-auto max-w-6xl px-4 py-16 text-mist">Загружаем кабинет…</p>
  }

  // Общий баланс — сумма балансов всех счетов
  const total = data.accounts.reduce((sum, account) => sum + account.balance, 0)

  // Перевод: уменьшаем баланс счёта и добавляем операцию в начало истории
  function handleTransfer(fromId: number, phone: string, amount: number) {
    if (!data) return

    const accounts = data.accounts.map((account) =>
      account.id === fromId ? { ...account, balance: account.balance - amount } : account
    )

    const transaction: Transaction = {
      id: Date.now(),
      title: `Перевод на ${phone}`,
      amount,
      type: 'expense',
      date: new Date().toISOString(),
      accountId: fromId,
    }

    const newData: UserData = { accounts, transactions: [transaction, ...data.transactions] }
    setData(newData)
    saveUserData(user.email, newData)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Приветствие и кнопка выхода */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">Здравствуйте, {user.name}!</h1>
          <p className="mt-1 text-mist dark:text-slate-400">{user.email}</p>
        </div>
        <div>
          <Button variant="ghost" onClick={onLogout}>
            <LogOut className="h-4 w-4" />
            Выйти
          </Button>
        </div>
      </div>

      {/* Общий баланс */}
      <div className="mt-8">
        <p className="text-sm text-mist dark:text-slate-400">Всего на счетах</p>
        <p className="font-display text-4xl font-bold tabular-nums sm:text-5xl">{formatMoney(total)}</p>
      </div>

      {/* Карты и счета */}
      <section className="mt-8">
        <h2 className="sr-only">Мои карты и счета</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.accounts.map((account) => (
            <BankCard key={account.id} account={account} />
          ))}
        </div>
      </section>

      {/* Перевод и история */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <TransferForm accounts={data.accounts} onTransfer={handleTransfer} />
        <TransactionList transactions={data.transactions} accounts={data.accounts} />
      </div>
    </div>
  )
}
