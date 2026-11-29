function Encabezado({ titulo, detalle, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-borde pb-4">
      <div className="flex min-w-0 flex-col items-start gap-2">
        {detalle && <p className="chip">{detalle}</p>}
        <h1 className="titulo">{titulo}</h1>
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </header>
  )
}

export default Encabezado
