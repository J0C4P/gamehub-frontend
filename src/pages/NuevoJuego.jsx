import { Link, useNavigate } from 'react-router'
import { pedirCrearJuego } from '../api/games.js'
import Encabezado from '../components/Encabezado.jsx'
import FormularioJuego from '../components/FormularioJuego.jsx'

function NuevoJuego() {
  const navigate = useNavigate()

  async function guardar(datos) {
    await pedirCrearJuego(datos)
    navigate('/admin/juegos')
  }

  return (
    <>
      <Encabezado titulo="Nuevo juego">
        <Link to="/admin/juegos" className="boton">
          Cancelar
        </Link>
      </Encabezado>
      <FormularioJuego textoBoton="Crear juego" alEnviar={guardar} />
    </>
  )
}

export default NuevoJuego
