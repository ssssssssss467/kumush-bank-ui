interface InputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  placeholder?: string
  error?: string // текст ошибки под полем
  autoComplete?: string
}

// Поле формы с подписью и текстом ошибки
export default function Input({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  autoComplete,
}: InputProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-base transition-colors placeholder:text-mist/70 focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/10 dark:bg-night dark:focus:border-saffron dark:focus:ring-saffron/20 ${
          error ? 'border-red-500' : 'border-line dark:border-night-line'
        }`}
      />
      {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
