import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import type { SessionUser } from './types'
import { getCurrentUser, removeCurrentUser, saveCurrentUser } from './utils/storage'
import Header from './components/Header'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProductDetails from './pages/ProductDetails'
import NotFound from './pages/NotFound'

export default function App() {
  // Текущий пользователь. Начальное значение читаем из localStorage,
  // чтобы после обновления страницы пользователь оставался в аккаунте.
  const [user, setUser] = useState<SessionUser | null>(() => getCurrentUser())

  const navigate = useNavigate()
  const { pathname, hash } = useLocation()

  // При переходе на другую страницу прокручиваем вверх,
  // а для ссылок вида /#products — к нужному блоку
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  function handleLogin(newUser: SessionUser) {
    saveCurrentUser(newUser)
    setUser(newUser)
  }

  function handleLogout() {
    removeCurrentUser() // localStorage.removeItem('currentUser')
    setUser(null)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink dark:bg-night dark:text-slate-100">
      <Header user={user} onLogout={handleLogout} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          {/* Вошедшему пользователю страницы входа и регистрации не нужны */}
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute user={user}>
                {user && <Dashboard user={user} onLogout={handleLogout} />}
              </PrivateRoute>
            }
          />
          <Route path="/item/:id" element={<ProductDetails user={user} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
