import { useCallback, useState } from 'react'
import {
  pedirAgregarJuego,
  pedirBiblioteca,
  pedirCambiarEstado,
  pedirQuitarJuego,
} from '../api/library.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import { usePerfiles } from './usePerfiles.js'
import { usePeticion } from './usePeticion.js'

export function useBiblioteca() {
  const { perfilActivo } = usePerfiles()
  const profileId = perfilActivo.id

  const pedir = useCallback(() => pedirBiblioteca(profileId), [profileId])
  const { cargando, datos: entradas, error, reintentar, actualizarDatos } = usePeticion(pedir)
  const [guardando, setGuardando] = useState(false)
  const [errorCambio, setErrorCambio] = useState('')

  async function guardar(operacion) {
    setErrorCambio('')
    setGuardando(true)
    try {
      await operacion()
    } catch (e) {
      setErrorCambio(mensajeDeError(e))
    } finally {
      setGuardando(false)
    }
  }

  const agregar = (gameId) =>
    guardar(async () => {
      const nueva = await pedirAgregarJuego(profileId, gameId)
      actualizarDatos((lista) => [nueva, ...lista])
    })

  const cambiarEstado = (gameId, estado) =>
    guardar(async () => {
      const cambiada = await pedirCambiarEstado(profileId, gameId, estado)
      actualizarDatos((lista) =>
        lista.map((entrada) => (entrada.id === cambiada.id ? cambiada : entrada)),
      )
    })

  const quitar = (gameId) =>
    guardar(async () => {
      await pedirQuitarJuego(profileId, gameId)
      actualizarDatos((lista) => lista.filter((entrada) => entrada.juego.id !== gameId))
    })

  return { cargando, entradas, error, reintentar, guardando, errorCambio, agregar, cambiarEstado, quitar }
}
