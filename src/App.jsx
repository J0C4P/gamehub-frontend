import AppRouter from './routes/AppRouter.jsx'

// Contenedor común de todas las pantallas
function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto flex max-w-sm flex-col gap-4 p-4">
        <AppRouter />
      </main>
    </div>
  )
}

export default App
