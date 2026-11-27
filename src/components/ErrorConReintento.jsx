import { useAuth } from '../hooks/useAuth.js'

// Fallo al cargar datos: permite reintentar o salir, para no dejar al usuario sin salida
function ErrorConReintento({ mensaje, alReintentar }) {
  const { cerrarSesion } = useAuth()

  return (
    <>
      <p role="alert" className="text-red-600">{mensaje}</p>
      <button type="button" onClick={alReintentar} className="rounded border p-2">
        Reintentar
      </button>
      <button type="button" onClick={cerrarSesion} className="rounded border p-2">
        Cerrar sesión
      </button>
    </>
  )
}

export default ErrorConReintento
