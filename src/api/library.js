import api from './api.js'

export async function pedirBiblioteca(profileId) {
  const { data } = await api.get(`/profiles/${profileId}/library`)
  return data
}

export async function pedirAgregarJuego(profileId, gameId) {
  const { data } = await api.post(`/profiles/${profileId}/library`, { gameId })
  return data
}

export async function pedirCambiarEstado(profileId, gameId, estado) {
  const { data } = await api.patch(`/profiles/${profileId}/library/${gameId}`, { estado })
  return data
}

export async function pedirQuitarJuego(profileId, gameId) {
  await api.delete(`/profiles/${profileId}/library/${gameId}`)
}
