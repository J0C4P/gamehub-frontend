import { Link, useNavigate } from 'react-router'
import { pedirCrearJuego } from '../api/games.js'
import FormularioJuego from '../components/FormularioJuego.jsx'

function NuevoJuego() {
  const navigate = useNavigate()

  async function guardar(datos) {
    await pedirCrearJuego(datos)
    navigate('/admin/juegos')
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Nuevo juego</h1>
      <FormularioJuego textoBoton="Crear juego" alEnviar={guardar} />
      <Link to="/admin/juegos" className="underline">
        Cancelar
      </Link>
    </>
  )
}

export default NuevoJuego
