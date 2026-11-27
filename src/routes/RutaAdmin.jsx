import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function RutaAdmin() {
  const { usuario } = useAuth()

  if (usuario.role !== 'admin') return <Navigate to="/" replace />

  return <Outlet />
}

export default RutaAdmin
