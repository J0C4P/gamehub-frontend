import { Route, Routes } from 'react-router'
import LayoutCentrado from '../components/LayoutCentrado.jsx'
import LayoutPrincipal from '../components/LayoutPrincipal.jsx'
import ProfileProvider from '../context/ProfileProvider.jsx'
import AdministrarJuegos from '../pages/AdministrarJuegos.jsx'
import AdministrarPerfiles from '../pages/AdministrarPerfiles.jsx'
import Biblioteca from '../pages/Biblioteca.jsx'
import Catalogo from '../pages/Catalogo.jsx'
import DetalleJuego from '../pages/DetalleJuego.jsx'
import EditarJuego from '../pages/EditarJuego.jsx'
import EditarPerfil from '../pages/EditarPerfil.jsx'
import ImportarJuegos from '../pages/ImportarJuegos.jsx'
import Login from '../pages/Login.jsx'
import NoEncontrada from '../pages/NoEncontrada.jsx'
import NuevoJuego from '../pages/NuevoJuego.jsx'
import NuevoPerfil from '../pages/NuevoPerfil.jsx'
import Registro from '../pages/Registro.jsx'
import SelectorPerfiles from '../pages/SelectorPerfiles.jsx'
import RutaAdmin from './RutaAdmin.jsx'
import RutaConPerfil from './RutaConPerfil.jsx'
import RutaPrivada from './RutaPrivada.jsx'
import RutaPublica from './RutaPublica.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route element={<RutaPublica />}>
        <Route element={<LayoutCentrado />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>
      </Route>

      <Route element={<RutaPrivada />}>
        <Route element={<ProfileProvider />}>
          <Route element={<LayoutCentrado />}>
            <Route path="/perfiles" element={<SelectorPerfiles />} />
            <Route path="/perfiles/administrar" element={<AdministrarPerfiles />} />
            <Route path="/perfiles/nuevo" element={<NuevoPerfil />} />
            <Route path="/perfiles/:profileId/editar" element={<EditarPerfil />} />
          </Route>

          <Route element={<LayoutPrincipal />}>
            <Route element={<RutaConPerfil />}>
              <Route path="/" element={<Catalogo />} />
              <Route path="/juegos/:gameId" element={<DetalleJuego />} />
              <Route path="/biblioteca" element={<Biblioteca />} />
            </Route>

            <Route element={<RutaAdmin />}>
              <Route path="/admin/juegos" element={<AdministrarJuegos />} />
              <Route path="/admin/juegos/nuevo" element={<NuevoJuego />} />
              <Route path="/admin/juegos/importar" element={<ImportarJuegos />} />
              <Route path="/admin/juegos/:gameId/editar" element={<EditarJuego />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route element={<LayoutCentrado />}>
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
