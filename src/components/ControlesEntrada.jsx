import { ESTADOS } from '../utils/biblioteca.js'

function ControlesEntrada({ entrada, guardando, alCambiar, alQuitar }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2">
        Estado
        <select
          value={entrada.estado}
          disabled={guardando}
          onChange={(e) => alCambiar(entrada.juego.id, e.target.value)}
          className="rounded border bg-white p-2 dark:bg-slate-950"
        >
          {Object.entries(ESTADOS).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        disabled={guardando}
        onClick={() => alQuitar(entrada.juego.id)}
        className="underline"
      >
        Quitar
      </button>
    </div>
  )
}

export default ControlesEntrada
