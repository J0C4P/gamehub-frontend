import fantasma from '../assets/fantasma.svg'

function SinImagen({ className = '', tamano = 'size-16' }) {
  return (
    <div className={`rotulo flex aspect-video flex-col items-center justify-center gap-2 bg-panel ${className}`}>
      <img src={fantasma} alt="" className={tamano} />
      Sin imagen
    </div>
  )
}

export default SinImagen
