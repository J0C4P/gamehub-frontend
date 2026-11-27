import { useEffect, useState } from 'react'
import api, { CLAVE_TOKEN } from '../api/api.js'
import { pedirLogin, pedirRegistro, pedirUsuarioActual } from '../api/auth.js'
import { AuthContext } from './authContext.js'

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  // Solo hay algo que esperar si quedó un token guardado
  const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem(CLAVE_TOKEN)))

  function guardarSesion({ user, token }) {
    localStorage.setItem(CLAVE_TOKEN, token)
    setUsuario(user)
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVE_TOKEN)
    setUsuario(null)
  }

  async function iniciarSesion(datos) {
    guardarSesion(await pedirLogin(datos))
  }

  async function registrarse(datos) {
    guardarSesion(await pedirRegistro(datos))
  }

  // Si el back responde 401 (token vencido o inválido), se cierra la sesión.
  // Este efecto va primero para estar activo antes de consultar /me
  useEffect(() => {
    const id = api.interceptors.response.use(undefined, (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem(CLAVE_TOKEN)
        setUsuario(null)
      }
      return Promise.reject(error)
    })
    return () => api.interceptors.response.eject(id)
  }, [])

  // Al abrir o recargar la página recupera al usuario a partir del token
  useEffect(() => {
    if (!localStorage.getItem(CLAVE_TOKEN)) return

    pedirUsuarioActual()
      .then(setUsuario)
      .catch(() => {}) // el 401 ya lo trata el interceptor
      .finally(() => setCargando(false))
  }, [])

  const valor = { usuario, cargando, iniciarSesion, registrarse, cerrarSesion }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export default AuthProvider
