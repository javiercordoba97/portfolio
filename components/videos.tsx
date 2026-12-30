"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"

// Un solo interruptor para todos los videos de la página. Si la persona pidió
// menos movimiento en su sistema, arrancan en pausa.
let pausadoAMano: boolean | null = null
const oyentes = new Set<() => void>()
const consulta = "(prefers-reduced-motion: reduce)"

const suscribir = (f: () => void) => {
  oyentes.add(f)
  const m = matchMedia(consulta)
  m.addEventListener("change", f)
  return () => {
    oyentes.delete(f)
    m.removeEventListener("change", f)
  }
}
const leer = () => pausadoAMano ?? matchMedia(consulta).matches
const usePausado = () => useSyncExternalStore(suscribir, leer, () => false)
// El video de una carta arranca porque la persona la dio vuelta, así que se
// reproduce aunque el sistema tenga las animaciones apagadas.
const usePausadoAMano = () => useSyncExternalStore(suscribir, () => pausadoAMano ?? false, () => false)

export function BotonPausa({ pausar, reproducir, cartas = false }: { pausar: string; reproducir: string; cartas?: boolean }) {
  const general = usePausado()
  const aMano = usePausadoAMano()
  const pausado = cartas ? aMano : general
  return (
    <button
      type="button"
      className="pausa"
      onClick={() => {
        pausadoAMano = !pausado
        oyentes.forEach((f) => f())
      }}
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        {pausado ? <path d="M3 1.5v13l11-6.5z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}
      </svg>
      {pausado ? reproducir : pausar}
    </button>
  )
}

export function Video({ id, alt, formato }: { id: string; alt?: string; formato: "pantalla" | "celular" }) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausado = usePausado()

  // Solo se reproduce (y se descarga) lo que está cerca de la pantalla.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (pausado) {
      v.pause()
      return
    }
    const obs = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { rootMargin: "120px" },
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [pausado])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={`/videos/${id}.jpg`}
      width={formato === "celular" ? 600 : 1280}
      height={formato === "celular" ? 1200 : 800}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <source src={`/videos/${id}.mp4`} type="video/mp4" />
    </video>
  )
}

/** El video del reverso de una carta: se ve solo mientras está dada vuelta. */
export function VideoCarta({ id, girada }: { id: string; girada: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausado = usePausadoAMano()

  // Se descarga cuando la baraja se acerca a la pantalla, así al girar ya está listo.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        v.preload = "auto"
        obs.disconnect()
      },
      { rootMargin: "600px" },
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (girada && !pausado) v.play().catch(() => {})
    else v.pause()
  }, [girada, pausado])

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={`/videos/carta-${id}.jpg`} width={720} height={864} aria-hidden>
      <source src={`/videos/carta-${id}.mp4`} type="video/mp4" />
    </video>
  )
}
