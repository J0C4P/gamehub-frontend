import { useForm, useWatch } from 'react-hook-form'
import { mostrarErroresServidor } from '../utils/erroresServidor.js'
import {
  ANIO_MAXIMO,
  ANIO_MINIMO,
  CLASIFICACIONES,
  GENEROS,
  PLATAFORMAS,
} from '../utils/juegos.js'
import Campo from './Campo.jsx'

const conValorActual = (opciones, actual) =>
  !actual || opciones.includes(actual) ? opciones : [...opciones, actual]

const aNumero = (valor) => (valor === '' ? null : Number(valor))

function FormularioJuego({ juego, textoBoton, alEnviar }) {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      titulo: juego?.titulo ?? '',
      genero: juego?.genero ?? '',
      plataforma: juego?.plataforma ?? '',
      desarrollador: juego?.desarrollador ?? '',
      anioSalida: juego?.anioSalida ?? '',
      puntuacion: juego?.puntuacion ?? '',
      imagen: juego?.imagen ?? '',
      descripcion: juego?.descripcion ?? '',
      multiplayer: juego?.multiplayer ?? false,
      servidoresActivos: juego?.servidoresActivos ?? false,
      esrb: juego?.esrb ?? '',
    },
  })
  const multiplayer = useWatch({ control, name: 'multiplayer' })

  async function enviar(datos) {
    try {
      await alEnviar({
        ...datos,
        imagen: datos.imagen.trim(),
        anioSalida: aNumero(datos.anioSalida),
        puntuacion: aNumero(datos.puntuacion),
        servidoresActivos: datos.multiplayer && datos.servidoresActivos,
        esrb: datos.esrb || null,
      })
    } catch (error) {
      mostrarErroresServidor(error, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="panel mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
      <Campo etiqueta="Título" error={errors.titulo} className="sm:col-span-2">
        <input
          className="campo"
          {...register('titulo', {
            validate: (valor) => valor.trim().length >= 2 || 'Mínimo 2 caracteres',
            maxLength: { value: 100, message: 'Máximo 100 caracteres' },
          })}
        />
      </Campo>
      <Campo etiqueta="Género" error={errors.genero}>
        <select className="campo" {...register('genero', { required: 'Elige un género' })}>
          <option value="">Elegir...</option>
          {conValorActual(GENEROS, juego?.genero).map((genero) => (
            <option key={genero}>{genero}</option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Plataforma" error={errors.plataforma}>
        <select className="campo" {...register('plataforma', { required: 'Elige una plataforma' })}>
          <option value="">Elegir...</option>
          {conValorActual(PLATAFORMAS, juego?.plataforma).map((plataforma) => (
            <option key={plataforma}>{plataforma}</option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Desarrollador" error={errors.desarrollador}>
        <input
          className="campo"
          {...register('desarrollador', { maxLength: { value: 100, message: 'Máximo 100 caracteres' } })}
        />
      </Campo>
      <Campo etiqueta="Año de salida" error={errors.anioSalida}>
        <input
          type="number"
          className="campo"
          {...register('anioSalida', {
            validate: (valor) =>
              valor === '' ||
              (Number.isInteger(Number(valor)) && valor >= ANIO_MINIMO && valor <= ANIO_MAXIMO) ||
              `Entre ${ANIO_MINIMO} y ${ANIO_MAXIMO}`,
          })}
        />
      </Campo>
      <Campo etiqueta="Puntuación (0 a 10)" error={errors.puntuacion}>
        <input
          type="number"
          step="0.1"
          className="campo"
          {...register('puntuacion', {
            validate: (valor) => valor === '' || (valor >= 0 && valor <= 10) || 'Entre 0 y 10',
          })}
        />
      </Campo>
      <Campo etiqueta="Imagen (dirección)" error={errors.imagen} className="sm:col-span-2">
        <input
          type="url"
          className="campo"
          {...register('imagen', {
            validate: (valor) =>
              valor.trim() === '' ||
              /^https?:\/\/\S+$/.test(valor.trim()) ||
              'Debe empezar con http:// o https://',
          })}
        />
      </Campo>
      <Campo etiqueta="Descripción" error={errors.descripcion} className="sm:col-span-2">
        <textarea
          rows="4"
          className="campo"
          {...register('descripcion', { maxLength: { value: 2000, message: 'Máximo 2000 caracteres' } })}
        />
      </Campo>
      <Campo etiqueta="Clasificación ESRB" error={errors.esrb}>
        <select className="campo" {...register('esrb')}>
          <option value="">Sin clasificar</option>
          {Object.entries(CLASIFICACIONES).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </Campo>
      <label className="rotulo flex items-center gap-2">
        <input type="checkbox" {...register('multiplayer')} />
        Multijugador
      </label>
      {multiplayer && (
        <label className="rotulo flex items-center gap-2">
          <input type="checkbox" {...register('servidoresActivos')} />
          Servidores activos
        </label>
      )}

      {errors.root && <p role="alert" className="alerta sm:col-span-2">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="boton boton-primario sm:col-span-2">
        {isSubmitting ? 'Guardando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioJuego
