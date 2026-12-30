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
    titulo: "Javier Córdoba, desarrollador full stack junior",
    descripcion:
      "Desarrollador full stack junior en Buenos Aires. Tiendas online, control de stock e integraciones con React, Next.js, TypeScript y Node.js.",
    saltar: "Ir al contenido",
    nav: { etiqueta: "Secciones", perfil: "Perfil", contacto: "Contacto" },
    otroIdioma: "English",
    marca: "Portfolio de Javier Córdoba",
    hola: "Hola, soy Javier Córdoba",
    rol: "Desarrollador full stack junior en Buenos Aires",
    intro: [
      "Hoy trabajo en un e-commerce: manejo el stock y las ventas, y desarrollo la tienda online y la app que los ordenan.",
      "Antes pasé por tesorería y administración. Hace tres años que armo proyectos con JavaScript, React y Node.js, y estudio Programación en la UTN.",
    ],
    proyectosTitulo: "Mis proyectos",
    cv: "Descargar CV",
    escribime: "Escribirme",
    pausar: "Pausar videos",
    reproducir: "Reproducir videos",
    otros: "También hice",
    perfil: {
      frase: "Conozco el problema, y con IA lo convierto en una herramienta que funciona.",
      texto: [
        "Trabajé en tesorería, en back office y en administración antes de dedicarme al desarrollo. Ahí aprendí a cuidar el dato y a notar qué tarea se repite de más.",
        "Hoy desarrollo con IA. El código lo escribe en gran parte el agente; yo decido qué se construye, con qué reglas, y respondo por el resultado.",
      ],
      comoTitulo: "Cómo trabajo",
      como: [
        { que: "Defino el problema", texto: "Escribo qué tiene que hacer la herramienta y qué no puede hacer nunca." },
        { que: "Armo el plan", texto: "Divido el trabajo en etapas y dejo las reglas por escrito, para que la IA las respete en cada cambio." },
        { que: "Construyo con IA", texto: "Avanzo en cambios chicos y pido que me explique lo que no entiendo." },
        { que: "Reviso y pruebo", texto: "Leo los cambios archivo por archivo y pruebo en un entorno separado antes de tocar el real." },
      ],
      conTitulo: "Con qué trabajo",
      con: [
        { que: "IA", texto: "Claude Code" },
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
    titulo: "Javier Córdoba, junior full stack developer",
    descripcion:
      "Junior full stack developer in Buenos Aires. Online stores, stock control and integrations with React, Next.js, TypeScript and Node.js.",
    saltar: "Skip to content",
    nav: { etiqueta: "Sections", perfil: "Profile", contacto: "Contact" },
    otroIdioma: "Español",
    marca: "Javier Córdoba's portfolio",
    hola: "Hi, I'm Javier Córdoba",
    rol: "Junior full stack developer in Buenos Aires",
    intro: [
      "I work at an e-commerce company, where I run stock and sales and build the online store and the app that keep them in order.",
      "Before that I worked in treasury and administration. I have been building projects with JavaScript, React and Node.js for three years, and I study Programming at UTN.",
    ],
    proyectosTitulo: "My projects",
    cv: "Download CV",
    escribime: "Email me",
    pausar: "Pause videos",
    reproducir: "Play videos",
    otros: "Also built",
    perfil: {
      frase: "I know the problem, and with AI I turn it into a tool that works.",
      texto: [
        "I worked in treasury, back office and administration before moving into development. That is where I learned to look after the data and to notice which task gets repeated too often.",
        "Today I develop with AI. The agent writes much of the code; I decide what gets built and under which rules, and I answer for the result.",
      ],
      comoTitulo: "How I work",
      como: [
        { que: "I define the problem", texto: "I write down what the tool has to do and what it must never do." },
        { que: "I make the plan", texto: "I split the work into stages and put the rules in writing, so the AI follows them in every change." },
        { que: "I build with AI", texto: "I move in small changes and ask it to explain what I don't understand." },
        { que: "I review and test", texto: "I read the changes file by file and test in a separate environment before touching the real one." },
      ],
      conTitulo: "What I work with",
      con: [
        { que: "AI", texto: "Claude Code" },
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
