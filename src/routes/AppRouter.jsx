import { Route, Routes } from 'react-router'
import Inicio from '../pages/Inicio.jsx'
import Login from '../pages/Login.jsx'
import NoEncontrada from '../pages/NoEncontrada.jsx'
import Registro from '../pages/Registro.jsx'
import RutaPrivada from './RutaPrivada.jsx'
import RutaPublica from './RutaPublica.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route element={<RutaPublica />}>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Route>

      <Route element={<RutaPrivada />}>
        <Route path="/" element={<Inicio />} />
      </Route>

      <Route path="*" element={<NoEncontrada />} />
    </Routes>
  )
}

export default AppRouter
