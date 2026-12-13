# Кумуш Банк — онлайн-банк на React + TypeScript

Экзаменационный проект по дисциплине «Веб-разработка (React + TypeScript)».

| | |
|---|---|
| **ФИО** | Арлекова Акмаржан |
| **Группа** | ПВКС-24-9 |
| **Тема** | Онлайн-банк (личный кабинет, карты, переводы) |
| **Сайт на Vercel** | https://ВСТАВЬТЕ-ССЫЛКУ.vercel.app |

## Страницы

| Маршрут | Страница | Что есть |
|---|---|---|
| `/` | Главная | Шапка с меню, баннер, 12 карточек продуктов из массива, поиск и фильтр по категориям, подвал |
| `/login` | Вход | E-mail и пароль, проверка полей, ошибка при неверном пароле, ссылка на регистрацию |
| `/register` | Регистрация | Имя, e-mail, пароль, повтор пароля; проверка длины (≥ 6) и совпадения паролей, занятого e-mail |
| `/dashboard` | Личный кабинет (только после входа) | Приветствие по имени, общий баланс, карты, перевод по номеру телефона, история операций с фильтром, кнопка «Выйти» |
| `/item/:id` | Страница продукта (бонус) | Описание, преимущества, кнопка «Оформить» добавляет карту или вклад в кабинет |
| `*` | 404 | «Такой страницы нет» и ссылка на главную |

## Технологии

- React 19 + TypeScript, сборка Vite
- Tailwind CSS 4 (плагин `@tailwindcss/vite`)
- SCSS для баннера с картами (`src/styles/hero.scss`): переменные, вложенность, миксины
- React Router: маршруты, `Link`, `useNavigate`, `useParams`, защищённый маршрут
- Иконки lucide-react
- Аккаунты и данные кабинета хранятся в `localStorage` (учебная имитация, сервера нет)

Бонусы: SCSS, перевод между счетами, страница деталей `/item/:id`, тёмная тема.

## Запуск

```bash
npm install
npm run dev
```

Открыть адрес из терминала (обычно http://localhost:5173).

Проверка сборки:

```bash
npm run build
```

## Структура

```
src/
├── components/   # Header, Footer, Logo, Button, Input, Card, Hero, SearchBar,
│                 # CategoryTabs, ThemeToggle, BankCard, TransferForm,
│                 # TransactionList, TransactionItem, PrivateRoute
├── pages/        # Home, Login, Register, Dashboard, ProductDetails, NotFound
├── data/         # products.ts — массив продуктов для карточек
├── utils/        # storage.ts — работа с localStorage, format.ts — формат денег и дат
├── styles/       # hero.scss
├── types.ts      # Product, User, SessionUser, Account, Transaction …
├── App.tsx       # маршруты
├── main.tsx
└── index.css     # @import "tailwindcss" и цвета темы
```
