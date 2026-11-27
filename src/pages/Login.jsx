import { Link, useLocation } from 'react-router'
import FormularioAuth from '../components/FormularioAuth.jsx'
import { useAuth } from '../hooks/useAuth.js'

function Login() {
  const { iniciarSesion } = useAuth()
  const { state } = useLocation()

  return (
    <>
      <h1 className="text-2xl font-bold">Iniciar sesión</h1>
      <FormularioAuth textoBoton="Entrar" alEnviar={iniciarSesion} />
      <p>
        ¿No tienes cuenta?{' '}
        <Link to="/registro" state={state} className="underline">
          Regístrate
        </Link>
      </p>
    </>
  )
}

export default Login
