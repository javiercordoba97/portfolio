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

// Medidas de la baraja, en anchos de carta y contando desde el centro.
/** Distancia entre una carta y la siguiente cuando no hay ninguna elegida. */
const PASO = 0.6
/** La carta elegida se agranda en el centro y ocupa esto hacia cada lado. */
const ESCALA = 1.22
const CENTRO = ESCALA / 2
/** Cuánto se corren las demás hacia afuera para dejarle lugar. */
const APERTURA = 0.18
/** Al abrirse la baraja las cartas se corren: este movimiento del mouse todavía no cambia la elección. */
const TOLERANCIA = 0.2
/** Lo que hay que quedarse sobre otra carta para cambiar, en milisegundos. */
const ESPERA = 110
/** Para la primera carta se espera a que el mouse frene, pero no más que esto. */
const FRENO = 50
const FRENO_MAXIMO = 220

/** Sin mouse o en pantallas angostas la baraja se maneja a toques. */
const aToques = () => matchMedia("(hover: none), (max-width: 699px)").matches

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
    } else if (aToques()) {
      setActiva(0)
    }
    addEventListener("popstate", alVolver)
    return () => removeEventListener("popstate", alVolver)
  }, [cartas, mostrar, ocultar])

  useEffect(() => elegirCarta(cartas[abierta ?? activa ?? -1]?.id ?? null), [cartas, abierta, activa])

  // Con el mouse, la carta se elige por la posición y no por el elemento que
  // está debajo: como la elegida se va al centro, de la otra forma titilaría.
  const ultima = useRef<number | null>(null)
  const bajoMouse = useRef<number | null>(null)
  useEffect(() => {
    ultima.current = activa
  }, [activa])
  useEffect(() => {
    if (abierta !== null) return
    let espera: ReturnType<typeof setTimeout> | undefined
    let esperada: number | null = null
    let origen = Infinity // dónde estaba el mouse al elegir la primera carta
    let entrada = 0 // cuándo entró el mouse a la baraja
    let anterior = 0
    const olvidar = () => {
      clearTimeout(espera)
      esperada = null
    }
    const elegir = (i: number | null, x: number) => {
      olvidar()
      origen = ultima.current === null ? x : Infinity
      ultima.current = bajoMouse.current = i
      setActiva(i)
      // El foco que quedó en otra carta ya no corresponde.
      const foco = botones.current.findIndex((b) => b === document.activeElement)
      if (i !== null && foco >= 0 && foco !== i) botones.current[foco]?.blur()
    }
    const mover = (e: PointerEvent) => {
      const m = mazo.current
      if (e.pointerType !== "mouse" || !m || aToques()) return
      const r = m.getBoundingClientRect()
      const ancho = (m.firstElementChild as HTMLElement).offsetWidth
      const x = (e.clientX - r.left - r.width / 2) / ancho
      const haciaElCentro = Math.abs(x) < Math.abs(anterior)
      anterior = x
      const actual = ultima.current
      const borde = PASO * medio + 0.55 + (actual === null ? 0 : APERTURA)
      // La carta presentada sobresale por arriba de la baraja.
      const arriba = r.top - (actual !== null && Math.abs(x) <= CENTRO ? ancho * 0.3 : 0)
      if (e.clientY < arriba || e.clientY > r.bottom || Math.abs(x) > borde) {
        entrada = 0
        olvidar()
        if (actual !== null) elegir(null, x)
        return
      }
      if (actual === null) {
        const i = Math.floor((x + 0.5 + PASO * medio) / PASO)
        const primera = Math.min(cartas.length - 1, Math.max(0, i))
        bajoMouse.current = primera
        entrada ||= e.timeStamp
        olvidar()
        if (e.timeStamp - entrada > FRENO_MAXIMO) return elegir(primera, x)
        espera = setTimeout(() => elegir(primera, x), FRENO)
        return
      }
      // Con una carta presentada, a cada lado asoman las demás: la de más al
      // centro tapa a la de afuera.
      let i = actual
      if (Math.abs(x) > CENTRO && Math.abs(x - origen) > TOLERANCIA) {
        const desdeElCentro = Math.floor(Math.max(0, Math.abs(x) - 0.5 - APERTURA) / PASO + 0.5)
        const cercana = x < 0 ? Math.ceil(medio) - 1 - desdeElCentro : Math.floor(medio) + 1 + desdeElCentro
        i = Math.min(cartas.length - 1, Math.max(0, cercana))
      }
      bajoMouse.current = i
      if (i === actual) return olvidar()
      // Si va camino a la carta del centro, pasa por arriba de otras sin elegirlas.
      if (i === esperada && !haciaElCentro) return
      olvidar()
      esperada = i
      espera = setTimeout(() => elegir(i, x), ESPERA)
    }
    addEventListener("pointermove", mover)
    return () => {
      removeEventListener("pointermove", mover)
      clearTimeout(espera)
    }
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
        data-presenta={activa !== null || undefined}
        style={{ "--activa": activa ?? medio, "--paso": PASO, "--escala": ESCALA, "--apertura": APERTURA } as CSSProperties}
        onClick={(e) => {
          // Con el mouse vale cualquier lugar de la baraja, también el hueco que dejó la carta.
          const i = bajoMouse.current ?? activa
          if (e.detail > 0 && toque.current && !toque.current.tactil && i !== null) abrir(i)
        }}
        onPointerDown={(e) => {
          toque.current = { x: e.clientX, tactil: e.pointerType !== "mouse" || aToques(), activa }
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
            style={{ "--i": i, "--lugar": i - medio, "--lejos": Math.abs(i - (activa ?? 0)), "--lado": Math.sign(i - medio), "--afuera": Math.floor(Math.abs(i - medio)) } as CSSProperties}
          >
            <button
              ref={(b) => { botones.current[i] = b }}
              type="button"
              aria-haspopup="dialog"
              aria-label={`${textos.abrir} ${c.nombre}. ${c.tipo}`}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActiva(i)}
              onClick={(e) => {
                const t = toque.current
                if (e.detail === 0 || !t) return abrir(i)
                if (!t.tactil) return // lo resuelve el click de la baraja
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
