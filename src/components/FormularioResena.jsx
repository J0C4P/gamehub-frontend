import { useForm } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import { HORAS_JUGADAS, PUNTUACIONES } from '../utils/resenas.js'
import Campo from './Campo.jsx'

function FormularioResena({ resena, conComentario, alEnviar, alCancelar }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      puntuacion: resena ? String(resena.puntuacion) : '',
      horasJugadas: resena?.horasJugadas ?? '',
      comentario: resena?.comentario ?? '',
    },
  })

  async function enviar({ puntuacion, horasJugadas, comentario }) {
    try {
      await alEnviar({
        puntuacion: Number(puntuacion),
        horasJugadas: horasJugadas || null,
        comentario: conComentario ? comentario.trim() : '',
      })
    } catch (error) {
      mostrarErroresServidor(error, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Campo etiqueta="Tu puntuación" error={errors.puntuacion}>
        <select className="campo" {...register('puntuacion', { required: 'Elige una puntuación' })}>
          <option value="">Elegir...</option>
          {PUNTUACIONES.map((valor) => (
            <option key={valor} value={valor}>
              {valor} de 5
            </option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Horas jugadas (opcional)" error={errors.horasJugadas}>
        <select className="campo" {...register('horasJugadas')}>
          <option value="">Sin indicar</option>
          {Object.entries(HORAS_JUGADAS).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </Campo>
      {conComentario && (
        <Campo etiqueta="Comentario (opcional)" error={errors.comentario} className="sm:col-span-2">
          <textarea
            rows="3"
            className="campo"
            {...register('comentario', { maxLength: { value: 500, message: 'Máximo 500 caracteres' } })}
          />
        </Campo>
      )}

      {errors.root && <p role="alert" className="alerta sm:col-span-2">{errors.root.message}</p>}

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="boton boton-primario">
          {isSubmitting ? 'Guardando...' : resena ? 'Guardar cambios' : 'Publicar reseña'}
        </button>
        {alCancelar && (
          <button type="button" onClick={alCancelar} className="boton">
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default FormularioResena
