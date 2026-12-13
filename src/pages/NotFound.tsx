import Button from '../components/Button'

// Страница 404 — показывается для любого неизвестного адреса (маршрут *)
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-display text-8xl font-bold text-saffron">404</p>
      <h1 className="mt-6 font-display text-2xl font-bold">Такой страницы нет</h1>
      <p className="mt-3 text-mist dark:text-slate-400">
        Возможно, в адресе опечатка или страница была удалена.
      </p>
      <div className="mt-8">
        <Button to="/" variant="secondary">
          На главную
        </Button>
      </div>
    </section>
  )
}
