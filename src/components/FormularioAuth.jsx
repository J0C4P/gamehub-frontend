import { useForm } from 'react-hook-form'

// Formulario compartido por login y registro
function FormularioAuth({ textoBoton, alEnviar }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  async function enviar(datos) {
    try {
      await alEnviar(datos)
    } catch (error) {
      const respuesta = error.response?.data
      // Errores por campo que devuelve el back en un 400
      Object.entries(respuesta?.errors ?? {}).forEach(([campo, message]) => {
        setError(campo, { message })
      })
      setError('root', { message: respuesta?.message ?? 'No se pudo conectar con el servidor' })
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        Email
        <input
          type="email"
          autoComplete="email"
          className="rounded border p-2"
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: { value: /^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/, message: 'Ingresa un email válido' },
          })}
        />
      </label>
      {errors.email && <p className="text-red-600">{errors.email.message}</p>}

      <label className="flex flex-col gap-1">
        Contraseña
        <input
          type="password"
          className="rounded border p-2"
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: { value: 8, message: 'Mínimo 8 caracteres' },
            maxLength: { value: 72, message: 'Máximo 72 caracteres' },
          })}
        />
      </label>
      {errors.password && <p className="text-red-600">{errors.password.message}</p>}

      {errors.root && <p role="alert" className="text-red-600">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="rounded border p-2 disabled:opacity-50">
        {isSubmitting ? 'Enviando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioAuth
