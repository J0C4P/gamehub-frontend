import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import { prepararAvatar, TIPOS_IMAGEN } from '../utils/imagenes.js'
import { TIPOS_PERFIL } from '../utils/perfiles.js'
import Campo from './Campo.jsx'

// Formulario compartido para crear y editar un perfil
function FormularioPerfil({ perfil, textoBoton, alEnviar }) {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      nombre: perfil?.nombre ?? '',
      tipo: perfil?.tipo ?? '',
      avatar: perfil?.avatar ?? '',
    },
  })

  // El avatar no sale de un campo de texto: se carga a mano desde el archivo
  const avatar = useWatch({ control, name: 'avatar' })
  const [procesando, setProcesando] = useState(false)
  const [errorImagen, setErrorImagen] = useState('')

  function cambiarAvatar(valor) {
    setErrorImagen('')
    clearErrors('avatar')
    setValue('avatar', valor)
  }

  async function elegirArchivo(evento) {
    const input = evento.target
    const archivo = input.files[0]
    if (!archivo) return

    setProcesando(true)
    try {
      cambiarAvatar(await prepararAvatar(archivo))
    } catch (error) {
      setErrorImagen(error.message)
    } finally {
      // Permite volver a elegir el mismo archivo
      input.value = ''
      setProcesando(false)
    }
  }

  async function enviar(datos) {
    try {
      await alEnviar(datos)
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

      <div className="flex flex-col gap-2">
        <Campo
          etiqueta="Avatar (opcional, JPG, PNG o WEBP)"
          error={errorImagen ? { message: errorImagen } : errors.avatar}
        >
          <input type="file" accept={TIPOS_IMAGEN.join(',')} onChange={elegirArchivo} className="campo" />
        </Campo>

        {avatar && (
          <div className="flex items-center gap-3">
            <img src={avatar} alt="Vista previa del avatar" className="size-20 border-2 border-borde object-cover" />
            <button type="button" onClick={() => cambiarAvatar('')} className="boton boton-chico">
              Quitar imagen
            </button>
          </div>
        )}
      </div>

      {errors.root && <p role="alert" className="alerta">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting || procesando} className="boton boton-primario">
        {isSubmitting ? 'Guardando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioPerfil
