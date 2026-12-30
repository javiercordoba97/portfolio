import type { Metadata } from "next"
import { PreviewStock } from "@/components/preview-stock"
import { previewStock } from "@/lib/contenido"

export const metadata: Metadata = {
  title: previewStock.es.titulo,
  description: previewStock.es.intro,
  alternates: { canonical: "/stock", languages: { es: "/stock", en: "/en/stock" } },
}

export default function Pagina() {
  return <PreviewStock idioma="es" />
}
