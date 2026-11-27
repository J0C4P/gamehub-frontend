export function mensajeDeError(error) {
  return error.response?.data?.message ?? 'No se pudo conectar con el servidor'
}

// Muestra en un formulario de react-hook-form los errores que devuelve el back
export function mostrarErroresServidor(error, setError) {
  const respuesta = error.response?.data

  // Errores por campo (respuesta 400)
  Object.entries(respuesta?.errors ?? {}).forEach(([campo, message]) => {
    setError(campo, { message })
  })

  setError('root', { message: mensajeDeError(error) })
}
