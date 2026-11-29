import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router'
import { pedirBuscarExterno, pedirImportarJuego } from '../api/external.js'
import Campo from '../components/Campo.jsx'
import Encabezado from '../components/Encabezado.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import { textoClasificacion } from '../utils/juegos.js'

function BuscadorExterno({ valor, deshabilitado, alBuscar }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { q: valor } })

  return (
    <form
      onSubmit={handleSubmit(({ q }) => alBuscar({ q: q.trim() }))}
      noValidate
      className="panel flex flex-col gap-4 sm:flex-row sm:items-start"
    >
      <Campo etiqueta="Título a buscar" error={errors.q} className="flex-1">
        <input
          type="search"
          className="campo"
          {...register('q', {
            validate: (texto) => texto.trim() !== '' || 'Escribe un título',
            maxLength: { value: 100, message: 'Máximo 100 caracteres' },
          })}
        />
      </Campo>
      <button type="submit" disabled={deshabilitado} className="boton boton-primario sm:mt-5">
        Buscar en RAWG
      </button>
    </form>
  )
}

function ImportarJuegos() {
  const [parametros, setParametros] = useSearchParams()
  const q = parametros.get('q') ?? ''

  const pedir = useCallback(() => (q ? pedirBuscarExterno(q) : Promise.resolve(null)), [q])
  const { cargando, datos: resultados, error, reintentar, actualizarDatos } = usePeticion(pedir)
  const [importando, setImportando] = useState(null)
  const [errorImportacion, setErrorImportacion] = useState('')
  const [progreso, setProgreso] = useState('')
  const [resumen, setResumen] = useState('')

  const pendientes = resultados?.filter((resultado) => !resultado.gameId) ?? []
  const ocupado = importando !== null || progreso !== ''

  function limpiarAvisos() {
    setErrorImportacion('')
    setResumen('')
  }

  function buscar(nuevos) {
    limpiarAvisos()
    setParametros(nuevos)
  }

  async function importarUno(externalId) {
    setImportando(externalId)
    try {
      const juego = await pedirImportarJuego(externalId)
      actualizarDatos((lista) =>
        lista?.map((resultado) =>
          resultado.externalId === externalId ? { ...resultado, gameId: juego.id } : resultado,
        ),
      )
    } finally {
      setImportando(null)
    }
  }

  async function importar(externalId) {
    limpiarAvisos()
    try {
      await importarUno(externalId)
    } catch (e) {
      setErrorImportacion(mensajeDeError(e))
    }
  }

  async function importarTodos() {
    limpiarAvisos()
    const fallidos = []

    for (const [indice, { externalId, titulo }] of pendientes.entries()) {
      setProgreso(`Importando ${indice + 1} de ${pendientes.length}...`)
      try {
        await importarUno(externalId)
      } catch (e) {
        fallidos.push(`${titulo} (${mensajeDeError(e)})`)
      }
    }

    setProgreso('')
    setResumen(`Juegos importados: ${pendientes.length - fallidos.length} de ${pendientes.length}`)
    if (fallidos.length > 0) setErrorImportacion(`No se pudieron importar: ${fallidos.join(', ')}`)
  }

  return (
    <>
      <Encabezado titulo="Importar desde RAWG">
        <Link to="/admin/juegos" className="boton">
          Volver a administrar juegos
        </Link>
      </Encabezado>
      <BuscadorExterno key={q} valor={q} deshabilitado={ocupado} alBuscar={buscar} />

      {pendientes.length > 0 && (
        <button
          type="button"
          disabled={ocupado}
          onClick={importarTodos}
          className="boton boton-primario self-start"
        >
          {progreso || `Importar todos (${pendientes.length})`}
        </button>
      )}
      {resumen && <p role="status" className="panel font-mono text-sm font-semibold">{resumen}</p>}
      {errorImportacion && <p role="alert" className="alerta">{errorImportacion}</p>}
      {q && cargando && <p className="rotulo">Buscando en RAWG...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {resultados?.length === 0 && <p className="vacio">RAWG no encontró juegos.</p>}

      {resultados?.length > 0 && (
        <ul className="tarjeta divide-y-2 divide-borde">
          {resultados.map((resultado) => (
            <li key={resultado.externalId} className="flex flex-wrap items-center gap-4 p-3">
              {resultado.imagen ? (
                <img
                  src={resultado.imagen}
                  alt=""
                  loading="lazy"
                  className="aspect-video w-full border-2 border-borde object-cover sm:w-36"
                />
              ) : (
                <div className="rotulo flex aspect-video w-full items-center justify-center border-2 border-borde bg-panel sm:w-36">
                  Sin imagen
                </div>
              )}
              <div className="flex min-w-48 flex-1 flex-col items-start gap-1">
                <h2 className="subtitulo">{resultado.titulo}</h2>
                <p className="rotulo">
                  {resultado.anioSalida ?? 'Año desconocido'} · {resultado.genero} · {resultado.plataforma}
                </p>
                <p className="chip">{textoClasificacion(resultado.esrb)}</p>
              </div>
              {resultado.gameId ? (
                <p className="rotulo flex items-center gap-3">
                  En el catálogo
                  <Link to={`/admin/juegos/${resultado.gameId}/editar`} className="boton boton-chico">
                    Editar
                  </Link>
                </p>
              ) : (
                <button
                  type="button"
                  disabled={ocupado}
                  onClick={() => importar(resultado.externalId)}
                  className="boton boton-chico"
                >
                  {importando === resultado.externalId ? 'Importando...' : 'Importar'}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default ImportarJuegos
