import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { pedirActualizarJuego, pedirJuegoAdmin } from '../api/games.js'
import Encabezado from '../components/Encabezado.jsx'
import ErrorConReintento from '../components/ErrorConReintento.jsx'
import FormularioJuego from '../components/FormularioJuego.jsx'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'

function EditarJuego() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const pedir = useCallback(() => pedirJuegoAdmin(gameId), [gameId])
  const { cargando, datos: juego, error, reintentar } = usePeticion(pedir)

  async function guardar(datos) {
    await pedirActualizarJuego(gameId, datos)
    navigate('/admin/juegos')
  }

  return (
    <>
      <Encabezado titulo="Editar juego">
        <Link to="/admin/juegos" className="boton">
          Volver
        </Link>
      </Encabezado>
      {cargando && <p className="rotulo">Cargando juego...</p>}
      {error && <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />}
      {juego && (
        <FormularioJuego key={juego.id} juego={juego} textoBoton="Guardar cambios" alEnviar={guardar} />
      )}
    </>
  )
}

export default EditarJuego
