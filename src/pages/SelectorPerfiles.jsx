import { Link, useNavigate } from 'react-router'
import AvatarPerfil from '../components/AvatarPerfil.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { MAX_PERFILES, TIPOS_PERFIL } from '../utils/perfiles.js'

function SelectorPerfiles() {
  const { cerrarSesion } = useAuth()
  const { perfiles, elegirPerfil } = usePerfiles()
  const navigate = useNavigate()

  function entrar(id) {
    elegirPerfil(id)
    navigate('/')
  }

  return (
    <>
      <h1 className="titulo text-center">¿Quién está jugando?</h1>

      {perfiles.length === 0 ? (
        <div className="vacio flex flex-col items-center gap-4">
          <p>Todavía no tienes perfiles.</p>
          <Link to="/perfiles/nuevo" className="boton boton-primario">
            Crear mi primer perfil
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex flex-wrap justify-center gap-5">
            {perfiles.map((perfil) => (
              <li key={perfil.id} className="w-36">
                <button
                  type="button"
                  onClick={() => entrar(perfil.id)}
                  className="tarjeta flex h-full w-full flex-col items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:border-acento hover:shadow-dura-lg"
                >
                  <AvatarPerfil perfil={perfil} className="size-20 text-3xl" />
                  <span className="subtitulo w-full">{perfil.nombre}</span>
                  <span className="chip">{TIPOS_PERFIL[perfil.tipo]}</span>
                </button>
              </li>
            ))}
            {perfiles.length < MAX_PERFILES && (
              <li className="w-36">
                <Link
                  to="/perfiles/nuevo"
                  className="tarjeta flex h-full min-h-44 w-full flex-col items-center justify-center gap-3 border-dashed p-4 text-center transition hover:-translate-y-0.5 hover:border-acento hover:shadow-dura-lg"
                >
                  <span aria-hidden="true" className="text-6xl leading-none font-bold text-titulo">
                    +
                  </span>
                  <span className="rotulo">Nuevo perfil</span>
                </Link>
              </li>
            )}
          </ul>
          <Link to="/perfiles/administrar" className="boton self-center">
            Administrar perfiles
          </Link>
        </>
      )}

      <button type="button" onClick={cerrarSesion} className="enlace self-center">
        Cerrar sesión
      </button>
    </>
  )
}

export default SelectorPerfiles
