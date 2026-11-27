import axios from 'axios'

// Única instancia de Axios: la URL del back sale del archivo .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export default api
