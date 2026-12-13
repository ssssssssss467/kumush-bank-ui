// Работа с localStorage. Это учебная имитация сервера:
// в настоящем проекте пароли так не хранят.
import type { SessionUser, User, UserData } from '../types'

// Прочитать значение по ключу и превратить JSON-строку обратно в объект.
// <T> — дженерик: функция возвращает тот тип, который мы ей укажем.
function readJSON<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

// ---------- Пользователи ----------

export function getUsers(): User[] {
  return readJSON<User[]>('users', [])
}

export function saveUsers(users: User[]): void {
  localStorage.setItem('users', JSON.stringify(users))
}

// ---------- Текущий пользователь (сессия) ----------

export function getCurrentUser(): SessionUser | null {
  return readJSON<SessionUser | null>('currentUser', null)
}

export function saveCurrentUser(user: SessionUser): void {
  localStorage.setItem('currentUser', JSON.stringify(user))
}

export function removeCurrentUser(): void {
  localStorage.removeItem('currentUser')
}

// ---------- Данные личного кабинета ----------

// У каждого пользователя свой ключ, например data_ivan@mail.kg
function dataKey(email: string): string {
  return `data_${email}`
}

export function getUserData(email: string): UserData | null {
  return readJSON<UserData | null>(dataKey(email), null)
}

export function saveUserData(email: string, data: UserData): void {
  localStorage.setItem(dataKey(email), JSON.stringify(data))
}

// Дата n дней назад в формате ISO
function daysAgo(n: number): string {
  const date = new Date()
  date.setDate(date.getDate() - n)
  return date.toISOString()
}

// Стартовые данные для нового пользователя: две карты и несколько операций
export function createStartData(): UserData {
  return {
    accounts: [
      { id: 1, title: 'Кумуш Classic', number: '4821', balance: 48500, color: 'navy' },
      { id: 2, title: 'Вклад «Копилка»', number: '1937', balance: 150000, color: 'silver' },
    ],
    transactions: [
      { id: 5, title: 'Мобильная связь', amount: 300, type: 'expense', date: daysAgo(0), accountId: 1 },
      { id: 4, title: 'Такси', amount: 280, type: 'expense', date: daysAgo(1), accountId: 1 },
      { id: 3, title: 'Проценты по вкладу', amount: 1370, type: 'income', date: daysAgo(2), accountId: 2 },
      { id: 2, title: 'Супермаркет', amount: 2350, type: 'expense', date: daysAgo(3), accountId: 1 },
      { id: 1, title: 'Зарплата', amount: 65000, type: 'income', date: daysAgo(5), accountId: 1 },
    ],
  }
}
