// Форматирование денег и дат, проверка e-mail

// 48500 → «48 500 сом»
export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' сом'
}

// ISO-строка → «13 декабря»
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
}

// Проверка e-mail: есть текст до @, после @ и точка в домене
export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
