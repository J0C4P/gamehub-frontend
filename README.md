# Game Hub: frontend

**Game Hub** permite explorar un catálogo de videojuegos y armar una biblioteca personal. Cada cuenta tiene hasta 5 perfiles (como en Netflix), y cada perfil ve solo los juegos aptos para su edad.

Trabajo práctico final fullstack MERN.

Backend: https://github.com/J0C4P/gamehub-backend

Aplicación publicada: https://harmonious-bavarois-3f0a56.netlify.app/

API publicada: https://gamehub-backend-nmn1.onrender.com/api/health (en el plan gratuito, la primera petición puede tardar cerca de un minuto).

## Funcionalidades

- Registro e inicio de sesión con token JWT.
- Selector y administración de perfiles: infantil, adolescente o adulto.
- Catálogo con filtros y orden, guardados en la dirección de la página; en pantallas grandes, en un panel lateral.
- Agregar juegos a la biblioteca desde el catálogo.
- Detalle de cada juego.
- Reseñas por perfil con puntuación, horas jugadas y comentario; el administrador puede borrarlas.
- Filtro del catálogo por desarrollador.
- Biblioteca por perfil con estados: quiero jugarlo, jugando y completado.
- Contenido restringido según el tipo de perfil.
- Panel de administración para crear, editar, borrar e importar juegos desde RAWG.
- Tema claro y oscuro.
- Diseño responsive.
- Imagen propia para los juegos sin portada y página de dirección no encontrada.

## Tecnologías

- React 19 y Vite
- Tailwind CSS 4
- React Router (`react-router`)
- Axios
- react-hook-form

## Requisitos

- Node.js 22 o superior
- pnpm
- El [backend](https://github.com/J0C4P/gamehub-backend) en funcionamiento

## Instalación

1. Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/J0C4P/TpFinal.git gamehub-frontend
cd gamehub-frontend
pnpm install
```

2. Crear el archivo `.env` a partir del ejemplo:

```bash
cp .env.example .env
```

3. Completar la dirección de la API:

```
VITE_API_URL=http://localhost:3000/api
```

4. Levantar la aplicación:

```bash
pnpm dev
```

Se abre en `http://localhost:5173`.

Para usar las funciones de administrador, registrar una cuenta y convertirla con el comando `pnpm hacer-admin` del backend.

## Comandos

- `pnpm dev`: servidor de desarrollo.
- `pnpm build`: genera la versión de producción en `dist`.
- `pnpm preview`: sirve esa versión localmente.
- `pnpm lint`: revisa el código.

## Rutas

### Sin sesión

- `/login`: iniciar sesión.
- `/registro`: crear una cuenta.

### Con sesión

- `/perfiles`: selector de perfiles.
- `/perfiles/administrar`: lista para editar o borrar.
- `/perfiles/nuevo`: crear un perfil.
- `/perfiles/:profileId/editar`: editar un perfil.

### Con un perfil elegido

- `/`: catálogo.
- `/juegos/:gameId`: detalle de un juego.
- `/biblioteca`: biblioteca del perfil.

### Solo administradores

- `/admin/juegos`: administrar juegos.
- `/admin/juegos/nuevo`: crear un juego.
- `/admin/juegos/importar`: importar desde RAWG.
- `/admin/juegos/:gameId/editar`: editar un juego.

Cualquier otra dirección muestra la pantalla de página no encontrada.

## Estructura

- `src/api`: instancia de Axios y una función por cada petición.
- `src/context`: sesión (`AuthProvider`) y perfiles (`ProfileProvider`).
- `src/hooks`: `useAuth`, `usePerfiles`, `usePeticion` y `useBiblioteca`.
- `src/routes`: rutas y sus protecciones.
- `src/pages`: una pantalla por archivo.
- `src/components`: piezas reutilizables y los dos marcos de página.
- `src/utils`: constantes, tema y manejo de errores.
- `src/assets`: imágenes de la aplicación.
- `public`: la redirección que usa Netlify para que las rutas funcionen al recargar.
- `src/index.css`: colores de ambos temas y clases de estilo comunes.

## Sesión y seguridad

- El token se guarda en `localStorage`, y un interceptor de Axios lo agrega a cada petición.
- Si el backend responde 401, la sesión se cierra.
- Las rutas protegidas organizan la interfaz. Los permisos y la restricción por edad se validan en el backend.

## Créditos

Datos e imágenes de los juegos importados: [RAWG](https://rawg.io/).
