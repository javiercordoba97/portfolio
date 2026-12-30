"use client"

import { useEffect, useSyncExternalStore } from "react"
import { elegirSeccion, leerSeccion, suscribirSeccion } from "@/lib/tema"

// Cada sección declara su nombre con data-seccion. La que cruza la mitad de la
// pantalla es la actual: se marca en el menú y le da sus colores a la página.
export function Navegacion({ etiqueta, secciones }: { etiqueta: string; secciones: { id: string; texto: string }[] }) {
  const actual = useSyncExternalStore(suscribirSeccion, leerSeccion, () => "inicio")

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        const e = entradas.find((e) => e.isIntersecting)
        if (e) elegirSeccion((e.target as HTMLElement).dataset.seccion!)
      },
      { rootMargin: "-49% 0px -50% 0px" },
    )
    document.querySelectorAll("[data-seccion]").forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  return (
    <nav aria-label={etiqueta}>
      {secciones.map((s) => (
        <a key={s.id} href={`#${s.id}`} aria-current={actual === s.id ? "true" : undefined}>{s.texto}</a>
      ))}
    </nav>
  )
}
