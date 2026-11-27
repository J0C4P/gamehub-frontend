import { useEffect, useState } from 'react'
import api, { CLAVE_TOKEN } from '../api/api.js'
import { pedirLogin, pedirRegistro, pedirUsuarioActual } from '../api/auth.js'
import { AuthContext } from './authContext.js'

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  // Solo hay algo que esperar si quedó un token guardado
  const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem(CLAVE_TOKEN)))
  const [sinConexion, setSinConexion] = useState(false)
  const [intento, setIntento] = useState(0)

  function guardarSesion({ user, token }) {
    localStorage.setItem(CLAVE_TOKEN, token)
    setUsuario(user)
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVE_TOKEN)
    setUsuario(null)
    setSinConexion(false)
  }

  function reintentar() {
    setSinConexion(false)
    setCargando(true)
    setIntento((n) => n + 1)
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
      .catch((error) => {
        // El 401 lo trata el interceptor. Otro fallo no significa que la sesión sea inválida
        if (error.response?.status !== 401) setSinConexion(true)
      })
      .finally(() => setCargando(false))
  }, [intento])

  const valor = {
    usuario,
    cargando,
    sinConexion,
    reintentar,
    iniciarSesion,
    registrarse,
    cerrarSesion,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export default AuthProvider
