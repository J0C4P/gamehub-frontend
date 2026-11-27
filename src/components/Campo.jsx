function Campo({ etiqueta, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex flex-col gap-1">
        {etiqueta}
        {children}
      </label>
      {error && <p className="text-red-600">{error.message}</p>}
    </div>
  )
}

export default Campo
