function Campo({ etiqueta, error, className = '', children }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className}`}>
      <label className="flex flex-col gap-1">
        <span className="rotulo">{etiqueta}</span>
        {children}
      </label>
      {error && <p className="error">{error.message}</p>}
    </div>
  )
}

export default Campo
