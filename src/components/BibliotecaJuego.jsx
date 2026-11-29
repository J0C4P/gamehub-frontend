import { useBiblioteca } from '../hooks/useBiblioteca.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import ControlesEntrada from './ControlesEntrada.jsx'
import ErrorConReintento from './ErrorConReintento.jsx'

function BibliotecaJuego({ gameId }) {
  const { cargando, entradas, error, reintentar, guardando, errorCambio, agregar, cambiarEstado, quitar } =
    useBiblioteca()

  if (cargando) return <p className="rotulo">Cargando biblioteca...</p>
  if (error) return <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />

  const entrada = entradas.find(({ juego }) => juego.id === gameId)

  return (
    <>
      {errorCambio && <p role="alert" className="alerta">{errorCambio}</p>}
      {entrada ? (
        <ControlesEntrada
          entrada={entrada}
          guardando={guardando}
          alCambiar={cambiarEstado}
          alQuitar={quitar}
        />
      ) : (
        <button
          type="button"
          disabled={guardando}
          onClick={() => agregar(gameId)}
          className="boton boton-primario self-start"
        >
          Agregar a mi biblioteca
        </button>
      )}
    </>
  )
}

export default BibliotecaJuego
