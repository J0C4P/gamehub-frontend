import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ANIO_MAXIMO, ANIO_MINIMO, GENEROS, ORDENES, PLATAFORMAS } from '../utils/juegos.js'
import Campo from './Campo.jsx'

const SIN_FILTROS = {
  q: '',
  genero: '',
  plataforma: '',
  desarrollador: '',
  anioMin: '',
  anioMax: '',
  puntuacionMin: '',
  multiplayer: '',
  sort: 'titulo',
  order: 'asc',
}

const enRango = (minimo, maximo) => (valor) =>
  valor === '' ||
  (Number(valor) >= minimo && Number(valor) <= maximo) ||
  `Entre ${minimo} y ${maximo}`

function FiltrosCatalogo({ valores, desarrolladores = [], alBuscar }) {
  const opciones = [...new Set([...desarrolladores, valores.desarrollador].filter(Boolean))]
  const [abiertos, setAbiertos] = useState(false)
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
    <div className="panel flex flex-col gap-4">
      <button
        type="button"
        aria-expanded={abiertos}
        onClick={() => setAbiertos(!abiertos)}
        className="boton sm:hidden"
      >
        {abiertos ? 'Ocultar filtros' : 'Mostrar filtros'}
      </button>
      <form
        onSubmit={handleSubmit(enviar)}
        noValidate
        className={`grid-cols-2 gap-4 sm:grid lg:grid-cols-4 ${abiertos ? 'grid' : 'hidden'}`}
      >
        <Campo etiqueta="Título" className="col-span-2">
          <input type="search" className="campo" {...register('q')} />
        </Campo>
        <Campo etiqueta="Género">
          <select className="campo" {...register('genero')}>
            <option value="">Todos</option>
            {GENEROS.map((genero) => (
              <option key={genero}>{genero}</option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Plataforma">
          <select className="campo" {...register('plataforma')}>
            <option value="">Todas</option>
            {PLATAFORMAS.map((plataforma) => (
              <option key={plataforma}>{plataforma}</option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Desarrollador">
          <select className="campo" {...register('desarrollador')}>
            <option value="">Todos</option>
            {opciones.map((nombre) => (
              <option key={nombre}>{nombre}</option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Año desde" error={errors.anioMin}>
          <input
            type="number"
            className="campo"
            {...register('anioMin', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
          />
        </Campo>
        <Campo etiqueta="Año hasta" error={errors.anioMax}>
          <input
            type="number"
            className="campo"
            {...register('anioMax', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
          />
        </Campo>
        <Campo etiqueta="Puntuación mínima" error={errors.puntuacionMin}>
          <input
            type="number"
            step="0.1"
            className="campo"
            {...register('puntuacionMin', { validate: enRango(0, 10) })}
          />
        </Campo>
        <Campo etiqueta="Multijugador">
          <select className="campo" {...register('multiplayer')}>
            <option value="">Indistinto</option>
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>
        </Campo>
        <Campo etiqueta="Ordenar por">
          <select className="campo" {...register('sort')}>
            {Object.entries(ORDENES).map(([valor, texto]) => (
              <option key={valor} value={valor}>
                {texto}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Dirección">
          <select className="campo" {...register('order')}>
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
        </Campo>
        <div className="col-span-2 flex flex-wrap items-end justify-end gap-3 lg:col-span-1">
          <button type="submit" className="boton boton-primario flex-1">
            Buscar
          </button>
          <button type="button" onClick={() => alBuscar({})} className="boton flex-1">
            Limpiar
          </button>
        </div>
      </form>
    </div>
  )
}

export default FiltrosCatalogo
