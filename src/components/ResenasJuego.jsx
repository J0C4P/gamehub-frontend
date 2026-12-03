import { useCallback, useState } from 'react'
import {
  pedirActualizarResena,
  pedirCrearResena,
  pedirEliminarResena,
  pedirModerarResena,
  pedirResenas,
} from '../api/reviews.js'
import { useAuth } from '../hooks/useAuth.js'
import { usePerfiles } from '../hooks/usePerfiles.js'
import { usePeticion } from '../hooks/usePeticion.js'
import { mensajeDeError } from '../utils/erroresServidor.js'
import ConfirmarBorrado from './ConfirmarBorrado.jsx'
import ErrorConReintento from './ErrorConReintento.jsx'
import FormularioResena from './FormularioResena.jsx'
import Resena from './Resena.jsx'

function ResenasJuego({ gameId }) {
  const { usuario } = useAuth()
  const { perfilActivo } = usePerfiles()
  const profileId = perfilActivo.id
  const conComentario = perfilActivo.tipo !== 'infantil'

  const pedir = useCallback(() => pedirResenas(profileId, gameId), [profileId, gameId])
  const { cargando, datos, error, reintentar, actualizarDatos } = usePeticion(pedir)
  const [editando, setEditando] = useState(false)
  const [porBorrar, setPorBorrar] = useState(null)
  const [borrando, setBorrando] = useState(false)
  const [errorBorrado, setErrorBorrado] = useState('')

  async function recargar() {
    const nuevos = await pedirResenas(profileId, gameId)
    actualizarDatos(() => nuevos)
  }

  async function guardar(valores) {
    const pedirGuardado = datos.propia ? pedirActualizarResena : pedirCrearResena
    await pedirGuardado(profileId, gameId, valores)
    await recargar()
    setEditando(false)
  }

  async function borrar(operacion) {
    setErrorBorrado('')
    setBorrando(true)
    try {
      await operacion()
      await recargar()
      setPorBorrar(null)
      setEditando(false)
    } catch (e) {
      setErrorBorrado(mensajeDeError(e))
    } finally {
      setBorrando(false)
    }
  }

  if (cargando) return <p className="rotulo">Cargando reseñas...</p>
  if (error) return <ErrorConReintento mensaje={mensajeDeError(error)} alReintentar={reintentar} />

  const { cantidad, promedio, propia, otras } = datos

  return (
    <section className="tarjeta flex flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="subtitulo">Reseñas</h2>
        <p className="rotulo">
          {cantidad ? `Puntuación de perfiles: ${promedio} de 5 (${cantidad})` : 'Todavía no hay reseñas'}
        </p>
      </div>

      {errorBorrado && <p role="alert" className="alerta">{errorBorrado}</p>}

      {!propia && <FormularioResena conComentario={conComentario} alEnviar={guardar} />}
      {propia && editando && (
        <FormularioResena
          resena={propia}
          conComentario={conComentario}
          alEnviar={guardar}
          alCancelar={() => setEditando(false)}
        />
      )}
      {propia && !editando && (
        <Resena resena={propia}>
          {porBorrar === propia.id ? (
            <ConfirmarBorrado
              pregunta="¿Borrar tu reseña?"
              ocupado={borrando}
              alConfirmar={() => borrar(() => pedirEliminarResena(profileId, gameId))}
              alCancelar={() => setPorBorrar(null)}
            />
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setEditando(true)} className="boton boton-chico">
                Editar
              </button>
              <button type="button" onClick={() => setPorBorrar(propia.id)} className="boton boton-chico text-error">
                Borrar
              </button>
            </div>
          )}
        </Resena>
      )}

      {otras.length > 0 && (
        <ul className="flex flex-col gap-3 border-t-2 border-borde pt-4">
          {otras.map((resena) => (
            <li key={resena.id}>
              <Resena resena={resena}>
                {usuario.role === 'admin' &&
                  (porBorrar === resena.id ? (
                    <ConfirmarBorrado
                      pregunta="¿Borrar esta reseña?"
                      ocupado={borrando}
                      alConfirmar={() => borrar(() => pedirModerarResena(resena.id))}
                      alCancelar={() => setPorBorrar(null)}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPorBorrar(resena.id)}
                      className="boton boton-chico self-start text-error"
                    >
                      Borrar
                    </button>
                  ))}
              </Resena>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ResenasJuego
