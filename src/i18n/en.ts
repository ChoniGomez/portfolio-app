import type { Dictionary } from "./types";

export const en: Dictionary = {
  lang: "en",
  locale: "en-US",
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
      "Computer Engineer with a strong foundation in algorithms, metaheuristics, and back-end software architecture. Specialized in designing and implementing end-to-end technological solutions—from server logic, relational databases, and local AI orchestration (n8n, Ollama, OpenCV, YOLO) to production infrastructure deployment and management (DevOps).",
    bioParagraph2:
      "Equipped to lead the full software development lifecycle, combining technical rigor with a passion for robotics, embedded systems, and teaching. Let's build something amazing together!",
    learnMore: "Learn more",
    contact: "Contact",
    downloadCv: "Download CV",
    designInspiredBy: "Design inspired by",
    and: "and",
  },
  about: {
    title: "About Me",
    intro:
      "Hi, I'm Jonathan Matias Gomez, a Computer Engineer (Universidad Gastón Dachary) based in Misiones, Argentina. I have a strong background in algorithms, metaheuristics, and back-end software architecture, building end-to-end solutions spanning RESTful APIs, relational databases, local AI agents, and production infrastructure management (DevOps).",
    technologiesTitle: "Technical Skills",
    approachTitle: "My Approach",
    approachBody:
      "I strongly believe in writing clean, scalable, and maintainable software—leading the full development lifecycle from architecture and data modeling to production deployment with Docker and Nginx, while integrating AI, automation, and embedded systems to solve real-world challenges.",
    connectTitle: "Let's Connect",
    connectBody:
      "I'm always open to new opportunities, projects, and collaborations. Let's build something amazing together! Feel free to reach out through the contact form or any of my social channels.",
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

// Personal Information
const me: Developer = {
  name: "Jonathan Matias Gomez",
  role: "Computer Engineer & Full Stack Developer",
  location: "Misiones, Argentina",
  education: "Computer Engineering - Universidad Gastón Dachary (2012 - 2026)",
  currentRoles: [
    "Escuela de Robótica de Misiones (Software Development & Robotics)",
    "Software Consultant / Freelance Developer (CultiShop & QueRico!)",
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
      "Nginx (SSL / Reverse Proxy)",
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
      "NLP / Deterministic Chatbots",
      "OpenCV",
      "YOLO",
    ],
    tools: ["Git", "GitHub"],
  },
};`,
  },
  contact: {
    linksTitle: "Contact & Social Links",
    formTitle: "Send me a message",
    codeSnippet: `{
  "contactInfo": {
    "location": "Misiones, Argentina",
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
        title: "CultiShop - Full-Featured E-commerce Platform",
        summary:
          "Production online store (DonWeb VPS, Nginx, SSL, Docker) built with Node.js, TypeScript, Fastify, React, and PostgreSQL. Features a RESTful API, advanced promotions, and an automated virtual assistant powered by n8n and local LLMs (~135 ms latency, validated with 56 automated tests).",
      },
      querico: {
        title: "QueRico! - Full-Featured E-commerce Platform",
        summary:
          "Full-stack food e-commerce platform with React, Node.js, Express, PostgreSQL (Neon), and Tailwind CSS. Real-time catalog, dynamic inventory, admin dashboard with order status tracking, volume promotions, and cloud deployment on Vercel & Render.",
      },
      guarasoft: {
        title: "GuaraSoft - Automotive After-Sales Management",
        summary:
          "Enterprise back-end built with Java, JPA, and PostgreSQL for vehicle, maintenance, and customer tracking using Object-Relational Mapping (ORM).",
      },
      "supermercado-sooper": {
        title: "Supermercado SOOPER - POS & Backend Platform",
        summary:
          "Comprehensive point-of-sale and inventory control solution built with Java, Spring Boot, and MySQL.",
      },
      "sistema-control-stock": {
        title: "Comprehensive Inventory Control System",
        summary:
          "Classic full-stack web application with Vanilla JS, PHP, and MySQL focused on dynamic DOM manipulation and server-side business logic.",
      },
      "plataforma-fullstack-mean": {
        title: "Fullstack MEAN Web Platform",
        summary:
          "Asynchronous end-to-end application with AngularJS, Node.js, and MongoDB demonstrating full mastery of the JavaScript data lifecycle.",
      },
      "optimizacion-recursos-tesis": {
        title: "Resource Optimization System via Metaheuristics",
        summary:
          "Undergraduate thesis addressing NP-hard scheduling problems using Python, Genetic Algorithms (GA), and Ant Colony Optimization (ACO).",
      },
      "machine-learning-vision-artificial": {
        title: "Machine Learning & Computer Vision Models",
        summary:
          "Artificial intelligence algorithms in Python with OpenCV and YOLO for real-time object detection and heuristic data clustering (K-Means++).",
      },
      "integracion-hardware-software-embebidos": {
        title: "Hardware/Software Integration & Embedded Systems",
        summary:
          "Control logic in C/C++ on Arduino with IoT synchronization (PySerial and Bluetooth) applied to robotic prototypes and automation.",
      },
    },
  },
  workExperience: {
    title: "Work Experience",
    subtitle:
      "My professional journey in software engineering, back-end architecture, DevOps, and AI.",
    items: [
      {
        period: "January 2017 - Present",
        role: "Software Development & Robot Programming",
        company: "Escuela de Robótica de Misiones",
        description:
          "Embedded systems programming in C/C++ and Arduino (sensors and actuators). IoT integration via PySerial and Bluetooth to synchronize physical robots with web and mobile apps. Python computer vision scripts using OpenCV and YOLO for real-time object detection and facial recognition. Algorithmic architecture for physical process automation.",
      },
      {
        period: "September 2026 - Present",
        role: "Software Consultant / Freelance Developer",
        company: "CultiShop - Full-Featured E-commerce Platform",
        description:
          "Server architecture and DevOps deployment on DonWeb VPS with Nginx (reverse proxy, Let's Encrypt SSL, DNS) and Docker. RESTful Backend with Node.js, TypeScript, and Fastify, PostgreSQL modeling, and React integration. Designed a production hybrid AI virtual assistant orchestrated with n8n and local Ollama (Qwen 2.5 0.5B), deterministic intent routing with Levenshtein typo correction, real-time parameterized SQL, and JWT/guest session persistence in PostgreSQL (56 automated TypeScript tests, 100% accuracy, ~135 ms avg latency).",
      },
      {
        period: "September 2026 - Present",
        role: "Software Consultant / Freelance Developer",
        company: "QueRico! - Full-Featured E-commerce Platform",
        description:
          "Full-Stack architecture and development for the food industry. RESTful API with Node.js and Express featuring dynamic stock control, volume/schedule promotions, and an admin panel with advanced order search. Relational database hosted on Neon (PostgreSQL) with transactional order status tracking. WhatsApp commercial integration, responsive React & Tailwind CSS UI, and continuous cloud deployment on Vercel and Render.",
      },
    ],
    educationTitle: "Education",
    education: {
      institution: "Universidad Gastón Dachary",
      degree: "Computer Engineering",
      period: "February 2012 - August 2026",
      location: "Misiones, Argentina",
      status: "Coursework completed / Thesis approved - Degree in progress.",
    },
    certificationsTitle: "Featured Certifications",
    certifications: [
      {
        title: "Practical AngularJS: Web App with Node.js & MongoDB",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Master Spring Boot",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Become a Java Development Specialist",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Master Python",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Master Python: Artificial Intelligence",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "Java: Web Services",
        issuer: "LinkedIn Learning",
        year: "2025",
      },
      {
        title: "JavaScript for Beginners",
        issuer: "Udemy",
        year: "2025",
      },
      {
        title: "Python for Data Science & Artificial Intelligence",
        issuer: "Silicon Misiones",
        year: "2025",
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
