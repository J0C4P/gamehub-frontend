import { useAuth } from '../hooks/useAuth.js'

// Pantalla provisoria: más adelante será el selector de perfiles
function Inicio() {
  const { usuario, cerrarSesion } = useAuth()

  return (
    <>
      <h1 className="text-2xl font-bold">Game Hub</h1>
      <p>Sesión iniciada: {usuario.email}</p>
      <p>Rol: {usuario.role}</p>
      <button type="button" onClick={cerrarSesion} className="rounded border p-2">
        Cerrar sesión
      </button>
    </>
  )
}

export default Inicio
