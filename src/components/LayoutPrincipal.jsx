import { Link, NavLink, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'
import AvatarPerfil from './AvatarPerfil.jsx'
import BotonTema from './BotonTema.jsx'
import Logo from './Logo.jsx'

const claseSeccion = ({ isActive }) =>
  `border-2 px-3 py-1.5 font-mono text-sm font-semibold tracking-wide whitespace-nowrap uppercase ${
    isActive
      ? 'border-borde bg-acento text-white shadow-dura-sm'
      : 'border-transparent text-titulo hover:bg-realce'
  }`

function LayoutPrincipal() {
  const { usuario, cerrarSesion } = useAuth()
  const { perfilActivo } = usePerfiles()

  return (
    <>
      <header className="z-10 border-b-2 border-borde bg-panel md:sticky md:top-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 lg:px-8">
          <Logo />

          <nav className="order-last flex w-full flex-wrap gap-2 lg:order-none lg:w-auto">
            {perfilActivo && (
              <>
                <NavLink to="/" end className={claseSeccion}>
                  Catálogo
                </NavLink>
                <NavLink to="/biblioteca" className={claseSeccion}>
                  Mi biblioteca
                </NavLink>
              </>
            )}
            {usuario.role === 'admin' && (
              <NavLink to="/admin/juegos" className={claseSeccion}>
                Administrar juegos
              </NavLink>
            )}
          </nav>

          <div className="flex w-full items-center gap-2 sm:ml-auto sm:w-auto sm:gap-3">
            <Link to="/perfiles" className="boton boton-chico min-w-0 flex-1 normal-case sm:max-w-48 sm:flex-none">
              {perfilActivo && <AvatarPerfil perfil={perfilActivo} className="size-6 text-xs max-sm:hidden" />}
              <span className="truncate">{perfilActivo ? perfilActivo.nombre : 'Elegir perfil'}</span>
            </Link>
            <BotonTema />
            <button type="button" onClick={cerrarSesion} className="boton boton-chico">
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t-2 border-borde bg-panel">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-center md:flex-row md:justify-between md:text-left lg:px-8">
          <Logo />
          <div className="flex flex-col gap-2 md:items-end md:text-right">
            <p className="rotulo">Proyecto Final · Hecho con React por José Capdevila</p>
            <p className="rotulo">
              Datos e imágenes de juegos:{' '}
              <a href="https://rawg.io/" target="_blank" rel="noreferrer" className="enlace">
                RAWG
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default LayoutPrincipal
