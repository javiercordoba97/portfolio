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

const ambos = (href: string): Texto => ({ es: href, en: href })

export type Proyecto = {
  id: "magna" | "stock" | "latranquera"
  nombre: string
  formato: "pantalla" | "celular"
  tipo: Texto
  resumen: Texto
  detalle: Record<Idioma, string[]>
  stack: string[]
  video: Texto
  // La imagen fija que acompaña al video. El archivo es public/imagenes/<id>.jpg
  imagen: { alt: Texto; ancho: number; alto: number }
  // El primero se muestra como botón.
  enlaces: { texto: Texto; href: Texto }[]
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
        "Más de 600 tests automáticos.",
      ],
      en: [
        "Catalog by brand, with its own look for each section.",
        "Cart, user accounts and stock control.",
        "Bank transfer payments, and Mercado Pago integrated in test mode.",
        "Admin panel to manage content, offers and shipping.",
        "More than 600 automated tests.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Mercado Pago"],
    video: {
      es: "Recorrido por Magna: portada, sección DJI, ficha de un producto y agregado al carrito.",
      en: "Magna walkthrough: home, DJI section, a product page and adding it to the cart.",
    },
    imagen: {
      alt: { es: "Magna en el celular: ficha de unos anteojos DJI.", en: "Magna on a phone: product page for DJI goggles." },
      ancho: 780,
      alto: 1560,
    },
    enlaces: [{ texto: { es: "Visitar la tienda", en: "Visit the store" }, href: ambos("https://magna-dun.vercel.app/") }],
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
        "Más de 190 tests automáticos en el servidor.",
        "Está en pruebas. La conexión con Tiendanube es el próximo paso.",
      ],
      en: [
        "Mercado Libre sales, cancellations and returns, never counting the same order twice.",
        "Stock intake and counts by scanning each product's QR code.",
        "Web panel with history, printable labels and Excel reports.",
        "More than 190 automated tests on the server.",
        "Currently in testing. The Tiendanube connection comes next.",
      ],
    },
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    video: {
      es: "App de stock con datos de ejemplo: búsqueda de un producto e ingreso de 12 unidades.",
      en: "Stock app with sample data: finding a product and adding 12 units.",
    },
    imagen: {
      alt: {
        es: "Panel web de stock con productos de ejemplo: cantidad de cada uno en verde, amarillo o rojo.",
        en: "Stock web panel with sample products: each quantity in green, yellow or red.",
      },
      ancho: 1920,
      alto: 1200,
    },
    enlaces: [{ texto: { es: "Ver la preview", en: "See the preview" }, href: { es: "/stock", en: "/en/stock" } }],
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
    imagen: {
      alt: { es: "El chat responde con precio, talles y stock de un poncho.", en: "The chat answers with a poncho's price, sizes and stock." },
      ancho: 700,
      alto: 900,
    },
    enlaces: [
      { texto: { es: "Visitar el sitio", en: "Visit the site" }, href: ambos("https://latranquera.vercel.app/") },
      { texto: { es: "Ver el código", en: "View the code" }, href: ambos("https://github.com/javiercordoba97/latranquera") },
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
    titulo: "Javier Córdoba, desarrollador full stack jr con IA",
    descripcion:
      "Soluciones para empresas de distintos sectores, combinando desarrollo e IA. Next.js, React, TypeScript, Node.js y Claude Code. Buenos Aires.",
    saltar: "Ir al contenido",
    nav: { etiqueta: "Secciones", proyectos: "Proyectos", perfil: "Perfil", contacto: "Contacto" },
    otroIdioma: "English",
    marca: "Portfolio de Javier Córdoba",
    hola: "Hola, soy Javier Córdoba",
    rol: "Desarrollador Full Stack Jr con IA",
    intro: [
      "Brindo soluciones a empresas de distintos sectores combinando desarrollo e IA: defino el problema y las reglas del negocio, reviso lo que generan los agentes y lo pruebo antes de publicarlo.",
      "Trabajé en finanzas, administración pública y comercio, así que entiendo los procesos que después automatizo.",
    ],
    proyectosTitulo: "Mis proyectos",
    cv: "Descargar CV",
    escribime: "Escribirme",
    pausar: "Pausar videos",
    reproducir: "Reproducir videos",
    otros: "Más proyectos",
    otrosTipo: "Tres trabajos anteriores",
    baraja: {
      conMouse: "Pasá el mouse por una carta para verla de cerca y apretala para abrirla.",
      conDedo: "Deslizá para cambiar de carta y tocá la que está dada vuelta para abrirla.",
      abrir: "Abrir",
      cerrar: "Volver a las cartas",
      siguiente: "Siguiente",
    },
    perfil: {
      frase: "La IA escribe código. Yo decido qué se construye y respondo por el resultado.",
      texto: [
        "En mis proyectos actuales, la mayor parte del código la escribe Claude Code. Yo defino qué hace falta, pongo las reglas del negocio y de seguridad, y decido qué se publica.",
        "Me formé en desarrollo full stack en 2023 y estudio Programación en la UTN. Esa base me sirve para leer lo que genera la IA y corregirlo.",
      ],
      comoTitulo: "Cómo trabajo",
      como: [
        { que: "Defino el problema", texto: "Qué necesita el negocio y qué queda afuera." },
        { que: "Escribo las reglas", texto: "Plan, límites y seguridad, antes de pedir código." },
        { que: "Construyo con IA", texto: "Cambios chicos, uno por vez." },
        { que: "Reviso y pruebo", texto: "Tests y un entorno separado antes de publicar." },
      ],
      conTitulo: "Con qué trabajo",
      con: [
        { que: "IA", texto: "Claude Code, modelos por API (OpenRouter, Claude)" },
        { que: "Web y celular", texto: "Next.js, React, React Native, TypeScript" },
        { que: "Servidor y datos", texto: "Node.js, Express, SQL, Supabase" },
        { que: "Publicación", texto: "Git, GitHub, Vercel" },
        { que: "Idiomas", texto: "Español nativo, inglés avanzado (C1)" },
      ],
    },
    foto: "Javier Córdoba en la playa, de perfil y con anteojos de sol",
    recorrido: "Experiencia",
    formacion: "Formación",
    contactoTitulo: "Busco mi próximo equipo",
    contactoTexto:
      "Me interesan puestos de desarrollo junior, y también de QA, datos o análisis funcional. En Buenos Aires o remoto.",
  },
  en: {
    titulo: "Javier Córdoba, junior full stack developer, AI-assisted",
    descripcion:
      "Solutions for companies in different sectors, combining development and AI. Next.js, React, TypeScript, Node.js and Claude Code. Buenos Aires.",
    saltar: "Skip to content",
    nav: { etiqueta: "Sections", proyectos: "Projects", perfil: "Profile", contacto: "Contact" },
    otroIdioma: "Español",
    marca: "Javier Córdoba's portfolio",
    hola: "Hi, I'm Javier Córdoba",
    rol: "Junior Full Stack Developer, AI-assisted",
    intro: [
      "I deliver solutions for companies in different sectors by combining development and AI: I define the problem and the business rules, review what the agents produce, and test it before it ships.",
      "I have worked in finance, public administration and commerce, so I understand the processes I automate.",
    ],
    proyectosTitulo: "My projects",
    cv: "Download CV",
    escribime: "Email me",
    pausar: "Pause videos",
    reproducir: "Play videos",
    otros: "More projects",
    otrosTipo: "Three earlier builds",
    baraja: {
      conMouse: "Move the mouse over a card to see it up close, and click it to open.",
      conDedo: "Swipe to change cards, and tap the one facing you to open it.",
      abrir: "Open",
      cerrar: "Back to the cards",
      siguiente: "Next",
    },
    perfil: {
      frase: "AI writes code. I decide what gets built and answer for the result.",
      texto: [
        "In my current projects, Claude Code writes most of the code. I define what is needed, set the business and security rules, and decide what ships.",
        "I trained in full stack development in 2023 and study Programming at UTN. That base lets me read what AI generates and correct it.",
      ],
      comoTitulo: "How I work",
      como: [
        { que: "Define the problem", texto: "What the business needs and what stays out." },
        { que: "Write the rules", texto: "Plan, limits and security, before asking for code." },
        { que: "Build with AI", texto: "Small changes, one at a time." },
        { que: "Review and test", texto: "Tests and a separate environment before release." },
      ],
      conTitulo: "What I work with",
      con: [
        { que: "AI", texto: "Claude Code, models through an API (OpenRouter, Claude)" },
        { que: "Web and mobile", texto: "Next.js, React, React Native, TypeScript" },
        { que: "Server and data", texto: "Node.js, Express, SQL, Supabase" },
        { que: "Shipping", texto: "Git, GitHub, Vercel" },
        { que: "Languages", texto: "Native Spanish, advanced English (C1)" },
      ],
    },
    foto: "Javier Córdoba on the beach, in profile, wearing sunglasses",
    recorrido: "Experience",
    formacion: "Education",
    contactoTitulo: "Looking for my next team",
    contactoTexto:
      "I'm interested in junior developer roles, and also in QA, data or functional analysis. In Buenos Aires or remote.",
  },
} as const

// Página /stock: la app es privada, así que se muestra con capturas y datos inventados.
export const previewStock = {
  es: {
    titulo: "Stock, preview de la app",
    volver: "Volver al portfolio",
    intro:
      "La app y el panel son de uso interno, por eso no tienen un sitio público. Estas pantallas son las reales, cargadas con productos inventados.",
    pasos: [
      {
        titulo: "En el depósito, desde el celular",
        texto: "Se escanea el QR o se busca el producto, se carga la cantidad que llegó y el stock se actualiza. La app también avisa cuando quedan 2 unidades, 1 o ninguna.",
      },
      {
        titulo: "En la oficina, desde el panel web",
        texto: "La lista muestra cada producto en verde, amarillo o rojo según lo que queda, y marca las publicaciones pausadas que todavía tienen stock.",
      },
      {
        titulo: "Cada unidad tiene su historia",
        texto: "El stock es la suma de los movimientos: ventas, cancelaciones, ingresos y conteos, con fecha y responsable. Ningún número se pisa a mano.",
      },
    ],
    altProducto: "Detalle de un producto de ejemplo: publicaciones de Mercado Libre e historial de movimientos.",
  },
  en: {
    titulo: "Stock, app preview",
    volver: "Back to the portfolio",
    intro:
      "The app and the panel are for internal use, so they have no public site. These are the real screens (in Spanish), filled with made-up products.",
    pasos: [
      {
        titulo: "In the warehouse, on the phone",
        texto: "Scan the QR code or search for the product, enter the quantity that arrived and the stock updates. The app also sends an alert when 2, 1 or no units are left.",
      },
      {
        titulo: "In the office, on the web panel",
        texto: "The list shows each product in green, yellow or red depending on what is left, and flags paused listings that still have stock.",
      },
      {
        titulo: "Every unit has a history",
        texto: "Stock is the sum of its movements: sales, cancellations, intake and counts, each with a date and a person. No number is overwritten by hand.",
      },
    ],
    altProducto: "Detail of a sample product: Mercado Libre listings and movement history.",
  },
} as const
