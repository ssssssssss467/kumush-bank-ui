import { useState } from 'react'
import type { FormEvent } from 'react'
import { Send } from 'lucide-react'
import type { Account } from '../types'
import { formatMoney } from '../utils/format'
import Button from './Button'
import Input from './Input'

interface TransferFormProps {
  accounts: Account[]
  onTransfer: (fromId: number, phone: string, amount: number) => void
}

// Форма перевода по номеру телефона
export default function TransferForm({ accounts, onTransfer }: TransferFormProps) {
  const [fromId, setFromId] = useState<number>(accounts[0]?.id ?? 0)
  const [phone, setPhone] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault() // не перезагружать страницу
    setError('')
    setSuccess('')

    const account = accounts.find((a) => a.id === fromId)
    const digits = phone.replace(/\D/g, '') // оставляем только цифры
    const sum = Number(amount)

    // Проверки по порядку: первая найденная ошибка показывается пользователю
    if (!account) {
      setError('Выберите счёт списания')
      return
    }
    if (digits.length !== 9) {
      setError('Введите номер получателя: 9 цифр после +996, например 555 123 456')
      return
    }
    if (!amount || Number.isNaN(sum) || sum <= 0) {
      setError('Введите сумму больше нуля')
      return
    }
    if (sum > account.balance) {
      setError(`Недостаточно средств: на счёте ${formatMoney(account.balance)}`)
      return
    }

    // Красивый номер: +996 555 123 456
    const formatted = `+996 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
    onTransfer(fromId, formatted, sum)

    setSuccess(`Перевод ${formatMoney(sum)} на номер ${formatted} отправлен`)
    setPhone('')
    setAmount('')
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-6 dark:border-night-line dark:bg-night-2">
      <h2 className="font-display text-lg font-bold">Перевод по номеру телефона</h2>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label htmlFor="from" className="mb-1.5 block text-sm font-medium">
            Откуда
          </label>
          <select
            id="from"
            value={fromId}
            onChange={(e) => setFromId(Number(e.target.value))}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/10 dark:border-night-line dark:bg-night dark:focus:border-saffron"
          >
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title} •• {a.number}, {formatMoney(a.balance)}
              </option>
            ))}
          </select>
        </div>

        <Input
          id="phone"
          label="Телефон получателя (+996)"
          type="tel"
          value={phone}
          onChange={setPhone}
          placeholder="555 123 456"
          autoComplete="off"
        />

        <Input
          id="amount"
          label="Сумма, сом"
          type="number"
          value={amount}
          onChange={setAmount}
          placeholder="1000"
        />

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400">
            {success}
          </p>
        )}

        <Button type="submit" fullWidth>
          <Send className="h-4 w-4" />
          Перевести
        </Button>
      </form>
    </section>
  )
}
