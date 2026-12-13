import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import type { SessionUser } from '../types'

interface PrivateRouteProps {
  user: SessionUser | null
  children: ReactNode
}

// Защищённый маршрут: если пользователь не вошёл — отправляем на /login
export default function PrivateRoute({ user, children }: PrivateRouteProps) {
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}
