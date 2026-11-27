import { useEffect, useState } from 'react'
import api from './api/api.js'

// Pantalla provisoria para comprobar la conexión con el back
function App() {
  const [mensaje, setMensaje] = useState('Conectando con la API...')

  useEffect(() => {
    api
      .get('/health')
      .then((respuesta) => setMensaje(respuesta.data.message))
      .catch(() => setMensaje('No se pudo conectar con la API'))
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-4xl font-bold">Game Hub</h1>
      <p>{mensaje}</p>
    </main>
  )
}

export default App
