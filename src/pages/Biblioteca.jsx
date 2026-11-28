import { Link, useSearchParams } from 'react-router'
import ControlesEntrada from '../components/ControlesEntrada.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import JuegoCard from '../components/JuegoCard.jsx'
import { useBiblioteca } from '../hooks/useBiblioteca.js'
import { ESTADOS } from '../utils/biblioteca.js'
import { mensajeDeError } from '../utils/erroresServidor.js'

function Biblioteca() {
  const { cargando, entradas, error, reintentar, guardando, errorCambio, cambiarEstado, quitar } =
    useBiblioteca()
  const [parametros, setParametros] = useSearchParams()
  const elegido = parametros.get('estado')
  const filtro = Object.hasOwn(ESTADOS, elegido ?? '') ? elegido : ''
  const visibles = entradas?.filter((entrada) => !filtro || entrada.estado === filtro)
  const volver = { pathname: '/biblioteca', search: parametros.toString() }

  return (
    <>
      <h1 className="text-2xl font-bold">Mi biblioteca</h1>
      <label className="flex items-center gap-2">
        Mostrar
        <select
          value={filtro}
          onChange={(e) => setParametros(e.target.value ? { estado: e.target.value } : {})}
          className="rounded border bg-white p-2 dark:bg-slate-950"
        >
          <option value="">Todos</option>
          {Object.entries(ESTADOS).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </label>

      {errorCambio && <p role="alert" className="text-red-600">{errorCambio}</p>}
      {cargando && <p>Cargando biblioteca...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {entradas?.length === 0 && (
        <p>
          Tu biblioteca está vacía.{' '}
          <Link to="/" className="underline">
            Ver el catálogo
          </Link>
        </p>
      )}
      {entradas?.length > 0 && visibles.length === 0 && <p>No hay juegos con ese estado.</p>}
      {visibles?.length > 0 && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((entrada) => (
            <li key={entrada.id} className="flex flex-col gap-2">
              <div className="flex-1">
                <JuegoCard juego={entrada.juego} volver={volver} />
              </div>
              <ControlesEntrada
                entrada={entrada}
                guardando={guardando}
                alCambiar={cambiarEstado}
                alQuitar={quitar}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default Biblioteca
