import { useCallback } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { pedirJuego } from '../api/games.js'
import BibliotecaJuego from '../components/BibliotecaJuego.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import { textoClasificacion } from '../utils/juegos.js'

function DetalleJuego() {
  const { gameId } = useParams()
  const { state } = useLocation()
  const { perfilActivo } = usePerfiles()
  const volver = state?.volver ?? { pathname: '/' }

  const pedir = useCallback(() => pedirJuego(perfilActivo.id, gameId), [perfilActivo.id, gameId])
  const { cargando, datos: juego, error, reintentar } = usePeticion(pedir)

  return (
    <>
      <Link to={volver} className="underline">
        {volver.pathname === '/biblioteca' ? 'Volver a mi biblioteca' : 'Volver al catálogo'}
      </Link>

      {cargando && <p>Cargando juego...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juego && (
        <article className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">{juego.titulo}</h1>
          {juego.imagen && <img src={juego.imagen} alt="" className="w-full rounded object-cover" />}
          <BibliotecaJuego key={juego.id} gameId={juego.id} />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4">
            <dt className="font-bold">Género</dt>
            <dd>{juego.genero}</dd>
            <dt className="font-bold">Plataforma</dt>
            <dd>{juego.plataforma}</dd>
            <dt className="font-bold">Desarrollador</dt>
            <dd>{juego.desarrollador || 'Sin datos'}</dd>
            <dt className="font-bold">Año de salida</dt>
            <dd>{juego.anioSalida ?? 'Sin datos'}</dd>
            <dt className="font-bold">Puntuación</dt>
            <dd>{juego.puntuacion ?? 'Sin datos'}</dd>
            <dt className="font-bold">Clasificación</dt>
            <dd>{textoClasificacion(juego.esrb)}</dd>
            <dt className="font-bold">Multijugador</dt>
            <dd>{juego.multiplayer ? 'Sí' : 'No'}</dd>
            {juego.multiplayer && (
              <>
                <dt className="font-bold">Servidores activos</dt>
                <dd>{juego.servidoresActivos ? 'Sí' : 'No'}</dd>
              </>
            )}
          </dl>
          {juego.descripcion && <p className="whitespace-pre-line">{juego.descripcion}</p>}
        </article>
      )}
    </>
  )
}

export default DetalleJuego
