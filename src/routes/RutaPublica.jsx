import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Login y registro: solo para quien no tiene sesión
function RutaPublica() {
  const { usuario, cargando } = useAuth()
  const ubicacion = useLocation()

  if (cargando) return <p className="rotulo m-auto">Cargando...</p>

  // Al iniciar sesión se vuelve a dibujar y redirige a donde se quería ir
  if (usuario) return <Navigate to={ubicacion.state?.desde ?? '/'} replace />

  return <Outlet />
}

export default RutaPublica
