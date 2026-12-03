import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { pedirCatalogo, pedirDesarrolladores } from '../api/games.js'
import Encabezado from '../components/Encabezado.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import FiltrosCatalogo from '../components/FiltrosCatalogo.jsx'
import JuegoCard from '../components/JuegoCard.jsx'
import { useBiblioteca } from '../hooks/useBiblioteca.js'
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
  const { entradas, guardando, errorCambio, agregar } = useBiblioteca()
  const guardados = new Set(entradas?.map((entrada) => entrada.juego.id))

  return (
    <>
      <Encabezado titulo="Catálogo" detalle={juegos && `Juegos disponibles: ${juegos.length}`} />
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[16rem_1fr] lg:items-start">
        <FiltrosCatalogo
          key={consulta}
          valores={Object.fromEntries(parametros)}
          desarrolladores={desarrolladores}
          alBuscar={setParametros}
        />

        <div className="flex min-w-0 flex-col gap-6">
          {errorCambio && <p role="alert" className="alerta">{errorCambio}</p>}
          {cargando && <p className="rotulo">Cargando juegos...</p>}
          {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
          {juegos?.length === 0 && <p className="vacio">No hay juegos para mostrar.</p>}
          {juegos?.length > 0 && (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {juegos.map((juego) => (
                <li key={juego.id}>
                  <JuegoCard
                    juego={juego}
                    volver={{ pathname: '/', search: consulta }}
                    accion={
                      entradas && (
                        <button
                          type="button"
                          disabled={guardando || guardados.has(juego.id)}
                          onClick={() => agregar(juego.id)}
                          aria-label={
                            guardados.has(juego.id)
                              ? `${juego.titulo} ya está en tu biblioteca`
                              : `Agregar ${juego.titulo} a mi biblioteca`
                          }
                          className="boton boton-chico boton-primario w-full"
                        >
                          {guardados.has(juego.id) ? '✓ Guardado' : '+ Biblioteca'}
                        </button>
                      )
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

export default Catalogo
