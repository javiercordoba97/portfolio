"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { elegirCarta } from "@/lib/tema"
import { VideoCarta } from "./videos"

export type Carta = {
  id: string
  nombre: string
  tipo: string
  /** Con video, el reverso lo muestra. Sin video, muestra esta lista. */
  lista?: string[]
  /** Lo que se ve cuando la carta se expande. */
  dentro: ReactNode
}
type Textos = { abrir: string; cerrar: string; siguiente: string }

/** Distancia entre una carta y la siguiente, en anchos de carta. */
const PASO = 0.6

const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/** Recorte de pantalla completa que deja ver solo el lugar que ocupa la carta. */
function recorte(carta: Element) {
  const r = carta.getBoundingClientRect()
  return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 18px)`
}

export function Baraja({ cartas, textos }: { cartas: Carta[]; textos: Textos }) {
  const medio = (cartas.length - 1) / 2
  const [activa, setActiva] = useState<number | null>(null)
  const [abierta, setAbierta] = useState<number | null>(null)
  const mazo = useRef<HTMLUListElement>(null)
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  const dialogos = useRef<(HTMLDialogElement | null)[]>([])
  // El toque anterior al click: en el celular el primero da vuelta la carta y el segundo la abre.
  const toque = useRef<{ x: number; tactil: boolean; activa: number | null } | null>(null)

  const mostrar = useCallback((i: number, animar = true) => {
    const d = dialogos.current[i]
    const b = botones.current[i]
    if (!d || !b || d.open) return
    setActiva(i)
    setAbierta(i)
    const desde = recorte(b)
    d.showModal()
    d.scrollTop = 0
    if (animar && !sinMovimiento()) {
      d.animate({ clipPath: [desde, "inset(0 round 0)"] }, { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" })
    }
  }, [])

  const ocultar = useCallback(() => {
    dialogos.current.forEach((d, i) => {
      const b = botones.current[i]
      if (!d?.open || !b) return
      const fin = () => {
        d.close()
        setAbierta(null)
      }
      if (sinMovimiento()) return fin()
      d.animate({ clipPath: ["inset(0 round 0)", recorte(b)] }, { duration: 320, easing: "ease-in-out", fill: "forwards" })
        .finished.then((a) => {
          fin()
          a.cancel()
        })
    })
  }, [])

  // La carta abierta queda en la dirección (#stock): se puede compartir y el botón Atrás la cierra.
  useEffect(() => {
    const leer = () => cartas.findIndex((c) => `#${c.id}` === location.hash)
    const alVolver = () => {
      const i = leer()
      if (i < 0) ocultar()
      else mostrar(i)
    }
    if (leer() >= 0) {
      document.getElementById("proyectos")?.scrollIntoView({ behavior: "instant" })
      mostrar(leer(), false)
    } else if (matchMedia("(hover: none)").matches) {
      setActiva(0)
    }
    addEventListener("popstate", alVolver)
    return () => removeEventListener("popstate", alVolver)
  }, [cartas, mostrar, ocultar])

  useEffect(() => elegirCarta(cartas[abierta ?? activa ?? -1]?.id ?? null), [cartas, abierta, activa])

  // Con el mouse, la carta se elige por la posición y no por el elemento que
  // está debajo: como las cartas se mueven, de la otra forma titilarían.
  useEffect(() => {
    if (abierta !== null) return
    const mover = (e: PointerEvent) => {
      const m = mazo.current
      if (e.pointerType !== "mouse" || !m) return
      const r = m.getBoundingClientRect()
      const ancho = (m.firstElementChild as HTMLElement).offsetWidth
      const x = (e.clientX - r.left - r.width / 2) / ancho // en cartas, desde el centro
      const afuera = e.clientY < r.top || e.clientY > r.bottom || Math.abs(x) > PASO * medio + 0.65
      if (afuera) return setActiva(null)
      const i = Math.floor((x + 0.5 + PASO * medio) / PASO)
      setActiva(Math.min(cartas.length - 1, Math.max(0, i)))
    }
    addEventListener("pointermove", mover)
    return () => removeEventListener("pointermove", mover)
  }, [abierta, cartas.length, medio])

  const abrir = (i: number) => {
    history.pushState({ carta: true }, "", `#${cartas[i].id}`)
    mostrar(i)
  }
  const cerrar = () => {
    if (history.state?.carta) return history.back()
    history.replaceState(null, "", location.pathname + location.search)
    ocultar()
  }
  const pasar = (i: number) => {
    history.replaceState(history.state, "", `#${cartas[i].id}`)
    dialogos.current[abierta!]?.close()
    mostrar(i, false)
  }

  return (
    <>
      <ul
        ref={mazo}
        className="mazo"
        style={{ "--activa": activa ?? medio, "--paso": PASO } as CSSProperties}
        onPointerDown={(e) => {
          toque.current = { x: e.clientX, tactil: e.pointerType !== "mouse", activa }
        }}
        onPointerUp={(e) => {
          const t = toque.current
          if (!t?.tactil) return
          const dx = e.clientX - t.x
          if (Math.abs(dx) < 40) return
          setActiva((a) => Math.min(cartas.length - 1, Math.max(0, (a ?? 0) - Math.sign(dx))))
        }}
      >
        {cartas.map((c, i) => (
          <li
            key={c.id}
            className={`carta de-${c.id}`}
            data-activa={activa === i || undefined}
            style={{ "--i": i, "--lugar": i - medio, "--lejos": Math.abs(i - (activa ?? 0)), "--lado": activa === null ? 0 : Math.sign(i - activa) } as CSSProperties}
          >
            <button
              ref={(b) => { botones.current[i] = b }}
              type="button"
              aria-haspopup="dialog"
              aria-label={`${textos.abrir} ${c.nombre}. ${c.tipo}`}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActiva(i)}
              onClick={(e) => {
                const t = toque.current
                toque.current = null
                if (e.detail === 0 || !t) return abrir(i)
                if (!t.tactil) return abrir(activa ?? i)
                if (Math.abs(e.clientX - t.x) >= 40) return
                if (t.activa === i) abrir(i)
                else setActiva(i)
              }}
            >
              <span className="giro">
                <span className="cara frente">
                  <strong>{c.nombre}</strong>
                  <span>{c.tipo}</span>
                  <strong className="invertido">{c.nombre}</strong>
                </span>
                <span className={c.lista ? "cara dorso con-lista" : "cara dorso"}>
                  {c.lista ? (
                    <span className="lista">{c.lista.map((l) => <span key={l}>{l}</span>)}</span>
                  ) : (
                    <VideoCarta id={c.id} girada={activa === i && abierta === null} />
                  )}
                  <span className="dorso-texto">
                    <strong>{c.nombre}</strong>
                    <span className="abrir">{textos.abrir}</span>
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {cartas.map((c, i) => {
        const sig = (i + 1) % cartas.length
        return (
          <dialog
            key={c.id}
            ref={(d) => { dialogos.current[i] = d }}
            className={`expandida de-${c.id}`}
            aria-label={c.nombre}
            onCancel={(e) => {
              e.preventDefault()
              cerrar()
            }}
          >
            <div className="ancho">
              <p className="expandida-barra">
                <button type="button" className="boton" onClick={cerrar}>{textos.cerrar}</button>
              </p>
              {c.dentro}
              <p className="expandida-pie">
                <button type="button" className="enlace" onClick={() => pasar(sig)}>{textos.siguiente}: {cartas[sig].nombre}</button>
              </p>
            </div>
          </dialog>
        )
      })}
    </>
  )
}
