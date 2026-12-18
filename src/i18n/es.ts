import type { Dictionary } from "./types";

export const es: Dictionary = {
  lang: "es",
  locale: "es-ES",
  cvUrl: "/CV - Jonathan M Gomez.pdf",
  cvFileName: "CV - Jonathan M Gomez.pdf",
  common: {
    switchLanguageAria: "Cambiar idioma a Inglés",
    initializingPortfolio: "Inicializando Portfolio...",
    availableForProjects: "Disponible para proyectos",
  },
  sidebar: {
    portfolio: "Portafolio",
    otherSections: "Otras Secciones",
  },
  footer: {
    lastUpdated: "Última actualización",
    codingStatsTitle: "Estadísticas de código",
    unknown: "Desconocida",
  },
  home: {
    badge: "Ingeniero en Informática & Full Stack",
    greeting: "Hola, soy Jonathan Matias Gomez",
    bioParagraph1:
      "Ingeniero en Informática con sólida base en algoritmia, metaheurísticas y arquitectura de software back-end. Especializado en diseñar e implementar soluciones tecnológicas integrales: desde la lógica del servidor, bases de datos e inteligencia artificial local (n8n, Ollama, OpenCV, YOLO) hasta el despliegue y administración de infraestructura en producción (DevOps).",
    bioParagraph2:
      "Capacitado para liderar el ciclo completo de desarrollo de software y apasionado por la robótica, los sistemas embebidos y la enseñanza. ¡Construyamos algo increíble juntos!",
    learnMore: "Saber más",
    contact: "Contacto",
    downloadCv: "Descargar CV",
    designInspiredBy: "Diseño inspirado en",
    and: "y",
  },
  about: {
    title: "Sobre Mí",
    intro:
      "Hola, soy Jonathan Matias Gomez, Ingeniero en Informática (Universidad Gastón Dachary) residiendo en Misiones, Argentina. Cuento con una sólida base en algoritmia, metaheurísticas y arquitectura de software back-end, diseñando soluciones integrales que abarcan desde APIs RESTful, bases de datos relacionales y agentes de IA local hasta el despliegue y administración de infraestructura en producción (DevOps).",
    technologiesTitle: "Habilidades Técnicas",
    approachTitle: "Mi Enfoque",
    approachBody:
      "Creo firmemente en escribir software limpio, escalable y mantenible, liderando el ciclo completo de desarrollo desde la arquitectura y el modelado de datos hasta la puesta en producción con Docker y Nginx, integrando además IA, automatización y sistemas embebidos para resolver desafíos reales.",
    connectTitle: "Conectemos",
    connectBody:
      "Siempre estoy interesado en nuevas oportunidades, proyectos y colaboraciones. ¡Construyamos algo increíble juntos! Puedes contactarme a través del formulario o de mis canales de contacto.",
    codeSnippet: `interface Developer {
  name: string;
  role: string;
  location: string;
  education: string;
  currentRoles: string[];
  skills: {
    languages: string[];
    webDevelopment: string[];
    databases: string[];
    devOpsAndInfra: string[];
    aiAndAutomation: string[];
    tools: string[];
  };
}

// Información Personal
const me: Developer = {
  name: "Jonathan Matias Gomez",
  role: "Ingeniero en Informática & Full Stack Developer",
  location: "Misiones, Argentina",
  education: "Ingeniería en Informática - Universidad Gastón Dachary (2012 - 2026)",
  currentRoles: [
    "Escuela de Robótica de Misiones (Desarrollo de Software y Robótica)",
    "Consultor de Software / Desarrollador Freelance (CultiShop & QueRico!)",
  ],
  skills: {
    languages: ["Python", "Java", "C/C++", "PHP", "JavaScript", "TypeScript", "Arduino"],
    webDevelopment: [
      "Node.js",
      "Fastify",
      "Express",
      "React",
      "Tailwind CSS",
      "Spring Boot",
      "CodeIgniter",
      "AngularJS",
      "Vue.js",
    ],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "Neon"],
    devOpsAndInfra: [
      "Docker",
      "Nginx (SSL / Proxy Inverso)",
      "PM2",
      "VPS (DonWeb)",
      "Vercel",
      "Render",
      "DNS",
    ],
    aiAndAutomation: [
      "n8n",
      "Webhooks",
      "Ollama (Qwen 2.5)",
      "PLN / Chatbots determinísticos",
      "OpenCV",
      "YOLO",
    ],
    tools: ["Git", "GitHub"],
  },
};`,
  },
  contact: {
    linksTitle: "Enlaces de Contacto y Redes",
    formTitle: "Envíame un mensaje",
    codeSnippet: `{
  "contactInfo": {
    "location": "Misiones, Argentina",
    "availability": "Disponible para oportunidades y proyectos"
  },

  "socialLinks": {
    "github": "https://github.com/ChoniGomez",
    "linkedin": "https://www.linkedin.com/in/jonathanmgomez/"
  }
}`,
    form: {
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre completo",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu-correo@ejemplo.com",
      messageLabel: "Mensaje",
      messagePlaceholder: "Escribe tu mensaje aquí...",
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      captchaRequired: "Por favor completa la verificación de reCAPTCHA.",
      successMessage: "¡Mensaje enviado con éxito!",
      errorMessage: "Ocurrió un error al enviar el mensaje",
      errorFallback: "No se pudo enviar el mensaje",
    },
  },
  projects: {
    categoriesTitle: "Categorías de Proyectos",
    projectSingular: "proyecto",
    projectPlural: "proyectos",
    backToCategories: "Volver a Categorías",
    viewProject: "Ver Proyecto",
    viewPrefix: "Ver",
    clickToZoom: "Haz clic para ampliar la imagen",
    viewAlt: "Vista",
    enlargedViewAlt: "Vista ampliada",
    previousPhoto: "Foto anterior",
    nextPhoto: "Siguiente foto",
    closeViewer: "Cerrar visor",
    previousImage: "Imagen anterior",
    nextImage: "Siguiente imagen",
    categories: {
      "full-stack": "Full-Stack",
      "ia & visión": "IA & Visión",
      "iot & robótica": "IoT & Robótica",
    },
    items: {
      cultishop: {
        title: "CultiShop - Plataforma E-commerce Integral",
        summary:
          "Tienda online en producción (VPS DonWeb, Nginx, SSL, Docker) con Node.js, TypeScript, Fastify, React y PostgreSQL. Incluye API RESTful, ofertas avanzadas y asistente virtual con n8n y Ollama (~135 ms, 56 pruebas automatizadas).",
      },
      querico: {
        title: "QueRico! - Plataforma E-commerce Integral",
        summary:
          "Tienda online gastronómica full-stack con React, Node.js, Express, PostgreSQL (Neon) y Tailwind CSS. Catálogo en tiempo real, stock dinámico, panel admin con estados de pedidos, promociones por volumen y despliegue en Vercel/Render.",
      },
      guarasoft: {
        title: "GuaraSoft - Gestión de Postventa Automotriz",
        summary:
          "Desarrollo backend corporativo con Java, JPA y PostgreSQL para el seguimiento de vehículos, mantenimientos y clientes mediante mapeo objeto-relacional (ORM).",
      },
      "supermercado-sooper": {
        title: "Supermercado SOOPER - Plataforma POS y Backend",
        summary:
          "Solución integral de punto de venta y control de inventario utilizando Java, Spring Boot y MySQL.",
      },
      "sistema-control-stock": {
        title: "Sistema Integral de Control de Stock",
        summary:
          "Desarrollo full-stack clásico con Vanilla JS, PHP y MySQL enfocado en la manipulación dinámica del DOM y lógica de negocio en servidor.",
      },
      "plataforma-fullstack-mean": {
        title: "Plataforma Web Fullstack MEAN",
        summary:
          "Aplicación end-to-end asíncrona con AngularJS, Node.js y MongoDB demostrando dominio completo del ciclo de vida de los datos.",
      },
      "optimizacion-recursos-tesis": {
        title: "Sistema de Optimización de Recursos mediante Metaheurísticas",
        summary:
          "Trabajo final de grado para problemas de scheduling NP-duros con Python, Algoritmos Genéticos (AG) y Optimización de Colonia de Hormigas (OCH).",
      },
      "machine-learning-vision-artificial": {
        title: "Modelos de Machine Learning y Visión Artificial",
        summary:
          "Algoritmos de inteligencia artificial con Python, OpenCV y YOLO para detección de objetos en tiempo real y clasificación heurística de datos (K-Means++).",
      },
      "integracion-hardware-software-embebidos": {
        title: "Integración Hardware/Software y Sistemas Embebidos",
        summary:
          "Lógica de control con C/C++ en Arduino y sincronización IoT (PySerial y Bluetooth) aplicados a prototipos robóticos y automatización.",
      },
    },
  },
  workExperience: {
    title: "Experiencia Laboral",
    subtitle:
      "Mi trayectoria profesional en desarrollo de software, arquitectura back-end, DevOps e IA.",
    items: [
      {
        period: "Enero 2017 - Actualidad",
        role: "Desarrollo de Software y Programación de Robots",
        company: "Escuela de Robótica de Misiones",
        description:
          "Programación de sistemas embebidos en C/C++ y Arduino (sensores y actuadores). Integración IoT con PySerial y Bluetooth para sincronizar robots con apps web y móviles. Scripts de visión artificial en Python con OpenCV y YOLO para detección de objetos y reconocimiento facial en tiempo real. Diseño de arquitectura algorítmica para automatización de procesos físicos.",
      },
      {
        period: "Septiembre 2026 - Actualidad",
        role: "Consultor de Software / Desarrollador Freelance",
        company: "CultiShop - Plataforma de E-commerce Integral",
        description:
          "Arquitectura y despliegue DevOps en VPS DonWeb con Nginx (proxy inverso, SSL Let's Encrypt, DNS) y Docker. Backend RESTful con Node.js, TypeScript y Fastify, modelado en PostgreSQL e integración con React. Diseño de asistente virtual híbrido en producción orquestado con n8n y Ollama (Qwen 2.5 0.5B), clasificación determinística con corrección Levenshtein, SQL en tiempo real y sesiones JWT/invitados en PostgreSQL (56 pruebas automatizadas en TypeScript, 100% de precisión, ~135 ms de latencia).",
      },
      {
        period: "Septiembre 2026 - Actualidad",
        role: "Consultor de Software / Desarrollador Freelance",
        company: "QueRico! - Plataforma de E-commerce Integral",
        description:
          "Arquitectura y desarrollo Full-Stack para el sector gastronómico. Backend RESTful en Node.js y Express con control dinámico de stock, promociones por volumen/horario y panel de administración con búsqueda avanzada de órdenes. Modelado relacional en PostgreSQL (Neon) con seguimiento de estados de pedidos. Integración con WhatsApp, frontend responsivo en React y Tailwind CSS, y despliegue cloud continuo en Vercel y Render.",
      },
    ],
    educationTitle: "Educación",
    education: {
      institution: "Universidad Gastón Dachary",
      degree: "Ingeniería en Informática",
      period: "Febrero 2012 - Agosto 2026",
      location: "Misiones, Argentina",
      status: "Plan de estudios finalizado / Tesis aprobada - Título en trámite.",
    },
    certificationsTitle: "Certificaciones Destacadas",
    certifications: [
      {
        title: "AngularJS práctico: Web app con NodeJS y MongoDB",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Domina Spring Boot",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Conviértete en especialista en desarrollo Java",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Domina Python",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Domina Python: Inteligencia artificial",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Java: Servicios web",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "JavaScript para principiantes, el mejor curso para iniciarte",
        issuer: "Udemy",
        year: "2025",
      },
      {
        title: "Python para Ciencia de Datos e Inteligencia Artificial",
        issuer: "Silicon Misiones",
        year: "2025",
      },
    ],
  },
  codingStats: {
    repositories: "repositorios",
    followers: "seguidores",
    following: "siguiendo",
    contributionsLastYear: "contribuciones en el último año",
    contributionsOn: "contribuciones el",
    codingActivityTitle: "Actividad de Programación (Últimos 30 Días)",
    hoursAxisLabel: "Horas",
    hoursUnit: "horas",
    codingTimeLabel: "Tiempo de Programación",
    languagesTitle: "Lenguajes Utilizados (Últimos 30 Días)",
    otherCategory: "Otros",
    languagesBreakdownPrefix: "Desglose de lenguajes menores al 1%:",
  },
  gitHistory: {
    loading: "Cargando commits recientes desde la API de GitHub...",
    errorTitle: "Ocurrió un error al cargar la actividad reciente de GitHub",
    errorFallback: "No se pudo cargar la actividad reciente de GitHub",
    retry: "Reintentar",
    emptyState: "No se encontraron commits recientes en GitHub.",
    emptyDebugPrefix: "Historial vacío. Eventos recibidos:",
    emptyDebugTypes: "Tipos detectados:",
    viewGithubProfile: "Ver perfil en GitHub",
    noCommitMessage: "(Sin mensaje de commit)",
    columns: {
      hash: "Hash de Commit",
      author: "Autor",
      message: "Mensaje",
      date: "Fecha",
    },
  },
};
