import { Outlet } from 'react-router'
import BotonTema from './BotonTema.jsx'
import Logo from './Logo.jsx'

function LayoutCentrado() {
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-borde bg-panel px-4 py-3 lg:px-8">
        <Logo />
        <BotonTema />
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-4 py-8">
        <Outlet />
      </main>
    </>
  )
}

export default LayoutCentrado
