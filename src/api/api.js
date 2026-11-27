import axios from 'axios'

export const CLAVE_TOKEN = 'gamehub_token'

// Única instancia de Axios: la URL del back sale del archivo .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Antes de cada petición agrega el token, si hay una sesión guardada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(CLAVE_TOKEN)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
