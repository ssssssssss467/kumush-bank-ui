import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { User } from '../types'
import { getUsers, saveUsers } from '../utils/storage'
import { isEmail } from '../utils/format'
import Input from '../components/Input'
import Button from '../components/Button'

// Ошибки для каждого поля (знак ? — поле может отсутствовать)
interface RegisterErrors {
  name?: string
  email?: string
  password?: string
  confirm?: string
}

export default function Register() {
  const navigate = useNavigate()

  // Каждое поле формы — отдельный useState
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<RegisterErrors>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const users: User[] = getUsers()
    const newErrors: RegisterErrors = {}

    // Проверки
    if (!cleanName) newErrors.name = 'Введите имя'

    if (!cleanEmail) newErrors.email = 'Введите e-mail'
    else if (!isEmail(cleanEmail)) newErrors.email = 'E-mail должен быть в формате name@mail.kg'
    else if (users.some((u) => u.email === cleanEmail)) newErrors.email = 'Этот e-mail уже зарегистрирован'

    if (!password) newErrors.password = 'Придумайте пароль'
    else if (password.length < 6) newErrors.password = 'Пароль должен быть не короче 6 символов'

    if (!confirm) newErrors.confirm = 'Повторите пароль'
    else if (confirm !== password) newErrors.confirm = 'Пароли не совпадают'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // Всё верно: добавляем пользователя в массив users в localStorage
    users.push({ name: cleanName, email: cleanEmail, password })
    saveUsers(users)

    // Переходим на страницу входа и передаём e-mail, чтобы подставить его в форму
    navigate('/login', { state: { email: cleanEmail } })
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Открыть счёт</h1>
      <p className="mt-2 text-mist dark:text-slate-400">
        После регистрации в кабинете появятся карта и вклад с демо-балансом.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <Input id="name" label="Имя" value={name} onChange={setName} placeholder="Айгерим" autoComplete="given-name" error={errors.name} />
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
          placeholder="Не короче 6 символов"
          autoComplete="new-password"
          error={errors.password}
        />
        <Input
          id="confirm"
          label="Повтор пароля"
          type="password"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
          error={errors.confirm}
        />

        <Button type="submit" fullWidth>
          Зарегистрироваться
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-mist dark:text-slate-400">
        Уже есть аккаунт?{' '}
        <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline dark:text-white">
          Войти
        </Link>
      </p>
    </section>
  )
}
