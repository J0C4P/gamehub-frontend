import { useState } from 'react'
import { Link } from 'react-router'
import { pedirEliminarJuego, pedirJuegosAdmin } from '../api/games.js'
import ConfirmarBorrado from '../components/ConfirmarBorrado.jsx'
import Encabezado from '../components/Encabezado.jsx'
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
      <Encabezado titulo="Administrar juegos" detalle={juegos && `Juegos cargados: ${juegos.length}`}>
        <Link to="/admin/juegos/nuevo" className="boton boton-primario">
          Nuevo juego
        </Link>
        <Link to="/admin/juegos/importar" className="boton">
          Importar desde RAWG
        </Link>
      </Encabezado>

      {errorBorrado && <p role="alert" className="alerta">{errorBorrado}</p>}
      {cargando && <p className="rotulo">Cargando juegos...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juegos?.length === 0 && <p className="vacio">Todavía no hay juegos.</p>}

      {juegos?.length > 0 && (
        <ul className="tarjeta divide-y-2 divide-borde">
          {juegos.map((juego) => (
            <li key={juego.id} className="flex flex-col gap-3 p-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex min-w-48 flex-1 flex-col items-start gap-1">
                  <span className="subtitulo">{juego.titulo}</span>
                  <span className="chip">{textoClasificacion(juego.esrb)}</span>
                </div>
                <div className="flex gap-3">
                  <Link to={`/admin/juegos/${juego.id}/editar`} className="boton boton-chico">
                    Editar
                  </Link>
                  <button type="button" onClick={() => setPorBorrar(juego.id)} className="boton boton-chico text-error">
                    Borrar
                  </button>
                </div>
              </div>

              {porBorrar === juego.id && (
                <ConfirmarBorrado
                  pregunta="¿Borrar este juego?"
                  ocupado={borrando}
                  alConfirmar={() => confirmarBorrado(juego.id)}
                  alCancelar={() => setPorBorrar(null)}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default AdministrarJuegos
