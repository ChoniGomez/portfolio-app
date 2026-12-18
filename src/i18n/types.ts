export type Language = "es" | "en";

export interface WorkExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  status: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface ProjectTranslation {
  title: string;
  summary: string;
}

export interface Dictionary {
  lang: Language;
  locale: string;
  cvUrl: string;
  cvFileName: string;
  common: {
    switchLanguageAria: string;
    initializingPortfolio: string;
    availableForProjects: string;
  };
  sidebar: {
    portfolio: string;
    otherSections: string;
  };
  footer: {
    lastUpdated: string;
    codingStatsTitle: string;
    unknown: string;
  };
  home: {
    badge: string;
    greeting: string;
    bioParagraph1: string;
    bioParagraph2: string;
    learnMore: string;
    contact: string;
    downloadCv: string;
    designInspiredBy: string;
    and: string;
  };
  about: {
    title: string;
    intro: string;
    technologiesTitle: string;
    approachTitle: string;
    approachBody: string;
    connectTitle: string;
    connectBody: string;
    codeSnippet: string;
  };
  contact: {
    linksTitle: string;
    formTitle: string;
    codeSnippet: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      captchaRequired: string;
      successMessage: string;
      errorMessage: string;
      errorFallback: string;
    };
  };
  projects: {
    categoriesTitle: string;
    projectSingular: string;
    projectPlural: string;
    backToCategories: string;
    viewProject: string;
    viewPrefix: string;
    clickToZoom: string;
    viewAlt: string;
    enlargedViewAlt: string;
    previousPhoto: string;
    nextPhoto: string;
    closeViewer: string;
    previousImage: string;
    nextImage: string;
    categories: Record<string, string>;
    items: Record<string, ProjectTranslation>;
  };
  workExperience: {
    title: string;
    subtitle: string;
    items: WorkExperienceItem[];
    educationTitle: string;
    education: EducationItem;
    certificationsTitle: string;
    certifications: CertificationItem[];
  };
  codingStats: {
    repositories: string;
    followers: string;
    following: string;
    contributionsLastYear: string;
    contributionsOn: string;
    codingActivityTitle: string;
    hoursAxisLabel: string;
    hoursUnit: string;
    codingTimeLabel: string;
    languagesTitle: string;
    otherCategory: string;
    languagesBreakdownPrefix: string;
  };
  gitHistory: {
    loading: string;
    errorTitle: string;
    errorFallback: string;
    retry: string;
    emptyState: string;
    emptyDebugPrefix: string;
    emptyDebugTypes: string;
    viewGithubProfile: string;
    noCommitMessage: string;
    columns: {
      hash: string;
      author: string;
      message: string;
      date: string;
    };
  };
}
