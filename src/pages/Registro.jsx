import { Link, useLocation } from 'react-router'
import FormularioAuth from '../components/FormularioAuth.jsx'
import TarjetaFormulario from '../components/TarjetaFormulario.jsx'
import { useAuth } from '../hooks/useAuth.js'

function Registro() {
  const { registrarse } = useAuth()
  const { state } = useLocation()

  return (
    <TarjetaFormulario titulo="Crear cuenta">
      <FormularioAuth textoBoton="Registrarme" alEnviar={registrarse} />
      <p>
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" state={state} className="enlace">
          Inicia sesión
        </Link>
      </p>
    </TarjetaFormulario>
  )
}

export default Registro
