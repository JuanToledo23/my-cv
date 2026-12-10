import type { SiteContent } from "./types";

export const es: SiteContent = {
  locale: "es",
  meta: {
    title: "Juan Toledo — Senior Software Engineer · Productos de punta a punta",
    description:
      "Entrego productos completos de la definición a producción con una metodología spec-driven asistida por IA.",
    path: "/es",
    ogLocale: "es_MX",
    ogTagline: "Senior Software Engineer · Productos de punta a punta",
    ogAlt: "Juan Toledo, Senior Software Engineer. Productos de punta a punta.",
    jobTitle: "Senior Software Engineer",
    locality: "Ciudad de México",
  },
  nav: {
    home: "Juan Toledo",
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    newTab: "se abre en una pestaña nueva",
    links: [
      { label: "Reconocimientos", href: "#recognition" },
      { label: "Trabajo", href: "#work" },
      { label: "Cómo trabajo", href: "#method" },
      { label: "Experiencia", href: "#experience" },
      { label: "Contacto", href: "#contact" },
    ],
    switch: { label: "EN", href: "/", lang: "en", srText: "View in English" },
  },
  hero: {
    kicker: "Juan Alberto Toledo Tello · Ciudad de México",
    h1: "Llevo productos de la idea a producción.",
    lead: "Ingeniero de software senior con más de 9 años. Construyo con agentes de IA bajo un método claro: especificar primero, construir en pasos pequeños y verificados, y revisar todo antes de entregar.",
    primary: { label: "Ver el trabajo", href: "#work" },
    secondary: { label: "Descargar CV", href: "/cv/Juan-Toledo-CV-ES.pdf" },
    factsLabel: "Resultados destacados",
    facts: [
      "NASA Space Apps 2026 · Global Nominee",
      "Frontier Hackathon · Finalista, 2.º de 14",
      "Más de 9 años llevando software a producción",
    ],
  },
  recognition: {
    label: "Reconocimientos",
    title: "Trabajo reciente, puesto a prueba",
    stories: [
      {
        slug: "zafra-radar",
        tag: "NASA Space Apps Challenge 2026 · Global Nominee · Distinción local «Impacto Morelos»",
        title: "Zafra Radar",
        statement:
          "Muestra, parcela por parcela, dónde ya se cortó la caña de azúcar, usando imágenes de radar tomadas desde el espacio.",
        body: "Soy de Zacatepec, Morelos, un pueblo cañero. Los satélites de radar ven el suelo a través de las nubes y el humo, de día o de noche; por eso Zafra Radar lee los datos del satélite de radar NISAR de la NASA y marca cada parcela como en pie o cosechada. Confirma las quemas con datos de incendios de la NASA y escribe un resumen breve y claro de cada parcela con un modelo de lenguaje.",
        facts: [
          "Validado en Morelos, México, y en Ribeirão Preto, Brasil, y comparado con cifras oficiales de zafra.",
          "La librería de investigación se publicó como código abierto (MIT) antes del evento; la aplicación se construyó durante el fin de semana del hackathon.",
          "Uno de los proyectos que la sede de Zacatepec envió a la evaluación global de la NASA.",
        ],
        links: [
          { label: "Abrir la aplicación", href: "https://zafraradar.earth" },
          { label: "Página del proyecto", href: "https://hola.zafraradar.earth" },
          { label: "Código de la aplicación", href: "https://github.com/JuanToledo23/zafra-radar-app" },
          { label: "Código de la investigación", href: "https://github.com/JuanToledo23/zafra-radar-research" },
        ],
        image: {
          src: "/work/zafra-radar-app.png",
          alt: "Mapa de Zafra Radar con parcelas de caña alrededor de Zacatepec, Morelos",
          width: 2880,
          height: 1800,
        },
      },
      {
        slug: "kipu-anonymizer",
        tag: "Frontier Hackathon (Lab10) · Ciudad de México, 2026 · Finalista",
        title: "Kipu Anonymizer",
        statement:
          "Una herramienta que quita la información personal de los datos, para poder compartirlos sin exponer a nadie.",
        body: "Construida en un solo día, en un hackathon presencial. El reto era permitir que una empresa comparta sus datos protegiendo a las personas que aparecen en ellos. La herramienta de cada equipo se calificó con un conjunto de datos que los equipos nunca vieron.",
        facts: [
          "96.9 de 100 con los datos ocultos.",
          "2.º de 14 equipos en su reto; finalista.",
          "42 participantes presenciales, de 190 postulantes.",
          "Código abierto (MIT).",
        ],
        links: [
          { label: "Código", href: "https://github.com/JuanToledo23/kipu-anonymizer" },
          { label: "Diseño del sistema", href: "https://juantoledo23.github.io/kipu-anonymizer" },
        ],
        image: {
          src: "/work/kipu-design.png",
          alt: "Página de diseño del sistema de Kipu Anonymizer",
          width: 2880,
          height: 1800,
        },
      },
    ],
  },
  work: {
    label: "Trabajo",
    title: "En producción",
    detailsLabel: "Detalles",
    blockLabels: {
      problem: "Problema",
      built: "Qué construí",
      time: "Tiempo",
      result: "Resultado",
      stack: "Stack",
    },
    cases: [
      {
        slug: "navigator",
        title: "Navigator, buscador de cuentas para equipos de Customer Success",
        meta: "QuadSci · 2026 · En producción · Proyecto de equipo",
        statement:
          "Un buscador que ayuda a los equipos de Customer Success a encontrar qué cuentas de clientes están creciendo y cuáles están en riesgo.",
        details: {
          problem:
            "Los gerentes de Customer Success en empresas de software B2B necesitan encontrar qué clientes crecen, cuáles están en riesgo y por qué, entre cientos de cuentas y muchos meses de datos.",
          built:
            "Un buscador donde un CSM combina criterios de negocio (crecimiento, uso de funcionalidades, señales de riesgo), guarda búsquedas, compara resultados entre meses (qué cuentas se quedaron, entraron o salieron) y los exporta. El proyecto está a mi cargo de principio a fin: arquitectura, definición de tareas, backend e integración del trabajo de frontend del equipo.",
          time: "Entregado en iteraciones con revisión de código del equipo y demos semanales en vivo al CEO y a producto.",
          result: "Búsqueda, comparación entre meses y exportación funcionando; en producción.",
        },
        stack: "FastAPI · Vue 3 · PostgreSQL · Docker (AWS, GCP, Azure)",
      },
      {
        slug: "traxion",
        meta: "Traxión · 2024 – 2026 · Ciudad de México",
        figure: { from: 30, to: 8, unit: "min" },
        statement:
          "Rediseñé el motor de actualización masiva de una plataforma de transporte de personal: más de 50,000 registros en 5 bases de datos, de 30 minutos a 8 y sin fallos.",
        facts: [
          "6 de 27 microservicios construidos desde cero.",
          "Un asistente de WhatsApp 24/7 que entrega pases de acceso.",
          "Un monitor en tiempo real para cientos de vehículos.",
        ],
        stack: "React · TypeScript · Node.js · Python · AWS",
      },
    ],
  },
  projects: {
    label: "Proyectos",
    title: "Proyectos propios y código abierto",
    items: [
      {
        slug: "wapi",
        title: "Wapi, inbox WhatsApp + Instagram con agente de IA",
        year: "2025",
        summary:
          "Una sola bandeja para WhatsApp e Instagram, con un agente de IA que responde a los clientes y pasa la conversación a una persona cuando hace falta.",
        stack: "Chatwoot · Hono.js · OpenAI · WhatsApp Business API",
        links: [{ label: "github.com/JuanToledo23/wapi-agent", href: "https://github.com/JuanToledo23/wapi-agent" }],
        details: {
          problem:
            "Las PyMEs en México venden y dan soporte por WhatsApp e Instagram, desde varios teléfonos, sin historial y sin nadie que responda de noche.",
          built:
            "Un solo inbox para ambos canales con un agente de IA que responde solo y pasa a una persona cuando hace falta. Dos agentes de demostración (una notaría y una reclutadora) y demo en vivo con una clienta real.",
          time: "Stack de demo completo construido desde cero; aquí consolidé la metodología spec-driven que uso hoy.",
          result: "Demo funcionando con cuenta de WhatsApp Business registrada.",
        },
      },
      {
        slug: "brightpath",
        title: "BrightPath, SaaS EdTech para colegios privados",
        year: "2025 – actual",
        summary:
          "Una plataforma para que colegios privados creen evaluaciones y las validen contra el plan de estudios oficial.",
        stack: "Next.js · Supabase (RLS) · pgvector · API de Claude",
        details: {
          problem:
            "Los colegios privados escriben evaluaciones a mano y no tienen forma rápida de comprobar que las preguntas corresponden al plan de estudios oficial.",
          built:
            "Una plataforma donde los colegios crean y validan evaluaciones. Banco de 965 preguntas, más de 670 clasificadas automáticamente por competencia con la API de Claude, y validación contra 68 documentos oficiales con búsqueda semántica (RAG sobre pgvector). Inicio de sesión con Google y Microsoft, datos separados por colegio.",
          time: "Construido en paralelo a mi trabajo principal.",
          result: "Producto funcionando, con un portal para expertos pedagógicos.",
        },
      },
      {
        slug: "analytics-dashboard",
        title: "Dashboard de analítica con IA",
        year: "2026",
        summary:
          "Un dashboard de analítica de demostración con chat de IA sobre los datos, recomendaciones escritas por un modelo de lenguaje y 424 pruebas automatizadas.",
        stack: "Vue 3 · FastAPI · Docker · CI/CD",
        links: [
          { label: "github.com/JuanToledo23/spacex-dashboard", href: "https://github.com/JuanToledo23/spacex-dashboard" },
        ],
      },
      {
        slug: "sobremesa",
        title: "Sobremesa, pedidos y pago en mesa para restaurantes",
        year: "2026",
        summary: "Los comensales escanean un código QR, piden y pagan desde su celular.",
        stack: "React (PWA) · FastAPI · PostgreSQL · Conekta",
        links: [{ label: "github.com/JuanToledo23/sobremesa", href: "https://github.com/JuanToledo23/sobremesa" }],
        details: {
          problem:
            "En México los comensales siguen esperando al mesero para pedir y para pagar, y dividir la cuenta es un lío. Los restaurantes pierden rotación de mesas y propinas.",
          built:
            "Los comensales escanean un QR, piden y pagan desde el celular. Cada persona puede llevar su propia cuenta, o la mesa puede pedir al mesero como siempre, y ambas conviven. Incluye consola de personal, panel del dueño y gestión de menú.",
          time: "Definida y construida en 2 semanas a 2 horas diarias, en 10 sub-specs verificadas.",
          result: "Producto completo listo para piloto; en pruebas de usabilidad con comensales reales.",
        },
      },
      {
        slug: "motion-catalog",
        title: "Motion Catalog",
        year: "2026",
        summary: "Un catálogo de animaciones web avanzadas hechas con código.",
        stack: "Astro · GSAP · Lenis",
        links: [{ label: "motion.cauce.tech", href: "https://motion.cauce.tech" }],
        thumb: { src: "/work/motion-catalog.png", width: 2880, height: 1800 },
      },
    ],
    others:
      "También: Tendero, kit POS para micronegocios en tablet Android (2025, pausado) · Cauce, consultoría de producto digital, cauce.tech (2024 – actual).",
  },
  method: {
    label: "Método",
    title: "Cómo trabajo",
    intro:
      "Desarrollo guiado por especificaciones, con agentes de IA como implementadores supervisados. El agente escribe; yo decido y verifico.",
    steps: [
      {
        title: "Investigar primero",
        text: "Antes de proponer leo el código existente y las restricciones reales. Sin suposiciones; el reporte va antes que el diseño.",
      },
      {
        title: "Escribir una especificación cerrada",
        text: "Cada funcionalidad se vuelve una spec con alcance, modelo de datos, contrato de API y criterios de aceptación. Si no está en la spec, no se construye.",
      },
      {
        title: "Construir en bloques verificables",
        text: "Implemento con Claude Code en sub-specs pequeñas, cada una probada y revisada antes de la siguiente. El agente escribe; yo decido y verifico.",
      },
      {
        title: "Verificar y entregar",
        text: "Pruebas, revisión de código exigente y comprobación en un entorno real antes de cada entrega. Luego el siguiente bloque.",
      },
    ],
    whyLabel: "Por qué importa",
    why: "El resultado es predecible: sabes qué recibes, cuándo, y sigue funcionando cuando ya no estoy. Esa es la diferencia entre rápido y solo apresurado.",
  },
  experience: {
    label: "Experiencia",
    title: "Dónde he construido",
    items: [
      {
        role: "Senior Full-Stack Developer — QuadSci (Estados Unidos, remoto)",
        dates: "Mar 2026 – Actual",
        text: "Plataforma de analítica de clientes B2B. Navigator (arriba), optimización de rendimiento, integración de modelos de ML, inicio de sesión corporativo (Entra ID, Okta), diagnóstico de incidentes en producción. FastAPI, Vue 3, PostgreSQL, Docker en AWS/GCP/Azure.",
      },
      {
        role: "Full-Stack Developer y Arquitecto de soluciones — Traxión (Ciudad de México)",
        dates: "Abr 2024 – Mar 2026",
        text: "Plataforma de transporte de personal. Construí desde cero 6 de 27 microservicios: motor de actualización masiva (50,000+ registros, 30 → 8 min), asistente de WhatsApp 24/7 en AWS ECS, monitor de vehículos en tiempo real, servicio de QR que genera más de 10,000 códigos por petición. React, TypeScript, Node.js, Python, AWS.",
      },
      {
        role: "Roles anteriores",
        compact: true,
        dates: "2017 – 2023",
        text: "Frontend Developer en PALO IT (2022–2023) y moons (2021–2022); Frontend/UX Developer en Grupo Salinas (2019–2021); Front End Developer en INEEL (2017–2019).",
      },
    ],
    educationLabel: "Formación",
    education:
      "Maestría en Dirección e Ingeniería en Sitios Web, UNIR (2024) · Ingeniería en Sistemas Computacionales, TecNM Zacatepec (2017)",
    certifications:
      "Certificaciones: Claude Code in Action (Anthropic) · Scrum Foundation Professional Certificate (CertiProf) · JavaScript Developer",
  },
  contact: {
    label: "Contacto",
    title: "Hablemos",
    intro: "Cuéntame qué estás construyendo. Respondo en menos de un día.",
    directLabel: "Directo",
    email: "johntoledot@gmail.com",
    linkedin: {
      label: "linkedin.com/in/juan-alberto-toledo-tello",
      href: "https://www.linkedin.com/in/juan-alberto-toledo-tello",
    },
    github: { label: "github.com/JuanToledo23", href: "https://github.com/JuanToledo23" },
    cv: { label: "Descargar CV (PDF)", href: "/cv/Juan-Toledo-CV-ES.pdf" },
    form: {
      name: "Nombre",
      email: "Correo",
      topic: "¿De qué se trata?",
      topicPlaceholder: "Elige una opción",
      topics: [
        { value: "senior", label: "Un rol senior" },
        { value: "product", label: "Construir un producto" },
        { value: "other", label: "Otra cosa" },
      ],
      message: "Mensaje",
      honeypot: "Deja este campo vacío",
      submit: "Enviar",
      sending: "Enviando…",
      success: "Gracias, te respondo pronto.",
      error: "Algo salió mal. Escríbeme directo a johntoledot@gmail.com.",
      errors: {
        name: "Escribe tu nombre (hasta 80 caracteres).",
        email: "Escribe un correo válido.",
        topic: "Elige de qué se trata.",
        message: "Escribe un mensaje de entre 20 y 2000 caracteres.",
        rateLimit: "Demasiados mensajes en poco tiempo. Intenta más tarde o escríbeme directo.",
      },
    },
  },
  notFound: {
    title: "Página no encontrada",
    text: "Esta página no existe. Todo el sitio está en una sola página.",
    home: { label: "Ir al inicio", href: "/es" },
  },
  footer: {
    copyright: "© {year} Juan Alberto Toledo Tello",
    builtWith: "Hecho con Next.js",
  },
};
