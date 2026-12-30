import Image from "next/image"
import { contacto, formacion, otros, proyectos, recorrido, ui, type Idioma } from "@/lib/contenido"
import { BotonPausa, Video } from "./videos"

export function Sitio({ idioma: i }: { idioma: Idioma }) {
  const t = ui[i]
  return (
    <>
      <a className="saltar" href="#proyectos">{t.saltar}</a>
      <header className="barra ancho">
        <a className="nombre" href={i === "es" ? "/" : "/en"}>{t.marca}</a>
        <nav>
          <a href="#proyectos">{t.nav.proyectos}</a>
          <a href="#sobre">{t.nav.sobre}</a>
          <a href="#contacto">{t.nav.contacto}</a>
          <a className="idioma" href={i === "es" ? "/en" : "/"} hrefLang={i === "es" ? "en" : "es"} lang={i === "es" ? "en" : "es"}>
            {t.otroIdioma}
          </a>
        </nav>
      </header>

      <main>
        <section className="ancho inicio">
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

        <section id="proyectos" aria-labelledby="titulo-proyectos">
          <h2 id="titulo-proyectos" className="ancho">{t.proyectosTitulo}</h2>
          <nav className="indice" aria-labelledby="titulo-proyectos">
            {proyectos.map((p) => (
              <a key={p.id} href={`#${p.id}`} className={`de-${p.id}`}>
                <strong>{p.nombre}</strong>
                <span>{p.tipo[i]}</span>
              </a>
            ))}
          </nav>
          {proyectos.map((p) => (
            <article key={p.id} id={p.id} className={`proyecto de-${p.id}`}>
              <div className="ancho">
                <div className="proyecto-texto">
                  <div>
                    <h3>{p.nombre}</h3>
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
              </div>
            </article>
          ))}
        </section>

        <section className="ancho otros">
          <h2>{t.otros}</h2>
          <ul>
            {otros.map((o) => (
              <li key={o.nombre}>
                <a className="enlace" href={o.href}>{o.nombre}</a>
                <p>{o.texto[i]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre" className="sobre">
          <div className="ancho sobre-grilla">
            <div className="sobre-texto">
              <h2>{t.sobreTitulo}</h2>
              {t.sobre.map((s) => <p key={s}>{s}</p>)}
            </div>
            <div>
              <h3>{t.recorrido}</h3>
              <ol className="filas">
                {recorrido.map((r) => (
                  <li key={r.donde.es}>
                    <span className="cuando">{r.cuando[i]}</span>
                    <span><strong>{r.que[i]}</strong><br />{r.donde[i]}</span>
                  </li>
                ))}
              </ol>
              <h3>{t.formacion}</h3>
              <ul className="filas estudios">
                {formacion.map((f) => (
                  <li key={f.que.es}><span><strong>{f.que[i]}</strong><br />{f.donde[i]}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contacto" className="contacto">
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
