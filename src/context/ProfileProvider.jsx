import { useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import {
  pedirActualizarPerfil,
  pedirCrearPerfil,
  pedirEliminarPerfil,
  pedirPerfiles,
} from '../api/profiles.js'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import { ProfileContext } from './profileContext.js'

const CLAVE_PERFIL = 'gamehub_perfil'

// Se usa como ruta: solo existe con sesión iniciada y se descarta al cerrarla
function ProfileProvider() {
  const [perfiles, setPerfiles] = useState([])
  const [activoId, setActivoId] = useState(() => localStorage.getItem(CLAVE_PERFIL))
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    pedirPerfiles()
      .then(setPerfiles)
      .catch((e) => setError(e.response?.data?.message ?? 'No se pudo conectar con el servidor'))
      .finally(() => setCargando(false))
  }, [intento])

  function reintentar() {
    setError('')
    setCargando(true)
    setIntento((n) => n + 1)
  }

  // Se guarda solo el id: así los datos del perfil activo nunca quedan viejos.
  // Si el id no está en la lista (borrado o de otra cuenta), no hay perfil activo
  const perfilActivo = perfiles.find((perfil) => perfil.id === activoId) ?? null

  function elegirPerfil(id) {
    localStorage.setItem(CLAVE_PERFIL, id)
    setActivoId(id)
  }

  async function crearPerfil(datos) {
    const nuevo = await pedirCrearPerfil(datos)
    setPerfiles((lista) => [...lista, nuevo])
  }

  async function actualizarPerfil(id, datos) {
    const actualizado = await pedirActualizarPerfil(id, datos)
    setPerfiles((lista) => lista.map((perfil) => (perfil.id === id ? actualizado : perfil)))
  }

  async function eliminarPerfil(id) {
    await pedirEliminarPerfil(id)
    setPerfiles((lista) => lista.filter((perfil) => perfil.id !== id))
  }

  if (cargando) return <p className="rotulo m-auto">Cargando perfiles...</p>

  if (error) return <ErrorConReintento mensaje={error} alReintentar={reintentar} />

  const valor = {
    perfiles,
    perfilActivo,
    elegirPerfil,
    crearPerfil,
    actualizarPerfil,
    eliminarPerfil,
  }

  return (
    <ProfileContext.Provider value={valor}>
      <Outlet />
    </ProfileContext.Provider>
  )
}

export default ProfileProvider
