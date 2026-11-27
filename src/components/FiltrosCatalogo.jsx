import { useForm } from 'react-hook-form'
import { ANIO_MAXIMO, ANIO_MINIMO, GENEROS, ORDENES, PLATAFORMAS } from '../utils/juegos.js'
import Campo from './Campo.jsx'

const SIN_FILTROS = {
  q: '',
  genero: '',
  plataforma: '',
  anioMin: '',
  anioMax: '',
  puntuacionMin: '',
  multiplayer: '',
  sort: 'titulo',
  order: 'asc',
}

const claseCampo = 'rounded border bg-white p-2 dark:bg-slate-950'

const enRango = (minimo, maximo) => (valor) =>
  valor === '' ||
  (Number(valor) >= minimo && Number(valor) <= maximo) ||
  `Entre ${minimo} y ${maximo}`

function FiltrosCatalogo({ valores, alBuscar }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { ...SIN_FILTROS, ...valores } })

  function enviar(datos) {
    const elegidos = Object.entries(datos)
      .map(([nombre, valor]) => [nombre, valor.trim()])
      .filter(([nombre, valor]) => valor !== '' && valor !== SIN_FILTROS[nombre])
    alBuscar(Object.fromEntries(elegidos))
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Campo etiqueta="Título">
        <input type="search" className={claseCampo} {...register('q')} />
      </Campo>
      <Campo etiqueta="Género">
        <select className={claseCampo} {...register('genero')}>
          <option value="">Todos</option>
          {GENEROS.map((genero) => (
            <option key={genero}>{genero}</option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Plataforma">
        <select className={claseCampo} {...register('plataforma')}>
          <option value="">Todas</option>
          {PLATAFORMAS.map((plataforma) => (
            <option key={plataforma}>{plataforma}</option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Año desde" error={errors.anioMin}>
        <input
          type="number"
          className={claseCampo}
          {...register('anioMin', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
        />
      </Campo>
      <Campo etiqueta="Año hasta" error={errors.anioMax}>
        <input
          type="number"
          className={claseCampo}
          {...register('anioMax', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
        />
      </Campo>
      <Campo etiqueta="Puntuación mínima" error={errors.puntuacionMin}>
        <input
          type="number"
          step="0.1"
          className={claseCampo}
          {...register('puntuacionMin', { validate: enRango(0, 10) })}
        />
      </Campo>
      <Campo etiqueta="Multijugador">
        <select className={claseCampo} {...register('multiplayer')}>
          <option value="">Indistinto</option>
          <option value="true">Sí</option>
          <option value="false">No</option>
        </select>
      </Campo>
      <Campo etiqueta="Ordenar por">
        <select className={claseCampo} {...register('sort')}>
          {Object.entries(ORDENES).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Dirección">
        <select className={claseCampo} {...register('order')}>
          <option value="asc">Ascendente</option>
          <option value="desc">Descendente</option>
        </select>
      </Campo>
      <button type="submit" className="rounded border p-2">
        Buscar
      </button>
      <button type="button" onClick={() => alBuscar({})} className="rounded border p-2">
        Limpiar
      </button>
    </form>
  )
}

export default FiltrosCatalogo
