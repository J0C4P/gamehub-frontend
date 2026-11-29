// Imagen del perfil o, si no tiene, la inicial del nombre
function AvatarPerfil({ perfil, className = 'size-10' }) {
  if (perfil.avatar) {
    return <img src={perfil.avatar} alt="" className={`shrink-0 border-2 border-borde object-cover ${className}`} />
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center border-2 border-borde bg-acento font-bold text-white ${className}`}
    >
      {perfil.nombre[0].toUpperCase()}
    </span>
  )
}

export default AvatarPerfil
