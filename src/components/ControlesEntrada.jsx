import { ESTADOS } from '../utils/biblioteca.js'

function ControlesEntrada({ entrada, guardando, alCambiar, alQuitar }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <label className="flex flex-1 flex-col gap-1">
        <span className="rotulo">Estado</span>
        <select
          value={entrada.estado}
          disabled={guardando}
          onChange={(e) => alCambiar(entrada.juego.id, e.target.value)}
          className="campo"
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
        className="boton text-error"
      >
        Quitar
      </button>
    </div>
  )
}

export default ControlesEntrada
