import { Link } from 'react-router'

function NoEncontrada() {
  return (
    <div className="vacio flex flex-col items-center gap-5">
      <h1 className="titulo">Página no encontrada</h1>
      <Link to="/" className="boton boton-primario">
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoEncontrada
