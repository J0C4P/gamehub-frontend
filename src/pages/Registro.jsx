import { Link, useLocation } from 'react-router'
import FormularioAuth from '../components/FormularioAuth.jsx'
import { useAuth } from '../hooks/useAuth.js'

function Registro() {
  const { registrarse } = useAuth()
  const { state } = useLocation()

  return (
    <>
      <h1 className="text-2xl font-bold">Crear cuenta</h1>
      <FormularioAuth textoBoton="Registrarme" alEnviar={registrarse} />
      <p>
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" state={state} className="underline">
          Inicia sesión
        </Link>
      </p>
    </>
  )
}

export default Registro
