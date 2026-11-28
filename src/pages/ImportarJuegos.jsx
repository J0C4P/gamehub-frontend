import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router'
import { pedirBuscarExterno, pedirImportarJuego } from '../api/external.js'
import Campo from '../components/Campo.jsx'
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
    <form onSubmit={handleSubmit(({ q }) => alBuscar({ q: q.trim() }))} noValidate className="flex flex-col gap-2">
      <Campo etiqueta="Título a buscar" error={errors.q}>
        <input
          type="search"
          className="rounded border bg-white p-2 dark:bg-slate-950"
          {...register('q', {
            validate: (texto) => texto.trim() !== '' || 'Escribe un título',
            maxLength: { value: 100, message: 'Máximo 100 caracteres' },
          })}
        />
      </Campo>
      <button type="submit" disabled={deshabilitado} className="rounded border p-2 disabled:opacity-50">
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
      <h1 className="text-2xl font-bold">Importar desde RAWG</h1>
      <Link to="/admin/juegos" className="underline">
        Volver a administrar juegos
      </Link>
      <BuscadorExterno key={q} valor={q} deshabilitado={ocupado} alBuscar={buscar} />

      {pendientes.length > 0 && (
        <button
          type="button"
          disabled={ocupado}
          onClick={importarTodos}
          className="rounded border p-2 disabled:opacity-50"
        >
          {progreso || `Importar todos (${pendientes.length})`}
        </button>
      )}
      {resumen && <p role="status">{resumen}</p>}
      {errorImportacion && <p role="alert" className="text-red-600">{errorImportacion}</p>}
      {q && cargando && <p>Buscando en RAWG...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {resultados?.length === 0 && <p>RAWG no encontró juegos.</p>}

      <ul className="flex flex-col gap-2">
        {resultados?.map((resultado) => (
          <li key={resultado.externalId} className="flex flex-wrap items-center gap-3 rounded border p-2">
            {resultado.imagen && (
              <img src={resultado.imagen} alt="" loading="lazy" className="aspect-video w-28 rounded object-cover" />
            )}
            <div className="flex-1">
              <h2 className="font-bold">{resultado.titulo}</h2>
              <p>
                {resultado.anioSalida ?? 'Año desconocido'} · {resultado.genero} · {resultado.plataforma}
              </p>
              <p>{textoClasificacion(resultado.esrb)}</p>
            </div>
            {resultado.gameId ? (
              <p>
                En el catálogo ·{' '}
                <Link to={`/admin/juegos/${resultado.gameId}/editar`} className="underline">
                  Editar
                </Link>
              </p>
            ) : (
              <button
                type="button"
                disabled={ocupado}
                onClick={() => importar(resultado.externalId)}
                className="rounded border p-2 disabled:opacity-50"
              >
                {importando === resultado.externalId ? 'Importando...' : 'Importar'}
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

export default ImportarJuegos
