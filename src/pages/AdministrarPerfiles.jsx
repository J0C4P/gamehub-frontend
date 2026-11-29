import { useState } from 'react'
import { Link } from 'react-router'
import AvatarPerfil from '../components/AvatarPerfil.jsx'
import ConfirmarBorrado from '../components/ConfirmarBorrado.jsx'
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
      <h1 className="titulo text-center">Administrar perfiles</h1>
      {error && <p role="alert" className="alerta">{error}</p>}

      <ul className="flex flex-col gap-4">
        {perfiles.map((perfil) => (
          <li key={perfil.id} className="tarjeta flex flex-col gap-3 p-3">
            <div className="flex flex-wrap items-center gap-3">
              <AvatarPerfil perfil={perfil} className="size-12 text-xl" />
              <div className="flex min-w-40 flex-1 flex-col items-start gap-1">
                <span className="subtitulo">{perfil.nombre}</span>
                <span className="chip">{TIPOS_PERFIL[perfil.tipo]}</span>
              </div>
              <div className="flex gap-3">
                <Link to={`/perfiles/${perfil.id}/editar`} className="boton boton-chico">
                  Editar
                </Link>
                <button type="button" onClick={() => setPorBorrar(perfil.id)} className="boton boton-chico text-error">
                  Borrar
                </button>
              </div>
            </div>

            {porBorrar === perfil.id && (
              <ConfirmarBorrado
                pregunta="¿Borrar este perfil?"
                ocupado={borrando}
                alConfirmar={() => confirmarBorrado(perfil.id)}
                alCancelar={() => setPorBorrar(null)}
              />
            )}
          </li>
        ))}
      </ul>

      {perfiles.length < MAX_PERFILES ? (
        <Link to="/perfiles/nuevo" className="boton boton-primario self-center">
          Nuevo perfil
        </Link>
      ) : (
        <p className="rotulo text-center">Llegaste al máximo de {MAX_PERFILES} perfiles.</p>
      )}

      <Link to="/perfiles" className="enlace self-center">
        Volver al selector
      </Link>
    </>
  )
}

export default AdministrarPerfiles
