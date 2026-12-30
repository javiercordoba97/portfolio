// Qué tema de color usa la página. Manda la sección que se está mirando y,
// dentro de los proyectos, la carta que está dada vuelta o abierta.
let seccion = "inicio"
let carta: string | null = null
const oyentes = new Set<() => void>()

function aplicar() {
  document.documentElement.dataset.tema = seccion === "proyectos" ? (carta ?? "inicio") : seccion
  oyentes.forEach((f) => f())
}

export function elegirSeccion(s: string) {
  if (s === seccion) return
  seccion = s
  aplicar()
}

export function elegirCarta(c: string | null) {
  if (c === carta) return
  carta = c
  aplicar()
}

export const suscribirSeccion = (f: () => void) => {
  oyentes.add(f)
  return () => void oyentes.delete(f)
}
export const leerSeccion = () => seccion
