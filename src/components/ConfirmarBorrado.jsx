function ConfirmarBorrado({ pregunta, ocupado, alConfirmar, alCancelar }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-2 border-borde bg-peligro p-3 text-white">
      <span className="flex-1 font-mono text-sm font-semibold tracking-wide uppercase">{pregunta}</span>
      <button type="button" disabled={ocupado} onClick={alConfirmar} className="boton boton-chico boton-peligro border-white">
        Sí, borrar
      </button>
      <button type="button" onClick={alCancelar} className="boton boton-chico">
        Cancelar
      </button>
    </div>
  )
}

export default ConfirmarBorrado
