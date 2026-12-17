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
      "Ingeniero en Informática y Full Stack Developer residiendo en Posadas, Misiones. Especializado en el desarrollo de aplicaciones web modernas, inteligencia artificial, visión por computadora y electrónica integrada.",
    bioParagraph2:
      "Combino la excelencia técnica con la pasión por la enseñanza para construir soluciones de software robustas y formar a la próxima generación de desarrolladores. ¡Construyamos algo increíble juntos!",
    learnMore: "Saber más",
    contact: "Contacto",
    downloadCv: "Descargar CV",
    designInspiredBy: "Diseño inspirado en",
    and: "y",
  },
  about: {
    title: "Sobre Mí",
    intro:
      "Hola, soy Jonathan Matias Gomez, Ingeniero en Informática y Full Stack Developer residiendo en Posadas, Misiones. Especializado en el desarrollo de aplicaciones web modernas, inteligencia artificial, visión por computadora y electrónica integrada. Combino la excelencia técnica con la pasión por la enseñanza para construir soluciones de software robustas y formar a la próxima generación de desarrolladores.",
    technologiesTitle: "Tecnologías y Herramientas",
    approachTitle: "Mi Enfoque",
    approachBody:
      "Creo firmemente en escribir software limpio, escalable y mantenible, integrando hardware y software para resolver desafíos del mundo real. La docencia y la creación tecnológica van de la mano en cada uno de mis proyectos.",
    connectTitle: "Conectemos",
    connectBody:
      "Siempre estoy interesado en nuevas oportunidades, proyectos y colaboraciones. ¡Construyamos algo increíble juntos! Puedes contactarme a través del formulario o de mis canales de contacto.",
    codeSnippet: `interface Developer {
  name: string;
  role: string;
  location: string;
  currentCompany: string;
  skills: {
    frontend: string[];
    backend: string[];
    databases: string[];
    aiAndVision: string[];
    infrastructureAndNetworking: string[];
    electronicsAndRobotics: string[];
  };
}

// Información Personal
const me: Developer = {
  name: "Jonathan Matias Gomez",
  role: "Ingeniero en Informática & Full Stack Developer",
  location: "Posadas, Misiones, Argentina",
  currentCompany: "Escuela de Robótica de Misiones",
  skills: {
    frontend: ["React", "Next.js", "Angular", "Vue.js", "TypeScript", "JavaScript"],
    backend: [
      "Node.js",
      "PHP (CodeIgniter)",
      "Java (Spring Boot)",
    ],
    databases: ["PostgreSQL", "MySQL", "MongoDB"],
    aiAndVision: ["Python", "OpenCV"],
    infrastructureAndNetworking: [
      "Linux",
      "Windows",
      "Cisco Packet Tracer",
      "Docker",
    ],
    electronicsAndRobotics: [
      "Arduino",
      "C++",
    ],
  },
};`,
  },
  contact: {
    linksTitle: "Enlaces de Contacto y Redes",
    formTitle: "Envíame un mensaje",
    codeSnippet: `{
  "contactInfo": {
    "location": "Posadas, Misiones, Argentina",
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
        title: "CultiShop",
        summary:
          "E-commerce integral. Node.js, Fastify, React, PostgreSQL, Docker.",
      },
      querico: {
        title: "QueRico!",
        summary:
          "E-commerce gastronómico en tiempo real. React, Node.js, Express, PostgreSQL, Tailwind.",
      },
      guarasoft: {
        title: "GuaraSoft",
        summary:
          "Sistema de Gestión de Postventa Automotriz. Java, JPA, PostgreSQL.",
      },
      "supermercado-sooper": {
        title: "Supermercado SOOPER",
        summary: "Plataforma POS y Backend. Java, Spring Boot, MySQL.",
      },
      "sistema-control-stock": {
        title: "Sistema Integral de Control de Stock",
        summary: "Vanilla JS, PHP, MySQL.",
      },
      "plataforma-fullstack-mean": {
        title: "Plataforma Web Fullstack MEAN",
        summary: "AngularJS, Node.js, MongoDB.",
      },
      "optimizacion-recursos-tesis": {
        title: "Sistema de Optimización de Recursos (Tesis)",
        summary:
          "Algoritmos Genéticos (AG) y Optimización de Colonia de Hormigas (OCH) en Python.",
      },
      "machine-learning-vision-artificial": {
        title: "Modelos de Machine Learning y Visión Artificial",
        summary:
          "Detección de objetos y clasificación con Python, OpenCV, YOLO, K-Means++.",
      },
      "integracion-hardware-software-embebidos": {
        title: "Integración Hardware/Software y Sistemas Embebidos",
        summary:
          "Desarrollo de lógica de control con C/C++ en Arduino, sincronización IoT (PySerial/Bluetooth) aplicados a prototipos mecánicos y automatización.",
      },
    },
  },
  workExperience: {
    title: "Experiencia Laboral",
    subtitle:
      "Mi trayectoria profesional en tecnología y desarrollo de soluciones.",
    items: [
      {
        period: "Enero 2017 - Actualidad",
        role: "Desarrollo de Software y Programación de Robots.",
        company: "Escuela de Robótica de Misiones",
        description:
          "Programación de sistemas embebidos en C/C++ y Arduino. Integración IoT con PySerial y Bluetooth. Desarrollo de scripts de visión artificial con Python, OpenCV y YOLO. Diseño de arquitectura algorítmica y traducción de requerimientos mecánicos en código eficiente.",
      },
      {
        period: "Enero 2026 - Actualidad",
        role: "Consultor de Software / Desarrollador Freelance",
        company: "CultiShop - Plataforma de E-commerce",
        description:
          "Arquitectura y despliegue (DevOps) en VPS DonWeb, Nginx y Docker. Desarrollo Backend RESTful con Node.js y Fastify. Modelado relacional en PostgreSQL. Integración con frontend en React.",
      },
      {
        period: "Enero 2026 - Actualidad",
        role: "Consultor de Software / Desarrollador Freelance",
        company: "QueRico! - Plataforma de E-commerce",
        description:
          "Arquitectura Full-Stack. Backend con Node.js y Express para control dinámico de stock y promociones. Base de datos PostgreSQL. Integración comercial con WhatsApp. Despliegue cloud continuo en Vercel y Render.",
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
