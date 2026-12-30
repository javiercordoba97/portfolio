import Image from "next/image"
import { previewStock, proyectos, ui, type Idioma } from "@/lib/contenido"
import { BotonPausa, Video } from "./videos"

export function PreviewStock({ idioma: i }: { idioma: Idioma }) {
  const t = previewStock[i]
  const stock = proyectos.find((p) => p.id === "stock")!
  const [celular, panel, producto] = t.pasos
  return (
    <main className="preview de-stock">
      <div className="ancho">
        <p className="barra"><a className="enlace" href={i === "es" ? "/#stock" : "/en#stock"}>{t.volver}</a></p>
        <h1>{stock.nombre}</h1>
        <p className="bajada">{t.intro}</p>

        <section className="paso">
          <div><h2>{celular.titulo}</h2><p>{celular.texto}</p></div>
          <div>
            <div className="marco celular"><Video id="stock" formato="celular" alt={stock.video[i]} /></div>
            <BotonPausa pausar={ui[i].pausar} reproducir={ui[i].reproducir} />
          </div>
        </section>
        <section className="paso">
          <div><h2>{panel.titulo}</h2><p>{panel.texto}</p></div>
          <div className="marco pantalla">
            <Image src="/imagenes/stock.jpg" alt={stock.imagen.alt[i]} width={1920} height={1200} sizes="(min-width: 900px) 60vw, 90vw" />
          </div>
        </section>
        <section className="paso">
          <div><h2>{producto.titulo}</h2><p>{producto.texto}</p></div>
          <div className="marco pantalla">
            <Image src="/imagenes/stock-producto.jpg" alt={t.altProducto} width={1920} height={1200} sizes="(min-width: 900px) 60vw, 90vw" />
          </div>
        </section>
      </div>
    </main>
  )
}
