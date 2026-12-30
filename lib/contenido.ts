// Todo el texto del sitio, en los dos idiomas. Para cambiar una frase, es acá.
export type Idioma = "es" | "en"
export type Texto = Record<Idioma, string>

export const contacto = {
  email: "jcordobavictory@gmail.com",
  whatsapp: "https://wa.me/5491136797720",
  linkedin: "https://www.linkedin.com/in/javiercordobav/",
  github: "https://github.com/javiercordoba97",
  cv: {
    es: "/Javier-Cordoba-CV-Desarrollador.pdf",
    en: "/Javier-Cordoba-CV-Developer.pdf",
  },
}

export type Proyecto = {
  id: "magna" | "stock" | "latranquera"
  nombre: string
  formato: "pantalla" | "celular"
  tipo: Texto
  resumen: Texto
  detalle: Record<Idioma, string[]>
  stack: string[]
  video: Texto
  enlaces?: { texto: Texto; href: string }[]
}

export const proyectos: Proyecto[] = [
  {
    id: "magna",
    nombre: "Magna",
    formato: "pantalla",
    tipo: { es: "Tienda online multimarca, para Joog", en: "Multi-brand online store, for Joog" },
    resumen: {
      es: "Una sola tienda para productos de varios proveedores, con precios que se recalculan solos según el dólar.",
      en: "One store for products from several suppliers, with prices that update themselves with the dollar rate.",
    },
    detalle: {
      es: [
        "Catálogo por marca, con un estilo propio para cada sección.",
        "Carrito, cuentas de usuario y control de stock.",
        "Pago por transferencia, y Mercado Pago integrado en modo de prueba.",
        "Panel de administración para cargar contenido, ofertas y envíos.",
      ],
      en: [
        "Catalog by brand, with its own look for each section.",
        "Cart, user accounts and stock control.",
        "Bank transfer payments, and Mercado Pago integrated in test mode.",
        "Admin panel to manage content, offers and shipping.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Mercado Pago"],
    video: {
      es: "Recorrido por Magna: portada, sección DJI, ficha de un producto y agregado al carrito.",
      en: "Magna walkthrough: home, DJI section, a product page and adding it to the cart.",
    },
  },
  {
    id: "stock",
    nombre: "Stock",
    formato: "celular",
    tipo: { es: "App de depósito para Android, para Joog", en: "Android warehouse app, for Joog" },
    resumen: {
      es: "El stock del depósito baja con cada venta de Mercado Libre, y el equipo recibe un aviso cuando algo se está por agotar.",
      en: "Warehouse stock goes down with every Mercado Libre sale, and the team gets an alert when something is running out.",
    },
    detalle: {
      es: [
        "Ventas, cancelaciones y devoluciones de Mercado Libre, sin descontar dos veces la misma orden.",
        "Ingresos y conteos escaneando el QR de cada producto.",
        "Panel web con historial, etiquetas para imprimir y reportes en Excel.",
        "Está en pruebas. La conexión con Tiendanube es el próximo paso.",
      ],
      en: [
        "Mercado Libre sales, cancellations and returns, never counting the same order twice.",
        "Stock intake and counts by scanning each product's QR code.",
        "Web panel with history, printable labels and Excel reports.",
        "Currently in testing. The Tiendanube connection comes next.",
      ],
    },
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    video: {
      es: "App de stock con datos de ejemplo: búsqueda de un producto e ingreso de 12 unidades.",
      en: "Stock app with sample data: finding a product and adding 12 units.",
    },
  },
  {
    id: "latranquera",
    nombre: "La Tranquera",
    formato: "pantalla",
    tipo: { es: "Catálogo con chatbot, proyecto propio", en: "Catalog with a chatbot, personal project" },
    resumen: {
      es: "Una tienda de artículos de campo donde podés preguntarle al chat, como le preguntarías a quien atiende el local.",
      en: "A countryside goods store where you can ask the chat, the way you would ask the person at the counter.",
    },
    detalle: {
      es: [
        "Primero busca en el catálogo y responde con el precio, los talles y el stock.",
        "Entiende la pregunta aunque tenga errores de tipeo.",
        "Si la respuesta no está en el catálogo, consulta a un modelo de lenguaje.",
      ],
      en: [
        "It checks the catalog first and answers with price, sizes and stock.",
        "It understands the question even with typos.",
        "When the answer is not in the catalog, it asks a language model.",
      ],
    },
    stack: ["React", "Vite", "Python", "FastAPI", "OpenRouter"],
    video: {
      es: "La Tranquera: catálogo y una conversación con el chatbot sobre ponchos y mates.",
      en: "La Tranquera: the catalog and a chat conversation about ponchos and mates.",
    },
    enlaces: [
      { texto: { es: "Ver el sitio", en: "Visit the site" }, href: "https://latranquera.vercel.app/" },
      { texto: { es: "Ver el código", en: "View the code" }, href: "https://github.com/javiercordoba97/latranquera" },
    ],
  },
]

export const otros: { nombre: string; href: string; texto: Texto }[] = [
  {
    nombre: "NutriBot",
    href: "https://github.com/javiercordoba97/nutribot",
    texto: {
      es: "Chatbot que responde sobre calorías y macronutrientes. React y FastAPI.",
      en: "Chatbot that answers questions about calories and macros. React and FastAPI.",
    },
  },
  {
    nombre: "Ventas",
    href: "https://github.com/javiercordoba97/ventas-flask",
    texto: {
      es: "Registro de ventas con totales por producto. Flask, MySQL y pandas.",
      en: "Sales log with totals per product. Flask, MySQL and pandas.",
    },
  },
  {
    nombre: "Media Heaven",
    href: "https://github.com/javiercordoba97/mediaheaven",
    texto: {
      es: "Tienda de videojuegos, trabajo final en equipo en Digital House. React, Express y MySQL.",
      en: "Video game store, final team project at Digital House. React, Express and MySQL.",
    },
  },
]

export const recorrido: { cuando: Texto; que: Texto; donde: Texto }[] = [
  {
    cuando: { es: "Desde octubre de 2026", en: "Since October 2026" },
    que: { es: "Operaciones de e-commerce y desarrollo web", en: "E-commerce operations and web development" },
    donde: { es: "Joog", en: "Joog" },
  },
  {
    cuando: { es: "2023 a 2026", en: "2023 to 2026" },
    que: { es: "Analista de tesorería", en: "Treasury analyst" },
    donde: { es: "Plaza Capital", en: "Plaza Capital" },
  },
  {
    cuando: { es: "2022 a 2023", en: "2022 to 2023" },
    que: { es: "Working Holiday", en: "Working Holiday" },
    donde: { es: "Alemania", en: "Germany" },
  },
  {
    cuando: { es: "2017 a 2022", en: "2017 to 2022" },
    que: { es: "Back office, Obras y Servicios", en: "Back office, Works and Services" },
    donde: { es: "Cámara de Diputados de la Nación", en: "Argentine Chamber of Deputies" },
  },
  {
    cuando: { es: "2015 a 2016", en: "2015 to 2016" },
    que: { es: "Asistente administrativo", en: "Administrative assistant" },
    donde: { es: "Telas e Ideas", en: "Telas e Ideas" },
  },
]

export const formacion: { que: Texto; donde: Texto }[] = [
  {
    que: { es: "Tecnicatura Universitaria en Programación", en: "University Technical Degree in Programming" },
    donde: { es: "UTN, en curso desde 2025", en: "UTN, in progress since 2025" },
  },
  {
    que: { es: "Desarrollo Web Full Stack", en: "Full Stack Web Development" },
    donde: { es: "Digital House, 2023", en: "Digital House, 2023" },
  },
  { que: { es: "Testing QA", en: "QA Testing" }, donde: { es: "Educación IT, 2026", en: "Educación IT, 2026" } },
  { que: { es: "TypeScript", en: "TypeScript" }, donde: { es: "Udemy, 2025", en: "Udemy, 2025" } },
  { que: { es: "Bootcamp SAP", en: "SAP Bootcamp" }, donde: { es: "Accenture", en: "Accenture" } },
]

export const ui = {
  es: {
    titulo: "Javier Córdoba, desarrollador full stack junior",
    descripcion:
      "Desarrollador full stack junior en Buenos Aires. Tiendas online, control de stock e integraciones con React, Next.js, TypeScript y Node.js.",
    saltar: "Ir al contenido",
    nav: { proyectos: "Proyectos", sobre: "Sobre mí", contacto: "Contacto" },
    otroIdioma: "English",
    frase: "Programo herramientas para el trabajo que conozco de adentro.",
    bajada:
      "Soy Javier Córdoba, desarrollador full stack junior en Buenos Aires. Hoy manejo el stock y las ventas de un e-commerce, y desarrollo la tienda y la app que lo ordenan.",
    cv: "Descargar CV",
    escribime: "Escribirme",
    pausar: "Pausar videos",
    reproducir: "Reproducir videos",
    irA: "Ir al proyecto",
    otros: "También hice",
    sobreTitulo: "De la planilla al código",
    sobre: [
      "Trabajé en tesorería, en back office y en administración antes de dedicarme al desarrollo. Ahí aprendí a cuidar el dato y a notar qué tarea se repite de más.",
      "Hace tres años que construyo proyectos con JavaScript, React y Node.js, y estudio la Tecnicatura Universitaria en Programación en la UTN. Hablo inglés avanzado (C1).",
    ],
    foto: "Javier Córdoba en la playa, de perfil y con anteojos de sol",
    recorrido: "Experiencia",
    formacion: "Formación",
    contactoTitulo: "Busco mi próximo equipo",
    contactoTexto:
      "Me interesan puestos de desarrollo junior, y también de QA, datos o análisis funcional. En Buenos Aires o remoto.",
  },
  en: {
    titulo: "Javier Córdoba, junior full stack developer",
    descripcion:
      "Junior full stack developer in Buenos Aires. Online stores, stock control and integrations with React, Next.js, TypeScript and Node.js.",
    saltar: "Skip to content",
    nav: { proyectos: "Projects", sobre: "About", contacto: "Contact" },
    otroIdioma: "Español",
    frase: "I build tools for work I know from the inside.",
    bajada:
      "I'm Javier Córdoba, a junior full stack developer in Buenos Aires. I run stock and sales for an e-commerce company, and I'm building the store and the app that keep them in order.",
    cv: "Download CV",
    escribime: "Email me",
    pausar: "Pause videos",
    reproducir: "Play videos",
    irA: "Go to project",
    otros: "Also built",
    sobreTitulo: "From spreadsheets to code",
    sobre: [
      "I worked in treasury, back office and administration before moving into development. That is where I learned to look after the data and to notice which task gets repeated too often.",
      "I have been building projects with JavaScript, React and Node.js for three years, and I study Programming at UTN. I speak advanced English (C1).",
    ],
    foto: "Javier Córdoba on the beach, in profile, wearing sunglasses",
    recorrido: "Experience",
    formacion: "Education",
    contactoTitulo: "Looking for my next team",
    contactoTexto:
      "I'm interested in junior developer roles, and also in QA, data or functional analysis. In Buenos Aires or remote.",
  },
} as const
