import { useCallback } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { pedirJuego } from '../api/games.js'
import BibliotecaJuego from '../components/BibliotecaJuego.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import ResenasJuego from '../components/ResenasJuego.jsx'
import SinImagen from '../components/SinImagen.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import { textoClasificacion } from '../utils/juegos.js'

function Dato({ nombre, valor }) {
  return (
    <div className="border border-borde bg-panel p-3">
      <dt className="rotulo">{nombre}</dt>
      <dd className="font-semibold break-words text-titulo">{valor}</dd>
    </div>
  )
}

function DetalleJuego() {
  const { gameId } = useParams()
  const { state } = useLocation()
  const { perfilActivo } = usePerfiles()
  const volver = state?.volver ?? { pathname: '/' }

  const pedir = useCallback(() => pedirJuego(perfilActivo.id, gameId), [perfilActivo.id, gameId])
  const { cargando, datos: juego, error, reintentar } = usePeticion(pedir)

  return (
    <>
      <Link to={volver} className="boton self-start">
        <span aria-hidden="true">←</span>
        {volver.pathname === '/biblioteca' ? 'Volver a mi biblioteca' : 'Volver al catálogo'}
      </Link>

      {cargando && <p className="rotulo">Cargando juego...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juego && (
        <article className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[5fr_7fr]">
          <div className="tarjeta">
            <p className="barra">{textoClasificacion(juego.esrb)}</p>
            {juego.imagen ? (
              <img src={juego.imagen} alt="" className="aspect-video w-full object-cover lg:aspect-4/3" />
            ) : (
              <SinImagen tamano="size-24" className="lg:aspect-4/3" />
            )}
          </div>

          <div className="tarjeta flex min-w-0 flex-col gap-5 p-4 sm:p-6">
            <p className="flex flex-wrap gap-2">
              <span className="chip">{juego.plataforma}</span>
              <span className="chip chip-genero">{juego.genero}</span>
            </p>
            <h1 className="titulo">{juego.titulo}</h1>
            <BibliotecaJuego key={juego.id} gameId={juego.id} />
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Dato nombre="Género" valor={juego.genero} />
              <Dato nombre="Plataforma" valor={juego.plataforma} />
              <Dato nombre="Desarrollador" valor={juego.desarrollador || 'Sin datos'} />
              <Dato nombre="Año de salida" valor={juego.anioSalida ?? 'Sin datos'} />
              <Dato nombre="Puntuación general" valor={juego.puntuacion ?? 'Sin datos'} />
              <Dato nombre="Clasificación" valor={textoClasificacion(juego.esrb)} />
              <Dato nombre="Multijugador" valor={juego.multiplayer ? 'Sí' : 'No'} />
              {juego.multiplayer && (
                <Dato nombre="Servidores activos" valor={juego.servidoresActivos ? 'Sí' : 'No'} />
              )}
            </dl>
            {juego.descripcion && (
              <section className="flex flex-col gap-2 border-t-2 border-borde pt-4">
                <h2 className="subtitulo">Descripción</h2>
                <p className="leading-relaxed whitespace-pre-line text-suave">{juego.descripcion}</p>
              </section>
            )}
          </div>
        </article>
      )}
      {juego && <ResenasJuego key={juego.id} gameId={juego.id} />}
    </>
  )
}

export default DetalleJuego
