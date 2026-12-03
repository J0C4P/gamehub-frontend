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

function IconoOrden({ ascendente }) {
  const anchos = ascendente ? [6, 11, 16] : [16, 11, 6]
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5" fill="currentColor">
      {anchos.map((ancho, i) => (
        <rect key={ancho} y={2 + i * 5} width={ancho} height="2" />
      ))}
    </svg>
  )
}

function FiltrosCatalogo({ valores, desarrolladores = [], alBuscar }) {
  const opciones = [...new Set([...desarrolladores, valores.desarrollador].filter(Boolean))]
  const [abiertos, setAbiertos] = useState(false)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: { ...SIN_FILTROS, ...valores } })

  const ascendente = valores.order !== 'desc'
  const textoOrden = ascendente ? 'Orden ascendente' : 'Orden descendente'

  function invertirOrden() {
    setValue('order', ascendente ? 'desc' : 'asc')
    handleSubmit(enviar)()
  }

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
        className={`grid-cols-2 gap-3 sm:grid lg:flex lg:flex-col ${abiertos ? 'grid' : 'hidden'}`}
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
        <Campo etiqueta="Multijugador">
          <select className="campo" {...register('multiplayer')}>
            <option value="">Indistinto</option>
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>
        </Campo>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="rotulo">Años</span>
          <div className="flex items-center gap-1">
            <input
              type="number"
              aria-label="Año desde"
              placeholder="Desde"
              className="campo px-2"
              {...register('anioMin', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
            />
            <span aria-hidden="true" className="rotulo">–</span>
            <input
              type="number"
              aria-label="Año hasta"
              placeholder="Hasta"
              className="campo px-2"
              {...register('anioMax', { validate: enRango(ANIO_MINIMO, ANIO_MAXIMO) })}
            />
          </div>
          {(errors.anioMin || errors.anioMax) && (
            <p className="error">{(errors.anioMin ?? errors.anioMax).message}</p>
          )}
        </div>
        <Campo etiqueta="Puntuación mínima" error={errors.puntuacionMin}>
          <input
            type="number"
            step="0.1"
            className="campo"
            {...register('puntuacionMin', { validate: enRango(0, 10) })}
          />
        </Campo>
        <div className="col-span-2 flex items-end gap-2">
          <Campo etiqueta="Ordenar por" className="flex-1">
            <select className="campo" {...register('sort')}>
              {Object.entries(ORDENES).map(([valor, texto]) => (
                <option key={valor} value={valor}>
                  {texto}
                </option>
              ))}
            </select>
          </Campo>
          <input type="hidden" {...register('order')} />
          <button
            type="button"
            onClick={invertirOrden}
            title={textoOrden}
            aria-label={textoOrden}
            className="boton size-10 shrink-0 p-0"
          >
            <IconoOrden ascendente={ascendente} />
          </button>
        </div>
        <div className="col-span-2 flex flex-wrap items-end justify-end gap-3">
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
