import { useAuth } from '../hooks/useAuth.js'

// Fallo al cargar datos: permite reintentar o salir, para no dejar al usuario sin salida
function ErrorConReintento({ mensaje, alReintentar }) {
  const { cerrarSesion } = useAuth()

  return (
    <div className="m-auto flex w-full max-w-md flex-col gap-4 border-2 border-error bg-panel p-5 shadow-dura">
      <p role="alert" className="error">{mensaje}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={alReintentar} className="boton boton-primario">
          Reintentar
        </button>
        <button type="button" onClick={cerrarSesion} className="boton">
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}

export default ErrorConReintento
