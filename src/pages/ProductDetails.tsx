import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import type { Account, SessionUser } from '../types'
import { categoryLabels, products } from '../data/products'
import { createStartData, getUserData, saveUserData } from '../utils/storage'
import Button from '../components/Button'
import Card from '../components/Card'
import NotFound from './NotFound'

interface ProductDetailsProps {
  user: SessionUser | null
}

// Страница одного продукта: /item/:id
export default function ProductDetails({ user }: ProductDetailsProps) {
  const { id } = useParams<{ id: string }>() // id берётся из адреса
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  const product = products.find((p) => p.id === Number(id))

  // Если продукта с таким id нет — показываем 404
  if (!product) {
    return <NotFound />
  }

  // Карты и вклады можно оформить сразу — они появятся в кабинете
  const canOpen = product.category === 'card' || product.category === 'deposit'

  // Похожие продукты той же категории
  const similar = products.filter((p) => p.category === product.category && p.id !== product.id)

  function handleOpen() {
    if (!user || !product) return

    const data = getUserData(user.email) ?? createStartData()

    if (data.accounts.some((a) => a.title === product.title)) {
      setMessage('Этот продукт уже есть в вашем кабинете')
      return
    }

    const account: Account = {
      id: Date.now(),
      title: product.title,
      number: String(Math.floor(1000 + Math.random() * 9000)), // случайные 4 цифры
      balance: 0,
      color: product.category === 'card' ? 'saffron' : 'silver',
    }

    saveUserData(user.email, { ...data, accounts: [...data.accounts, account] })
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/#products"
        className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-mist hover:text-ink dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Все продукты
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-sm text-mist dark:text-slate-400">{categoryLabels[product.category]}</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{product.title}</h1>
          <p className="mt-5 max-w-prose text-lg text-mist dark:text-slate-300">{product.description}</p>

          <ul className="mt-8 space-y-3">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-saffron text-ink">
                  <Check className="h-4 w-4" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl bg-ink p-8 text-white">
          <p className="font-display text-5xl font-bold">{product.figure}</p>
          <p className="mt-2 text-slate-300">{product.figureLabel}</p>

          <div className="mt-8">
            {!canOpen && (
              <p className="text-sm text-slate-300">
                Оформить этот продукт можно в отделении банка с паспортом.
              </p>
            )}
            {canOpen && user && (
              <Button onClick={handleOpen} fullWidth>
                Оформить
              </Button>
            )}
            {canOpen && !user && (
              <Button to="/login" fullWidth>
                Войти, чтобы оформить
              </Button>
            )}
            {message && <p className="mt-4 text-sm text-saffron">{message}</p>}
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">Ещё {categoryLabels[product.category].toLowerCase()}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <Card key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
