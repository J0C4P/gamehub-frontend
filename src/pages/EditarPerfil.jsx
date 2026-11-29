import { Link, useNavigate, useParams } from 'react-router'
import FormularioPerfil from '../components/FormularioPerfil.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'

function EditarPerfil() {
  // Ruta dinámica: el id sale de la URL
  const { profileId } = useParams()
  const { perfiles, actualizarPerfil } = usePerfiles()
  const navigate = useNavigate()
  const perfil = perfiles.find((p) => p.id === profileId)

  async function guardar(datos) {
    await actualizarPerfil(profileId, datos)
    navigate('/perfiles/administrar')
  }

  return (
    <>
      <h1 className="titulo text-center">Editar perfil</h1>
      {perfil ? (
        <FormularioPerfil key={perfil.id} perfil={perfil} textoBoton="Guardar cambios" alEnviar={guardar} />
      ) : (
        <p className="vacio">Perfil no encontrado.</p>
      )}
      <Link to="/perfiles/administrar" className="enlace self-center">
        Volver
      </Link>
    </>
  )
}

export default EditarPerfil
