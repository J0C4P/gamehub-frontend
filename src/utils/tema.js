const CLAVE_TEMA = 'gamehub_tema'

export function temaInicial() {
  const guardado = localStorage.getItem(CLAVE_TEMA)
  if (guardado) return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function aplicarTema(tema) {
  document.documentElement.classList.toggle('dark', tema === 'dark')
}

export function guardarTema(tema) {
  localStorage.setItem(CLAVE_TEMA, tema)
}
