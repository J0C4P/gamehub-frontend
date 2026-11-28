export const GENEROS = [
  'Acción',
  'Aventura',
  'RPG',
  'Estrategia',
  'Deportes',
  'Terror',
  'Simulación',
  'Otro',
]

export const PLATAFORMAS = ['PC', 'PlayStation', 'Xbox', 'Switch', 'Móvil', 'Otra']

export const CLASIFICACIONES = {
  everyone: 'E (todos)',
  'everyone-10-plus': 'E10+ (mayores de 10)',
  teen: 'T (mayores de 13)',
  mature: 'M (mayores de 17)',
  'adults-only': 'AO (solo adultos)',
}

export const textoClasificacion = (esrb) => CLASIFICACIONES[esrb] ?? 'Sin clasificar'

export const ORDENES = {
  titulo: 'Título',
  puntuacion: 'Puntuación',
  anioSalida: 'Año de salida',
}

export const ANIO_MINIMO = 1950
export const ANIO_MAXIMO = new Date().getFullYear() + 5
