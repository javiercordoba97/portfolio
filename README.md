# Portfolio de Javier Córdoba

Sitio en español (`/`) y en inglés (`/en`). Next.js, TypeScript y CSS propio, sin librerías de componentes.

```bash
npm install
npm run dev     # localhost:3000
npm run build
```

## Dónde se cambia cada cosa

- **Textos, proyectos, experiencia y links:** `lib/contenido.ts` (cada texto está en los dos idiomas).
- **Videos:** `public/videos/<proyecto>.mp4` y su primera imagen `.jpg`. Pantalla: 1280 × 800. Celular: 600 × 1200. Sin sonido y de menos de 1 MB.
- **Videos de las cartas:** `public/videos/carta-<proyecto>.mp4` y `.jpg`, de 720 × 864. Es lo que se ve al dar vuelta la carta.
- **Imágenes de cada proyecto:** `public/imagenes/<proyecto>.jpg`. La página `/stock` usa además `stock-producto.jpg`.
- **Foto:** `public/javier.jpg`.
- **CV:** los dos PDF de `public/`.
- **Colores y letra:** al principio de `app/estilos.css`. El sitio es oscuro: cada proyecto tiñe el fondo con la versión oscura de su color (`lib/tema.ts`) y la carta lleva el color pleno.
- **Baraja de proyectos:** `components/baraja.tsx`. Cada carta se da vuelta con el mouse (o al deslizar, en el celular) y al apretarla se expande. La carta abierta queda en la dirección, por ejemplo `/#stock`.

Los videos se grabaron desde el código real de cada proyecto. El de Stock usa productos de ejemplo.
