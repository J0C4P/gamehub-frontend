function TarjetaFormulario({ titulo, children }) {
  return (
    <section className="tarjeta">
      <p className="barra">Game Hub</p>
      <div className="flex flex-col gap-5 p-5 sm:p-8">
        <h1 className="titulo">{titulo}</h1>
        {children}
      </div>
    </section>
  )
}

export default TarjetaFormulario
