import api from './api.js'

// Cada función devuelve directamente los datos de la respuesta
export async function pedirRegistro(datos) {
  const { data } = await api.post('/auth/register', datos)
  return data
}

export async function pedirLogin(datos) {
  const { data } = await api.post('/auth/login', datos)
  return data
}

export async function pedirUsuarioActual() {
  const { data } = await api.get('/auth/me')
  return data.user
}
