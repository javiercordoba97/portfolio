"use client"

import { useEffect, useRef, useState } from "react"

// Cada sección declara su tema con data-tema. La que cruza la mitad de la
// pantalla le pone el suyo a <html>, y los colores de todo el sitio cambian
// (ver los temas al principio de estilos.css).
export function Navegacion({ etiqueta, secciones }: { etiqueta: string; secciones: { id: string; texto: string }[] }) {
  const [tema, setTema] = useState("inicio")
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        const e = entradas.find((e) => e.isIntersecting)
        if (e) setTema((e.target as HTMLElement).dataset.tema!)
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    document.querySelectorAll("main [data-tema], footer[data-tema]").forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    // En el celular la fila se desliza: deja a la vista la sección actual.
    const n = nav.current
    const actual = n?.querySelector<HTMLElement>("[aria-current]")
    if (n) n.scrollTo({ left: actual ? actual.offsetLeft - n.clientWidth / 2 + actual.offsetWidth / 2 : 0 })
  }, [tema])

  return (
    <nav ref={nav} aria-label={etiqueta}>
      {secciones.map((s) => (
        <a key={s.id} href={`#${s.id}`} aria-current={tema === s.id ? "true" : undefined}>{s.texto}</a>
      ))}
    </nav>
  )
}
