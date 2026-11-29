import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Solo deja pasar con sesión iniciada
function RutaPrivada() {
  const { usuario, cargando } = useAuth()
  const ubicacion = useLocation()

  // Sin esta espera, al recargar se redirigiría antes de recuperar la sesión
  if (cargando) return <p className="rotulo m-auto">Cargando...</p>

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />
  }

  return <Outlet />
}

export default RutaPrivada
