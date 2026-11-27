import { useState } from 'react'
import { Link } from 'react-router'
import AvatarPerfil from '../components/AvatarPerfil.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { MAX_PERFILES, TIPOS_PERFIL } from '../utils/perfiles.js'

function AdministrarPerfiles() {
  const { perfiles, eliminarPerfil } = usePerfiles()
  // Id del perfil que espera confirmación para borrarse
  const [porBorrar, setPorBorrar] = useState(null)
  const [borrando, setBorrando] = useState(false)
  const [error, setError] = useState('')

  async function confirmarBorrado(id) {
    setError('')
    setBorrando(true)
    try {
      await eliminarPerfil(id)
      setPorBorrar(null)
    } catch (e) {
      setError(e.response?.data?.message ?? 'No se pudo conectar con el servidor')
    } finally {
      setBorrando(false)
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Administrar perfiles</h1>
      {error && <p role="alert" className="text-red-600">{error}</p>}

      <ul className="flex flex-col gap-2">
        {perfiles.map((perfil) => (
          <li key={perfil.id} className="flex flex-col gap-2 rounded border p-2">
            <div className="flex items-center gap-3">
              <AvatarPerfil perfil={perfil} />
              <span className="flex-1">
                {perfil.nombre} ({TIPOS_PERFIL[perfil.tipo]})
              </span>
              <Link to={`/perfiles/${perfil.id}/editar`} className="underline">
                Editar
              </Link>
              <button type="button" onClick={() => setPorBorrar(perfil.id)} className="underline">
                Borrar
              </button>
            </div>

            {porBorrar === perfil.id && (
              <div className="flex items-center gap-3">
                <span className="flex-1">¿Borrar este perfil?</span>
                <button
                  type="button"
                  disabled={borrando}
                  onClick={() => confirmarBorrado(perfil.id)}
                  className="rounded border px-2 text-red-600"
                >
                  Sí, borrar
                </button>
                <button type="button" onClick={() => setPorBorrar(null)} className="rounded border px-2">
                  Cancelar
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {perfiles.length < MAX_PERFILES ? (
        <Link to="/perfiles/nuevo" className="underline">
          Nuevo perfil
        </Link>
      ) : (
        <p>Llegaste al máximo de {MAX_PERFILES} perfiles.</p>
      )}

      <Link to="/perfiles" className="underline">
        Volver al selector
      </Link>
    </>
  )
}

export default AdministrarPerfiles
