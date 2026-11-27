import { Link, useNavigate } from 'react-router'
import AvatarPerfil from '../components/AvatarPerfil.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { TIPOS_PERFIL } from '../utils/perfiles.js'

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
      <h1 className="text-2xl font-bold">¿Quién está jugando?</h1>

      {perfiles.length === 0 ? (
        <>
          <p>Todavía no tienes perfiles.</p>
          <Link to="/perfiles/nuevo" className="underline">
            Crear mi primer perfil
          </Link>
        </>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {perfiles.map((perfil) => (
              <li key={perfil.id}>
                <button
                  type="button"
                  onClick={() => entrar(perfil.id)}
                  className="flex w-full items-center gap-3 rounded border p-2 text-left"
                >
                  <AvatarPerfil perfil={perfil} />
                  <span>
                    {perfil.nombre} ({TIPOS_PERFIL[perfil.tipo]})
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link to="/perfiles/administrar" className="underline">
            Administrar perfiles
          </Link>
        </>
      )}

      <button type="button" onClick={cerrarSesion} className="rounded border p-2">
        Cerrar sesión
      </button>
    </>
  )
}

export default SelectorPerfiles
