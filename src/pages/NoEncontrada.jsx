import { Link } from 'react-router'
import explosion from '../assets/monster-hunter-explosion.gif'

function NoEncontrada() {
  return (
    <div className="vacio flex flex-col items-center gap-5">
      <h1 className="titulo">Página no encontrada</h1>
      <img src={explosion} alt="" className="w-full max-w-sm border-2 border-borde shadow-dura" />
      <p className="text-suave">
        Tranqui, a veces las cosas explotan.
      </p>
      <Link to="/" className="boton boton-primario">
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoEncontrada
