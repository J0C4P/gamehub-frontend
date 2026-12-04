export const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp']
const MAX_BYTES = 5 * 1024 * 1024
const LADO = 256

// Recorta la imagen al centro y la achica, para que pese poco al guardarla.
// Devuelve un data URL en JPEG
export async function prepararAvatar(archivo) {
  if (!TIPOS_IMAGEN.includes(archivo.type)) {
    throw new Error('La imagen debe ser JPG, PNG o WEBP')
  }
  if (archivo.size > MAX_BYTES) {
    throw new Error('La imagen no puede superar los 5 MB')
  }

  const imagen = await createImageBitmap(archivo).catch(() => {
    throw new Error('No se pudo leer la imagen')
  })

  const canvas = document.createElement('canvas')
  canvas.width = LADO
  canvas.height = LADO

  const contexto = canvas.getContext('2d')
  // JPEG no tiene transparencia: sin este fondo saldría negra
  contexto.fillStyle = '#fff'
  contexto.fillRect(0, 0, LADO, LADO)

  const recorte = Math.min(imagen.width, imagen.height)
  const x = (imagen.width - recorte) / 2
  const y = (imagen.height - recorte) / 2
  contexto.drawImage(imagen, x, y, recorte, recorte, 0, 0, LADO, LADO)
  imagen.close()

  return canvas.toDataURL('image/jpeg', 0.85)
}
