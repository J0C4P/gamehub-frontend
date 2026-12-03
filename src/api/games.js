import api from './api.js'

export async function pedirCatalogo(profileId, filtros) {
  const { data } = await api.get(`/profiles/${profileId}/games`, { params: filtros })
  return data
}

export async function pedirDesarrolladores(profileId) {
  const { data } = await api.get(`/profiles/${profileId}/developers`)
  return data
}

export async function pedirJuego(profileId, gameId) {
  const { data } = await api.get(`/profiles/${profileId}/games/${gameId}`)
  return data
}

export async function pedirJuegosAdmin() {
  const { data } = await api.get('/games')
  return data
}

export async function pedirJuegoAdmin(gameId) {
  const { data } = await api.get(`/games/${gameId}`)
  return data
}

export async function pedirCrearJuego(datos) {
  const { data } = await api.post('/games', datos)
  return data
}

export async function pedirActualizarJuego(gameId, datos) {
  const { data } = await api.put(`/games/${gameId}`, datos)
  return data
}

export async function pedirEliminarJuego(gameId) {
  await api.delete(`/games/${gameId}`)
}
