import { useBiblioteca } from '../hooks/useBiblioteca.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import ControlesEntrada from './ControlesEntrada.jsx'
import ErrorConReintento from './ErrorConReintento.jsx'

function BibliotecaJuego({ gameId }) {
  const { cargando, entradas, error, reintentar, guardando, errorCambio, agregar, cambiarEstado, quitar } =
    useBiblioteca()

  if (cargando) return <p>Cargando biblioteca...</p>
  if (error) return <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />

  const entrada = entradas.find(({ juego }) => juego.id === gameId)

  return (
    <>
      {errorCambio && <p role="alert" className="text-red-600">{errorCambio}</p>}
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
          className="self-start rounded border p-2"
        >
          Agregar a mi biblioteca
        </button>
      )}
    </>
  )
}

export default BibliotecaJuego
