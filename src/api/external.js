import api from './api.js'

export async function pedirBuscarExterno(q) {
  const { data } = await api.get('/external/games', { params: { q } })
  return data
}

export async function pedirImportarJuego(externalId) {
  const { data } = await api.post('/external/games/import', { externalId })
  return data
}
