import Image from "next/image"
import { contacto, formacion, otros, proyectos, recorrido, ui, type Idioma } from "@/lib/contenido"
import { BotonPausa, Video } from "./videos"

export function Sitio({ idioma: i }: { idioma: Idioma }) {
  const t = ui[i]
  return (
    <>
      <a className="saltar" href="#proyectos">{t.saltar}</a>
      <header className="barra ancho">
        <a className="nombre" href={i === "es" ? "/" : "/en"}>Javier Córdoba</a>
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
        <section className="inicio">
          <div className="ancho inicio-texto">
            <h1>{t.frase}</h1>
            <div>
              <p>{t.bajada}</p>
              <p className="acciones">
                <a className="boton" href={contacto.cv[i]} download>{t.cv}</a>
                <a className="enlace" href={`mailto:${contacto.email}`}>{t.escribime}</a>
              </p>
            </div>
          </div>
          <div className="tira">
            {proyectos.map((p) => (
              <a key={p.id} href={`#${p.id}`} className={`marco ${p.formato}`} aria-label={`${t.irA} ${p.nombre}`}>
                <Video id={p.id} formato={p.formato} />
              </a>
            ))}
          </div>
          <div className="ancho">
            <BotonPausa pausar={t.pausar} reproducir={t.reproducir} />
          </div>
        </section>

        <div id="proyectos">
          {proyectos.map((p) => (
            <section key={p.id} id={p.id} className={`proyecto de-${p.id}`}>
              <div className="ancho proyecto-grilla">
                <div className="proyecto-texto">
                  <h2>{p.nombre}</h2>
                  <p className="tipo">{p.tipo[i]}</p>
                  <p className="resumen">{p.resumen[i]}</p>
                  <ul className="detalle">
                    {p.detalle[i].map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <p className="stack">{p.stack.join(", ")}</p>
                  {p.enlaces && (
                    <p className="acciones">
                      {p.enlaces.map((e) => <a key={e.href} className="enlace" href={e.href}>{e.texto[i]}</a>)}
                    </p>
                  )}
                </div>
                <div className="proyecto-video">
                  <div className={`marco ${p.formato}`}>
                    <Video id={p.id} formato={p.formato} alt={p.video[i]} />
                  </div>
                  <BotonPausa pausar={t.pausar} reproducir={t.reproducir} />
                </div>
              </div>
            </section>
          ))}
        </div>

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
            <Image src="/javier.jpg" alt={t.foto} width={1200} height={1600} sizes="(min-width: 900px) 34vw, 90vw" />
            <div className="sobre-texto">
              <h2>{t.sobreTitulo}</h2>
              {t.sobre.map((s) => <p key={s}>{s}</p>)}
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
