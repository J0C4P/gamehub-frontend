import { Link } from 'react-router'

function NoEncontrada() {
  return (
    <>
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <Link to="/" className="underline">
        Volver al inicio
      </Link>
    </>
  )
}

export default NoEncontrada
