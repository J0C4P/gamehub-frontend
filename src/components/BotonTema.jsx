import { useEffect, useState } from 'react'

const CLAVE_TEMA = 'gamehub_tema'

function temaInicial() {
  const guardado = localStorage.getItem(CLAVE_TEMA)
  if (guardado) return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function BotonTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
  }, [tema])

  function cambiarTema() {
    const nuevo = tema === 'dark' ? 'light' : 'dark'
    localStorage.setItem(CLAVE_TEMA, nuevo)
    setTema(nuevo)
  }

  return (
    <button type="button" onClick={cambiarTema} className="self-end rounded border p-2">
      {tema === 'dark' ? 'Tema claro' : 'Tema oscuro'}
    </button>
  )
}

export default BotonTema
