import { Navigate, Outlet } from 'react-router'
import { usePerfiles } from '../hooks/usePerfiles.js'

// Pantallas que dependen del perfil: sin uno elegido se va al selector
function RutaConPerfil() {
  const { perfilActivo } = usePerfiles()

  if (!perfilActivo) return <Navigate to="/perfiles" replace />

  return <Outlet />
}

export default RutaConPerfil
