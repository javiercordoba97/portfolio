import "@fontsource-variable/familjen-grotesk/wght.css"
import "../estilos.css"
import { metadatos } from "@/lib/metadatos"

export const metadata = metadatos("en")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
