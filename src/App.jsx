import BotonTema from './components/BotonTema.jsx'
import ErrorConReintento from './components/ErrorConReintento.jsx'
import { useAuth } from './hooks/useAuth.js'
import AppRouter from './routes/AppRouter.jsx'

// Contenedor común de todas las pantallas
function App() {
  const { sinConexion, reintentar } = useAuth()

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
        <BotonTema />
        {sinConexion ? (
          <ErrorConReintento mensaje="No se pudo conectar con el servidor" alReintentar={reintentar} />
        ) : (
          <AppRouter />
        )}
      </main>
    </div>
  )
}

export default App
