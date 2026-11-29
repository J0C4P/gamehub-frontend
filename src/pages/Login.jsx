import { Link, useLocation } from 'react-router'
import FormularioAuth from '../components/FormularioAuth.jsx'
import TarjetaFormulario from '../components/TarjetaFormulario.jsx'
import { useAuth } from '../hooks/useAuth.js'

function Login() {
  const { iniciarSesion } = useAuth()
  const { state } = useLocation()

  return (
    <TarjetaFormulario titulo="Iniciar sesión">
      <FormularioAuth textoBoton="Entrar" alEnviar={iniciarSesion} />
      <p>
        ¿No tienes cuenta?{' '}
        <Link to="/registro" state={state} className="enlace">
          Regístrate
        </Link>
      </p>
    </TarjetaFormulario>
  )
}

export default Login
