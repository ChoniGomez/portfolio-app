import type { Dictionary } from "./types";

export const en: Dictionary = {
  lang: "en",
  locale: "en-US",
  // TODO: Reemplazar con la ruta del CV en inglés cuando esté disponible (ej. "/CV - Jonathan M Gomez (EN).pdf")
  cvUrl: "/CV - Jonathan M Gomez.pdf",
  cvFileName: "CV - Jonathan M Gomez.pdf",
  common: {
    switchLanguageAria: "Switch language to Spanish",
    initializingPortfolio: "Initializing Portfolio...",
    availableForProjects: "Available for projects",
  },
  sidebar: {
    portfolio: "Portfolio",
    otherSections: "Other Sections",
  },
  footer: {
    lastUpdated: "Last updated",
    codingStatsTitle: "Coding statistics",
    unknown: "Unknown",
  },
  home: {
    badge: "Computer Engineer & Full Stack Developer",
    greeting: "Hi, I'm Jonathan Matias Gomez",
    bioParagraph1:
      "Computer Engineer and Full Stack Developer based in Posadas, Misiones, Argentina. Specialized in modern web application development, artificial intelligence, computer vision, and embedded electronics.",
    bioParagraph2:
      "I combine technical excellence with a passion for teaching to build robust software solutions and mentor the next generation of developers. Let's build something amazing together!",
    learnMore: "Learn more",
    contact: "Contact",
    downloadCv: "Download CV",
    designInspiredBy: "Design inspired by",
    and: "and",
  },
  about: {
    title: "About Me",
    intro:
      "Hi, I'm Jonathan Matias Gomez, a Computer Engineer and Full Stack Developer based in Posadas, Misiones, Argentina. Specialized in modern web application development, artificial intelligence, computer vision, and embedded electronics. I combine technical excellence with a passion for teaching to build robust software solutions and mentor the next generation of developers.",
    technologiesTitle: "Technologies & Tools",
    approachTitle: "My Approach",
    approachBody:
      "I strongly believe in writing clean, scalable, and maintainable software, integrating hardware and software to solve real-world challenges. Teaching and technological creation go hand in hand in every project I undertake.",
    connectTitle: "Let's Connect",
    connectBody:
      "I'm always open to new opportunities, projects, and collaborations. Let's build something amazing together! Feel free to reach out through the contact form or any of my social channels.",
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

// Personal Information
const me: Developer = {
  name: "Jonathan Matias Gomez",
  role: "Computer Engineer & Full Stack Developer",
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
    linksTitle: "Contact & Social Links",
    formTitle: "Send me a message",
    codeSnippet: `{
  "contactInfo": {
    "location": "Posadas, Misiones, Argentina",
    "availability": "Available for opportunities and projects"
  },

  "socialLinks": {
    "github": "https://github.com/ChoniGomez",
    "linkedin": "https://www.linkedin.com/in/jonathanmgomez/"
  }
}`,
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "your-email@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Write your message here...",
      submit: "Send message",
      submitting: "Sending...",
      captchaRequired: "Please complete the reCAPTCHA verification.",
      successMessage: "Message sent successfully!",
      errorMessage: "An error occurred while sending the message",
      errorFallback: "Could not send the message",
    },
  },
  projects: {
    categoriesTitle: "Project Categories",
    projectSingular: "project",
    projectPlural: "projects",
    backToCategories: "Back to Categories",
    viewProject: "View Project",
    viewPrefix: "View",
    clickToZoom: "Click to enlarge image",
    viewAlt: "View",
    enlargedViewAlt: "Enlarged view",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    closeViewer: "Close viewer",
    previousImage: "Previous image",
    nextImage: "Next image",
    categories: {
      "full-stack": "Full-Stack",
      "ia & visión": "AI & Computer Vision",
      "iot & robótica": "IoT & Robotics",
    },
    items: {
      cultishop: {
        title: "CultiShop",
        summary:
          "Full-featured e-commerce platform. Node.js, Fastify, React, PostgreSQL, Docker.",
      },
      querico: {
        title: "QueRico!",
        summary:
          "Real-time food e-commerce platform. React, Node.js, Express, PostgreSQL, Tailwind.",
      },
      guarasoft: {
        title: "GuaraSoft",
        summary:
          "Automotive After-Sales Management System. Java, JPA, PostgreSQL.",
      },
      "supermercado-sooper": {
        title: "Supermercado SOOPER",
        summary: "POS & Backend Platform. Java, Spring Boot, MySQL.",
      },
      "sistema-control-stock": {
        title: "Comprehensive Inventory Control System",
        summary: "Vanilla JS, PHP, MySQL.",
      },
      "plataforma-fullstack-mean": {
        title: "Fullstack MEAN Web Platform",
        summary: "AngularJS, Node.js, MongoDB.",
      },
      "optimizacion-recursos-tesis": {
        title: "Resource Optimization System (Thesis)",
        summary:
          "Genetic Algorithms (GA) and Ant Colony Optimization (ACO) in Python.",
      },
      "machine-learning-vision-artificial": {
        title: "Machine Learning & Computer Vision Models",
        summary:
          "Object detection and classification with Python, OpenCV, YOLO, K-Means++.",
      },
      "integracion-hardware-software-embebidos": {
        title: "Hardware/Software Integration & Embedded Systems",
        summary:
          "Control logic development with C/C++ on Arduino, IoT synchronization (PySerial/Bluetooth) applied to mechanical prototypes and automation.",
      },
    },
  },
  workExperience: {
    title: "Work Experience",
    subtitle:
      "My professional journey in technology and software engineering.",
    items: [
      {
        period: "January 2017 - Present",
        role: "Software Development & Robot Programming",
        company: "Escuela de Robótica de Misiones",
        description:
          "Embedded systems programming in C/C++ and Arduino. IoT integration with PySerial and Bluetooth. Computer vision scripts using Python, OpenCV, and YOLO. Algorithmic architecture design and translation of mechanical requirements into efficient code.",
      },
      {
        period: "January 2026 - Present",
        role: "Software Consultant / Freelance Developer",
        company: "CultiShop - E-commerce Platform",
        description:
          "Architecture and DevOps deployment on DonWeb VPS, Nginx, and Docker. RESTful Backend development with Node.js and Fastify. Relational data modeling in PostgreSQL. Frontend integration in React.",
      },
      {
        period: "January 2026 - Present",
        role: "Software Consultant / Freelance Developer",
        company: "QueRico! - E-commerce Platform",
        description:
          "Full-Stack architecture. Backend with Node.js and Express for dynamic stock and promotions management. PostgreSQL database. Commercial WhatsApp integration. Continuous cloud deployment on Vercel and Render.",
      },
    ],
  },
  codingStats: {
    repositories: "repositories",
    followers: "followers",
    following: "following",
    contributionsLastYear: "contributions in the last year",
    contributionsOn: "contributions on",
    codingActivityTitle: "Coding Activity (Last 30 Days)",
    hoursAxisLabel: "Hours",
    hoursUnit: "hours",
    codingTimeLabel: "Coding Time",
    languagesTitle: "Languages Used (Last 30 Days)",
    otherCategory: "Other",
    languagesBreakdownPrefix: "Breakdown of languages under 1%:",
  },
  gitHistory: {
    loading: "Loading recent commits from the GitHub API...",
    errorTitle: "An error occurred while loading recent GitHub activity",
    errorFallback: "Could not load recent GitHub activity",
    retry: "Retry",
    emptyState: "No recent commits found on GitHub.",
    emptyDebugPrefix: "Empty history. Events received:",
    emptyDebugTypes: "Detected types:",
    viewGithubProfile: "View GitHub profile",
    noCommitMessage: "(No commit message)",
    columns: {
      hash: "Commit Hash",
      author: "Author",
      message: "Message",
      date: "Date",
    },
  },
};
