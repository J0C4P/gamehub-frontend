import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { pedirCatalogo, pedirDesarrolladores } from '../api/games.js'
import Encabezado from '../components/Encabezado.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import FiltrosCatalogo from '../components/FiltrosCatalogo.jsx'
import JuegoCard from '../components/JuegoCard.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'

function Catalogo() {
  const { perfilActivo } = usePerfiles()
  const [parametros, setParametros] = useSearchParams()
  const consulta = parametros.toString()

  const pedir = useCallback(
    () => pedirCatalogo(perfilActivo.id, new URLSearchParams(consulta)),
    [perfilActivo.id, consulta],
  )
  const { cargando, datos: juegos, error, reintentar } = usePeticion(pedir)
  const pedirNombres = useCallback(() => pedirDesarrolladores(perfilActivo.id), [perfilActivo.id])
  const { datos: desarrolladores } = usePeticion(pedirNombres)

  return (
    <>
      <Encabezado titulo="Catálogo" detalle={juegos && `Juegos disponibles: ${juegos.length}`} />
      <FiltrosCatalogo
        key={consulta}
        valores={Object.fromEntries(parametros)}
        desarrolladores={desarrolladores}
        alBuscar={setParametros}
      />

      {cargando && <p className="rotulo">Cargando juegos...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juegos?.length === 0 && <p className="vacio">No hay juegos para mostrar.</p>}
      {juegos?.length > 0 && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {juegos.map((juego) => (
            <li key={juego.id}>
              <JuegoCard juego={juego} volver={{ pathname: '/', search: consulta }} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default Catalogo
