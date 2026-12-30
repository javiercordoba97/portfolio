import type { Metadata } from "next"
import { PreviewStock } from "@/components/preview-stock"
import { previewStock } from "@/lib/contenido"

export const metadata: Metadata = {
  title: previewStock.en.titulo,
  description: previewStock.en.intro,
  alternates: { canonical: "/en/stock", languages: { es: "/stock", en: "/en/stock" } },
}

export default function Pagina() {
  return <PreviewStock idioma="en" />
}
