import Image from "next/image"
import { contacto, formacion, otros, proyectos, recorrido, ui, type Idioma, type Proyecto as DatosProyecto } from "@/lib/contenido"
import { Baraja } from "./baraja"
import { Navegacion } from "./navegacion"
import { BotonPausa, Video } from "./videos"

export function Sitio({ idioma: i }: { idioma: Idioma }) {
  const t = ui[i]
  return (
    <>
      <a className="saltar" href="#proyectos">{t.saltar}</a>
      <header className="cabecera">
        <div className="barra ancho">
          <a className="nombre" href={i === "es" ? "/" : "/en"}>{t.marca}</a>
          <Navegacion
            etiqueta={t.nav.etiqueta}
            secciones={[
              { id: "proyectos", texto: t.nav.proyectos },
              { id: "perfil", texto: t.nav.perfil },
              { id: "contacto", texto: t.nav.contacto },
            ]}
          />
          <a className="idioma" href={i === "es" ? "/en" : "/"} hrefLang={i === "es" ? "en" : "es"} lang={i === "es" ? "en" : "es"}>
            {t.otroIdioma}
          </a>
        </div>
      </header>

      <main>
        <section className="ancho inicio" data-seccion="inicio">
          <div className="inicio-texto">
            <h1>{t.hola}</h1>
            <p className="rol">{t.rol}</p>
            {t.intro.map((s) => <p key={s}>{s}</p>)}
            <p className="acciones">
              <a className="boton" href={contacto.cv[i]} download>{t.cv}</a>
              <a className="enlace" href={`mailto:${contacto.email}`}>{t.escribime}</a>
              <a className="enlace" href={contacto.linkedin}>LinkedIn</a>
              <a className="enlace" href={contacto.github}>GitHub</a>
            </p>
          </div>
          <Image className="retrato" src="/javier.jpg" alt={t.foto} width={1200} height={1600} priority sizes="(min-width: 900px) 32vw, 90vw" />
        </section>

        <section id="proyectos" className="proyectos" aria-labelledby="titulo-proyectos" data-seccion="proyectos">
          <div className="ancho proyectos-titulo">
            <h2 id="titulo-proyectos">{t.proyectosTitulo}</h2>
            <p className="con-mouse">{t.baraja.conMouse}</p>
            <p className="con-dedo">{t.baraja.conDedo}</p>
          </div>
          <Baraja
            textos={t.baraja}
            cartas={[
              ...proyectos.map((p) => ({
                id: p.id,
                nombre: p.nombre,
                tipo: p.tipo[i],
                resumen: p.resumen[i],
                formato: p.formato,
                dentro: <Proyecto proyecto={p} idioma={i} />,
              })),
              {
                id: "otros",
                nombre: t.otros,
                tipo: t.otrosTipo,
                resumen: otros.map((o) => o.nombre).join("\n"),
                dentro: (
                  <div className="otros">
                    <h2>{t.otros}</h2>
                    <ul>
                      {otros.map((o) => (
                        <li key={o.nombre}>
                          <a className="enlace" href={o.href}>{o.nombre}</a>
                          <p>{o.texto[i]}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              },
            ]}
          />
          <div className="ancho">
            <BotonPausa pausar={t.pausar} reproducir={t.reproducir} />
          </div>
        </section>

        <section id="perfil" className="perfil" data-seccion="perfil">
          <div className="ancho">
            <h2>{t.nav.perfil}</h2>
            <div className="perfil-inicio">
              <p className="frase">{t.perfil.frase}</p>
              <div>{t.perfil.texto.map((s) => <p key={s}>{s}</p>)}</div>
            </div>

            <h3>{t.perfil.comoTitulo}</h3>
            <ol className="pasos">
              {t.perfil.como.map((c) => (
                <li key={c.que}><strong>{c.que}</strong><p>{c.texto}</p></li>
              ))}
            </ol>

            <div className="perfil-grilla">
              <div>
                <h3>{t.recorrido}</h3>
                <ol className="filas">
                  {recorrido.map((r) => (
                    <li key={r.donde.es}>
                      <span>{r.cuando[i]}</span>
                      <span><strong>{r.que[i]}</strong><br />{r.donde[i]}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3>{t.perfil.conTitulo}</h3>
                <ul className="filas">
                  {t.perfil.con.map((c) => (
                    <li key={c.que}><span>{c.que}</span><strong>{c.texto}</strong></li>
                  ))}
                </ul>
                <h3>{t.formacion}</h3>
                <ul className="filas">
                  {formacion.map((f) => (
                    <li key={f.que.es}><span>{f.donde[i]}</span><strong>{f.que[i]}</strong></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contacto" className="contacto" data-seccion="contacto">
        <div className="ancho">
          <h2>{t.contactoTitulo}</h2>
          <p>{t.contactoTexto}</p>
          <a className="mail" href={`mailto:${contacto.email}`}>{contacto.email}</a>
          <p className="acciones">
            <a className="enlace" href={contacto.linkedin}>LinkedIn</a>
            <a className="enlace" href={contacto.github}>GitHub</a>
            <a className="enlace" href={contacto.whatsapp}>WhatsApp</a>
            <a className="enlace" href={contacto.cv[i]} download>{t.cv}</a>
          </p>
        </div>
      </footer>
    </>
  )
}

function Proyecto({ proyecto: p, idioma: i }: { proyecto: DatosProyecto; idioma: Idioma }) {
  const t = ui[i]
  return (
    <article className="proyecto">
      <div className="proyecto-texto">
        <div>
          <h2>{p.nombre}</h2>
          <p className="tipo">{p.tipo[i]}</p>
          <p className="resumen">{p.resumen[i]}</p>
          <p className="acciones">
            {p.enlaces.map((e, n) => (
              <a key={e.href.es} className={n ? "enlace" : "boton"} href={e.href[i]}>{e.texto[i]}</a>
            ))}
          </p>
        </div>
        <div>
          <ul className="detalle">
            {p.detalle[i].map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="stack">{p.stack.join(", ")}</p>
        </div>
      </div>
      <div className="medios">
        <div className={`marco ${p.formato}`}>
          <Video id={p.id} formato={p.formato} alt={p.video[i]} />
        </div>
        <div className={`marco ${p.id === "magna" ? "celular" : "captura"}`} style={{ "--forma": p.imagen.ancho / p.imagen.alto } as React.CSSProperties}>
          <Image src={`/imagenes/${p.id}.jpg`} alt={p.imagen.alt[i]} width={p.imagen.ancho} height={p.imagen.alto} sizes="(min-width: 900px) 65vw, 90vw" />
        </div>
      </div>
      <BotonPausa pausar={t.pausar} reproducir={t.reproducir} />
    </article>
  )
}
