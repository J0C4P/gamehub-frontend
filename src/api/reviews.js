import api from './api.js'

export async function pedirResenas(profileId, gameId) {
  const { data } = await api.get(`/profiles/${profileId}/games/${gameId}/reviews`)
  return data
}

export async function pedirCrearResena(profileId, gameId, datos) {
  await api.post(`/profiles/${profileId}/games/${gameId}/review`, datos)
}

export async function pedirActualizarResena(profileId, gameId, datos) {
  await api.put(`/profiles/${profileId}/games/${gameId}/review`, datos)
}

export async function pedirEliminarResena(profileId, gameId) {
  await api.delete(`/profiles/${profileId}/games/${gameId}/review`)
}

export async function pedirModerarResena(reviewId) {
  await api.delete(`/reviews/${reviewId}`)
}
