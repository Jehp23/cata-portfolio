export type Locale = "es" | "en";

export type ProjectCharacterCopy = {
  name: string;
  meaning?: string;
  description: string;
};

export type ProjectCopy = {
  subtitle: string;
  description: string;
  longDescription?: string;
  status?: string;
  location?: string;
  roles?: string[];
  characters?: ProjectCharacterCopy[];
  highlights?: string[];
  previewCaptions?: string[];
};

export type TraitCopy = {
  title: string;
  description: string;
};

export type SkillGroupCopy = {
  category: string;
  skills: string[];
};

export type Dictionary = {
  meta: {
    description: string;
  };
  brand: {
    role: string;
    tagline: string;
    heroExtra: string;
    origin: string;
  };
  nav: {
    tukuy: string;
    work: string;
    about: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    main: string;
  };
  intro: {
    eyebrow: string;
    subtitle: string;
    enter: string;
    musicNote: string;
  };
  hero: {
    award: string;
    scroll: string;
    exploreTukuy: string;
    viewWork: string;
    scrollAria: string;
  };
  featured: {
    eyebrow: string;
    award: string;
    location: string;
    charactersTitle: string;
    myceliumTitle: string;
    myceliumText: string;
    rolesTitle: string;
    soundtrack: string;
  };
  work: {
    eyebrow: string;
    title: string;
    description: string;
    expand: string;
    collapse: string;
    highlights: string;
    previews: string;
    tools: string;
    roles: string;
    characters: string;
  };
  about: {
    eyebrow: string;
    titlePrefix: string;
    titleSuffix: string;
    bio1: string;
    bio2: string;
    bio3: string;
    alice: string;
    education: string;
  };
  traits: TraitCopy[];
  skills: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
  };
  skillGroups: SkillGroupCopy[];
  education: {
    focus: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    writeTo: string;
    emailNote: string;
    footerEyebrow: string;
    footerCredit: string;
  };
  music: {
    label: string;
    mute: string;
    unmute: string;
    volume: string;
  };
  lang: {
    switch: string;
    es: string;
    en: string;
  };
  projects: Record<string, ProjectCopy>;
};
