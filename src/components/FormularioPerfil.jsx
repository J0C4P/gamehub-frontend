import { useForm } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import { TIPOS_PERFIL } from '../utils/perfiles.js'
import Campo from './Campo.jsx'

// Formulario compartido para crear y editar un perfil
function FormularioPerfil({ perfil, textoBoton, alEnviar }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      nombre: perfil?.nombre ?? '',
      tipo: perfil?.tipo ?? '',
      avatar: perfil?.avatar ?? '',
    },
  })

  async function enviar(datos) {
    try {
      await alEnviar({ ...datos, avatar: datos.avatar.trim() })
    } catch (error) {
      mostrarErroresServidor(error, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="panel flex flex-col gap-4">
      <Campo etiqueta="Nombre" error={errors.nombre}>
        <input
          type="text"
          className="campo"
          {...register('nombre', {
            validate: (valor) => valor.trim() !== '' || 'El nombre es obligatorio',
            maxLength: { value: 30, message: 'Máximo 30 caracteres' },
          })}
        />
      </Campo>

      <Campo etiqueta="Tipo de perfil" error={errors.tipo}>
        <select className="campo" {...register('tipo', { required: 'Elige un tipo de perfil' })}>
          <option value="">Elegir...</option>
          {Object.entries(TIPOS_PERFIL).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </Campo>

      <Campo etiqueta="Avatar (opcional, dirección de una imagen)" error={errors.avatar}>
        <input
          type="url"
          className="campo"
          {...register('avatar', {
            validate: (valor) =>
              valor.trim() === '' ||
              /^https?:\/\/\S+$/.test(valor.trim()) ||
              'Debe empezar con http:// o https://',
          })}
        />
      </Campo>

      {errors.root && <p role="alert" className="alerta">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="boton boton-primario">
        {isSubmitting ? 'Guardando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioPerfil
