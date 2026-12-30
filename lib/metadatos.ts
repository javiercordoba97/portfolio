import type { Metadata } from "next"
import { ui, type Idioma } from "./contenido"

export const metadatos = (i: Idioma): Metadata => ({
  metadataBase: new URL("https://javiercordoba-portfolio.vercel.app"),
  title: ui[i].titulo,
  description: ui[i].descripcion,
  alternates: { canonical: i === "es" ? "/" : "/en", languages: { es: "/", en: "/en" } },
  openGraph: {
    title: ui[i].titulo,
    description: ui[i].descripcion,
    url: i === "es" ? "/" : "/en",
    locale: i === "es" ? "es_AR" : "en_US",
    type: "website",
    images: ["/compartir.jpg"],
  },
})
