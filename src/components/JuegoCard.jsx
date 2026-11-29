import { Link } from 'react-router'
import { textoClasificacion } from '../utils/juegos.js'

function JuegoCard({ juego, volver }) {
  return (
    <article className="tarjeta relative flex h-full flex-col transition hover:-translate-y-0.5 hover:border-acento hover:shadow-dura-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-acento">
      <p className="barra">{textoClasificacion(juego.esrb)}</p>
      <div className="relative border-b-2 border-borde">
        {juego.imagen ? (
          <img src={juego.imagen} alt="" loading="lazy" className="aspect-video w-full object-cover" />
        ) : (
          <div className="rotulo flex aspect-video items-center justify-center bg-panel">Sin imagen</div>
        )}
        <p className="absolute top-2 right-2 border-2 border-white bg-acento px-2 py-0.5 font-mono text-sm font-bold text-white shadow-dura-sm">
          {juego.puntuacion === null || juego.puntuacion === undefined ? 'S/P' : `${juego.puntuacion} / 10`}
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <p className="flex flex-wrap gap-2">
          <span className="chip">{juego.plataforma}</span>
          <span className="chip chip-genero">{juego.genero}</span>
        </p>
        <h2 className="subtitulo">
          <Link to={`/juegos/${juego.id}`} state={{ volver }} className="after:absolute after:inset-0">
            {juego.titulo}
          </Link>
        </h2>
        <p className="rotulo">Año: {juego.anioSalida ?? 'desconocido'}</p>
        {juego.descripcion && <p className="line-clamp-2 text-sm text-suave">{juego.descripcion}</p>}
        <span aria-hidden="true" className="boton boton-chico mt-auto justify-between">
          Ver detalle <span>→</span>
        </span>
      </div>
    </article>
  )
}

export default JuegoCard
