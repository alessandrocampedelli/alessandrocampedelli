export type Lang = 'en' | 'it';

export type FilterKey = 'all' | 'ai' | 'systems' | 'fullstack';

export type BadgeTone =
  | 'systems'
  | 'rl'
  | 'cv'
  | 'nlp'
  | 'ds'
  | 'mobile'
  | 'web'
  | 'db';

export interface LocalizedText {
  en: string;
  it: string;
}

export interface ProjectKPI {
  value: string;
  label: LocalizedText;
}

export interface ProjectLinks {
  repository: string;
  page?: string;
  thesisPdf?: string;
}

export interface Project {
  id: string;
  featured: boolean;
  categories: Exclude<FilterKey, 'all'>[];
  badgeTone: BadgeTone;
  badgeLabel: LocalizedText;
  badgeShortLabel: LocalizedText;
  date: LocalizedText;
  archiveYear: string;
  title: string;
  modalTitle: LocalizedText;
  shortDesc: LocalizedText;
  archiveDesc: LocalizedText;
  kpis: [ProjectKPI, ProjectKPI, ProjectKPI];
  tech: string[];
  archiveStack: string;
  context: LocalizedText;
  overview: LocalizedText;
  highlights: {
    en: string[];
    it: string[];
  };
  links: ProjectLinks;
}
