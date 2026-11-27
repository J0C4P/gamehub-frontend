import api from './api.js'

export async function pedirPerfiles() {
  const { data } = await api.get('/profiles')
  return data
}

export async function pedirCrearPerfil(datos) {
  const { data } = await api.post('/profiles', datos)
  return data
}

export async function pedirActualizarPerfil(id, datos) {
  const { data } = await api.put(`/profiles/${id}`, datos)
  return data
}

export async function pedirEliminarPerfil(id) {
  await api.delete(`/profiles/${id}`)
}
