import { Link, useNavigate } from 'react-router'
import FormularioPerfil from '../components/FormularioPerfil.jsx'
import { usePerfiles } from '../hooks/usePerfiles.js'

function NuevoPerfil() {
  const { crearPerfil } = usePerfiles()
  const navigate = useNavigate()

  async function guardar(datos) {
    await crearPerfil(datos)
    navigate('/perfiles')
  }

  return (
    <>
      <h1 className="titulo text-center">Nuevo perfil</h1>
      <FormularioPerfil textoBoton="Crear perfil" alEnviar={guardar} />
      <Link to="/perfiles" className="enlace self-center">
        Cancelar
      </Link>
    </>
  )
}

export default NuevoPerfil
