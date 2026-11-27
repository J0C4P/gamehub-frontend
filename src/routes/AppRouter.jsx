import { Route, Routes } from 'react-router'
import ProfileProvider from '../context/ProfileProvider.jsx'
import AdministrarPerfiles from '../pages/AdministrarPerfiles.jsx'
import EditarPerfil from '../pages/EditarPerfil.jsx'
import Inicio from '../pages/Inicio.jsx'
import Login from '../pages/Login.jsx'
import NoEncontrada from '../pages/NoEncontrada.jsx'
import NuevoPerfil from '../pages/NuevoPerfil.jsx'
import Registro from '../pages/Registro.jsx'
import SelectorPerfiles from '../pages/SelectorPerfiles.jsx'
import RutaConPerfil from './RutaConPerfil.jsx'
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
        <Route element={<ProfileProvider />}>
          <Route path="/perfiles" element={<SelectorPerfiles />} />
          <Route path="/perfiles/administrar" element={<AdministrarPerfiles />} />
          <Route path="/perfiles/nuevo" element={<NuevoPerfil />} />
          <Route path="/perfiles/:profileId/editar" element={<EditarPerfil />} />

          <Route element={<RutaConPerfil />}>
            <Route path="/" element={<Inicio />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NoEncontrada />} />
    </Routes>
  )
}

export default AppRouter
