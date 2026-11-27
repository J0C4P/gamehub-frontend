import { Link } from 'react-router'
import AvatarPerfil from '../components/AvatarPerfil.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { TIPOS_PERFIL } from '../utils/perfiles.js'

// Pantalla provisoria: más adelante será el catálogo
function Inicio() {
  const { usuario, cerrarSesion } = useAuth()
  const { perfilActivo } = usePerfiles()

  return (
    <>
      <h1 className="text-2xl font-bold">Game Hub</h1>
      <div className="flex items-center gap-3">
        <AvatarPerfil perfil={perfilActivo} />
        <span>
          Perfil: {perfilActivo.nombre} ({TIPOS_PERFIL[perfilActivo.tipo]})
        </span>
      </div>
      <Link to="/perfiles" className="underline">
        Cambiar perfil
      </Link>
      <p>Sesión iniciada: {usuario.email}</p>
      <p>Rol: {usuario.role}</p>
      <button type="button" onClick={cerrarSesion} className="rounded border p-2">
        Cerrar sesión
      </button>
    </>
  )
}

export default Inicio
