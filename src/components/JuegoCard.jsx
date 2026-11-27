import { Link } from 'react-router'
import { textoClasificacion } from '../utils/juegos.js'

function JuegoCard({ juego, busqueda }) {
  return (
    <article className="flex h-full flex-col gap-1 rounded border p-2">
      {juego.imagen && (
        <img src={juego.imagen} alt="" loading="lazy" className="aspect-video w-full rounded object-cover" />
      )}
      <h2 className="font-bold">
        <Link to={`/juegos/${juego.id}`} state={{ busqueda }} className="underline">
          {juego.titulo}
        </Link>
      </h2>
      <p>
        {juego.genero} · {juego.plataforma}
      </p>
      <p>
        {juego.anioSalida ?? 'Año desconocido'} · Puntuación: {juego.puntuacion ?? 'sin datos'}
      </p>
      <p>{textoClasificacion(juego.esrb)}</p>
    </article>
  )
}

export default JuegoCard
