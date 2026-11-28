import { Link, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'

function LayoutPrincipal() {
  const { usuario, cerrarSesion } = useAuth()
  const { perfilActivo } = usePerfiles()

  return (
    <>
      <nav className="flex flex-wrap items-center gap-4 border-b pb-2">
        <Link to="/" className="font-bold">
          Game Hub
        </Link>
        {perfilActivo && (
          <Link to="/biblioteca" className="underline">
            Mi biblioteca
          </Link>
        )}
        {usuario.role === 'admin' && (
          <Link to="/admin/juegos" className="underline">
            Administrar juegos
          </Link>
        )}
        <Link to="/perfiles" className="ml-auto underline">
          {perfilActivo ? `Perfil: ${perfilActivo.nombre}` : 'Elegir perfil'}
        </Link>
        <button type="button" onClick={cerrarSesion} className="underline">
          Cerrar sesión
        </button>
      </nav>
      <Outlet />
    </>
  )
}

export default LayoutPrincipal
