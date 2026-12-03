import { HORAS_JUGADAS } from '../utils/resenas.js'
import AvatarPerfil from './AvatarPerfil.jsx'

function Resena({ resena, children }) {
  return (
    <div className="flex flex-col gap-3 border-2 border-borde bg-panel p-3">
      <div className="flex flex-wrap items-center gap-3">
        <AvatarPerfil perfil={resena.autor} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold break-words text-titulo">{resena.autor.nombre}</p>
          <p className="rotulo">{new Date(resena.fecha).toLocaleDateString('es')}</p>
        </div>
        <span className="chip">{resena.puntuacion} de 5</span>
        {resena.horasJugadas && <span className="chip chip-genero">{HORAS_JUGADAS[resena.horasJugadas]}</span>}
      </div>
      {resena.comentario && <p className="break-words whitespace-pre-line text-suave">{resena.comentario}</p>}
      {children}
    </div>
  )
}

export default Resena
