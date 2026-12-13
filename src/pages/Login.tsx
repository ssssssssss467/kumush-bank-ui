import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import type { SessionUser } from '../types'
import { getUsers } from '../utils/storage'
import { isEmail } from '../utils/format'
import Input from '../components/Input'
import Button from '../components/Button'

interface LoginProps {
  onLogin: (user: SessionUser) => void
}

interface LoginErrors {
  email?: string
  password?: string
}

// Данные, которые страница регистрации передаёт сюда через navigate(..., { state })
interface LocationState {
  email?: string
}

export default function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LocationState | null

  // Если пришли после регистрации — e-mail уже подставлен
  const [email, setEmail] = useState(state?.email ?? '')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})
  const [loginError, setLoginError] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoginError('')

    // 1. Проверяем, что поля заполнены правильно
    const newErrors: LoginErrors = {}
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) newErrors.email = 'Введите e-mail'
    else if (!isEmail(cleanEmail)) newErrors.email = 'E-mail должен быть в формате name@mail.kg'
    if (!password) newErrors.password = 'Введите пароль'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // 2. Ищем пользователя в localStorage по e-mail и паролю
    const found = getUsers().find((u) => u.email === cleanEmail && u.password === password)

    if (!found) {
      setLoginError('Неверный e-mail или пароль')
      return
    }

    // 3. Успех: запоминаем пользователя и переходим в кабинет
    onLogin({ name: found.name, email: found.email })
    navigate('/dashboard')
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Вход в кабинет</h1>
      <p className="mt-2 text-mist dark:text-slate-400">Введите e-mail и пароль, указанные при регистрации.</p>

      {state?.email && !loginError && (
        <p role="status" className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400">
          Аккаунт создан. Теперь войдите с вашим паролем.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <Input
          id="email"
          label="E-mail"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="name@mail.kg"
          autoComplete="email"
          error={errors.email}
        />
        <Input
          id="password"
          label="Пароль"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          error={errors.password}
        />

        {loginError && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-500/10 dark:text-red-400">
            {loginError}
          </p>
        )}

        <Button type="submit" fullWidth>
          Войти
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-mist dark:text-slate-400">
        Нет аккаунта?{' '}
        <Link to="/register" className="font-semibold text-ink underline-offset-4 hover:underline dark:text-white">
          Зарегистрироваться
        </Link>
      </p>
    </section>
  )
}
