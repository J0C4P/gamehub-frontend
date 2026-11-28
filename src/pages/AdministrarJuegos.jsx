import { useState } from 'react'
import { Link } from 'react-router'
import { pedirEliminarJuego, pedirJuegosAdmin } from '../api/games.js'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import { textoClasificacion } from '../utils/juegos.js'

function AdministrarJuegos() {
  const { cargando, datos: juegos, error, reintentar } = usePeticion(pedirJuegosAdmin)
  const [porBorrar, setPorBorrar] = useState(null)
  const [borrando, setBorrando] = useState(false)
  const [errorBorrado, setErrorBorrado] = useState('')

  async function confirmarBorrado(id) {
    setErrorBorrado('')
    setBorrando(true)
    try {
      await pedirEliminarJuego(id)
      setPorBorrar(null)
      reintentar()
    } catch (e) {
      setErrorBorrado(mensajeDeError(e))
    } finally {
      setBorrando(false)
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Administrar juegos</h1>
      <Link to="/admin/juegos/nuevo" className="underline">
        Nuevo juego
      </Link>
      <Link to="/admin/juegos/importar" className="underline">
        Importar desde RAWG
      </Link>

      {errorBorrado && <p role="alert" className="text-red-600">{errorBorrado}</p>}
      {cargando && <p>Cargando juegos...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juegos?.length === 0 && <p>Todavía no hay juegos.</p>}

      <ul className="flex flex-col gap-2">
        {juegos?.map((juego) => (
          <li key={juego.id} className="flex flex-col gap-2 rounded border p-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex-1">
                {juego.titulo} · {textoClasificacion(juego.esrb)}
              </span>
              <Link to={`/admin/juegos/${juego.id}/editar`} className="underline">
                Editar
              </Link>
              <button type="button" onClick={() => setPorBorrar(juego.id)} className="underline">
                Borrar
              </button>
            </div>

            {porBorrar === juego.id && (
              <div className="flex items-center gap-3">
                <span className="flex-1">¿Borrar este juego?</span>
                <button
                  type="button"
                  disabled={borrando}
                  onClick={() => confirmarBorrado(juego.id)}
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
    </>
  )
}

export default AdministrarJuegos
