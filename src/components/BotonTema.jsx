import { useEffect, useState } from 'react'
import { aplicarTema, guardarTema, temaInicial } from '../utils/tema.js'

function BotonTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    aplicarTema(tema)
  }, [tema])

  function cambiarTema() {
    const nuevo = tema === 'dark' ? 'light' : 'dark'
    guardarTema(nuevo)
    setTema(nuevo)
  }

  return (
    <button type="button" onClick={cambiarTema} className="boton boton-chico">
      {tema === 'dark' ? 'Tema claro' : 'Tema oscuro'}
    </button>
  )
}

export default BotonTema
