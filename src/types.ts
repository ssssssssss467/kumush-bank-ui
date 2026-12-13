// Все типы данных приложения в одном месте

// Категория банковского продукта
export type Category = 'card' | 'deposit' | 'credit' | 'service'

// Значение фильтра на главной: конкретная категория или «все»
export type CategoryFilter = Category | 'all'

// Продукт банка: выводится карточкой на главной и на странице /item/:id
export interface Product {
  id: number
  title: string
  category: Category
  short: string // короткое описание для карточки
  description: string // полное описание для страницы деталей
  figure: string // главная цифра: «14%», «0 сом»
  figureLabel: string // подпись к цифре: «годовых», «обслуживание»
  features: string[] // список преимуществ
}

// Пользователь, который сейчас вошёл (хранится в localStorage под ключом currentUser).
// Пароль сюда не попадает.
export interface SessionUser {
  name: string
  email: string
}

// Зарегистрированный пользователь (массив users в localStorage)
export interface User extends SessionUser {
  password: string
}

// Цвет пластиковой карты в личном кабинете
export type CardColor = 'navy' | 'silver' | 'saffron'

// Счёт или карта пользователя
export interface Account {
  id: number
  title: string
  number: string // последние 4 цифры
  balance: number
  color: CardColor
}

// Тип операции: поступление или списание
export type TransactionType = 'income' | 'expense'

// Операция в истории
export interface Transaction {
  id: number
  title: string
  amount: number
  type: TransactionType
  date: string // дата в формате ISO
  accountId: number
}

// Все данные личного кабинета одного пользователя
export interface UserData {
  accounts: Account[]
  transactions: Transaction[]
}
