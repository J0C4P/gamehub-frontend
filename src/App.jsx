import ErrorConReintento from './components/ErrorConReintento.jsx'
import { useAuth } from './hooks/useAuth.js'
import AppRouter from './routes/AppRouter.jsx'

// Contenedor común de todas las pantallas
function App() {
  const { sinConexion, reintentar } = useAuth()

  return (
    <div className="flex min-h-screen flex-col">
      {sinConexion ? (
        <ErrorConReintento mensaje="No se pudo conectar con el servidor" alReintentar={reintentar} />
      ) : (
        <AppRouter />
      )}
    </div>
  )
}

export default App
