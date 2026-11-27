import { useForm } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import { TIPOS_PERFIL } from '../utils/perfiles.js'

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
    <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        Nombre
        <input
          type="text"
          className="rounded border p-2"
          {...register('nombre', {
            validate: (valor) => valor.trim() !== '' || 'El nombre es obligatorio',
            maxLength: { value: 30, message: 'Máximo 30 caracteres' },
          })}
        />
      </label>
      {errors.nombre && <p className="text-red-600">{errors.nombre.message}</p>}

      <label className="flex flex-col gap-1">
        Tipo de perfil
        <select
          className="rounded border bg-white p-2 dark:bg-slate-950"
          {...register('tipo', { required: 'Elige un tipo de perfil' })}
        >
          <option value="">Elegir...</option>
          {Object.entries(TIPOS_PERFIL).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </label>
      {errors.tipo && <p className="text-red-600">{errors.tipo.message}</p>}

      <label className="flex flex-col gap-1">
        Avatar (opcional, dirección de una imagen)
        <input
          type="url"
          className="rounded border p-2"
          {...register('avatar', {
            validate: (valor) =>
              valor.trim() === '' ||
              /^https?:\/\/\S+$/.test(valor.trim()) ||
              'Debe empezar con http:// o https://',
          })}
        />
      </label>
      {errors.avatar && <p className="text-red-600">{errors.avatar.message}</p>}

      {errors.root && <p role="alert" className="text-red-600">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="rounded border p-2 disabled:opacity-50">
        {isSubmitting ? 'Guardando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioPerfil
