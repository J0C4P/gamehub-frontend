// Imagen del perfil o, si no tiene, la inicial del nombre
function AvatarPerfil({ perfil }) {
  if (perfil.avatar) {
    return <img src={perfil.avatar} alt="" className="size-10 rounded-full object-cover" />
  }

  return (
    <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full border">
      {perfil.nombre[0].toUpperCase()}
    </span>
  )
}

export default AvatarPerfil
