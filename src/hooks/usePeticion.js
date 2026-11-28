import { useEffect, useState } from 'react'

export function usePeticion(pedir) {
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    let vigente = true
    pedir()
      .then((datos) => vigente && setResultado({ pedir, intento, datos }))
      .catch((error) => vigente && setResultado({ pedir, intento, error }))
    return () => {
      vigente = false
    }
  }, [pedir, intento])

  const listo = resultado !== null && resultado.pedir === pedir && resultado.intento === intento

  function actualizarDatos(cambiar) {
    setResultado((previo) => ({ ...previo, datos: cambiar(previo.datos) }))
  }

  return {
    cargando: !listo,
    datos: listo ? resultado.datos : undefined,
    error: listo ? resultado.error : undefined,
    reintentar: () => setIntento((n) => n + 1),
    actualizarDatos,
  }
}
