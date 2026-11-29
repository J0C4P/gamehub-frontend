import { useForm } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import Campo from './Campo.jsx'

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
      mostrarErroresServidor(error, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-4">
      <Campo etiqueta="Email" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          className="campo"
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: { value: /^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/, message: 'Ingresa un email válido' },
          })}
        />
      </Campo>

      <Campo etiqueta="Contraseña" error={errors.password}>
        <input
          type="password"
          className="campo"
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: { value: 8, message: 'Mínimo 8 caracteres' },
            maxLength: { value: 72, message: 'Máximo 72 caracteres' },
          })}
        />
      </Campo>

      {errors.root && <p role="alert" className="alerta">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="boton boton-primario">
        {isSubmitting ? 'Enviando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioAuth
