import type { ImageMetadata } from 'astro';
import type { TechId } from './technologies';

export type Lang = 'en' | 'es';

/** Text that exists in both languages. */
export type L = Record<Lang, string>;

/** Year and month, e.g. "2024-09". */
export type YearMonth = `${number}-${number}`;

/** Countries with a flag in public/flags/. */
export type Country = 'es' | 'fr' | 'gb' | 'it' | 'tr';

export type CourseYear = 1 | 2 | 3 | 4 | 5;

export interface Photo {
  src: ImageMetadata;
  alt: L;
  caption?: L;
}

export interface Experience {
  id: string;
  company: string;
  /** Short descriptor shown next to the company name, e.g. "neurotechnology". */
  sector?: L;
  logo?: ImageMetadata;
  website?: string;
  location: L;
  country: Country;
  start: YearMonth;
  /** null means the job is ongoing. */
  end: YearMonth | null;
  /** Most recent role first. Role dates are optional. */
  roles: { title: L; start?: YearMonth; end?: YearMonth | null }[];
  /** One or two sentences on what the company does. */
  about: L;
  /** What I learnt there. */
  learnt: L;
  technologies: TechId[];
}

export interface Volunteering {
  id: string;
  title: L;
  location: L;
  country: Country;
}

export interface Subject {
  /** Academic year of the degree in which the subject was taken. Leave out to list subjects without years. */
  year?: CourseYear;
  name: L;
  technologies: TechId[];
}

export interface Institution {
  id: string;
  name: L;
  shortName: string;
  logo?: ImageMetadata;
  website?: string;
  location: L;
  /** Shown with the first study listed for this institution. */
  photos: Photo[];
}

export type StudyLevel = 'master' | 'bachelor' | 'school';

export interface Study {
  id: string;
  level: StudyLevel;
  /** Institution id. */
  institution: string;
  degree: L;
  /** Track or specialisation, e.g. "Information Systems". */
  track?: L;
  /** Leave out when only the end date matters. */
  start?: YearMonth;
  end: YearMonth | null;
  description: L;
  note?: L;
  /** Subjects of the study plan, grouped by year on the page when they have one. */
  subjects?: Subject[];
}

export interface SpokenLanguage {
  name: L;
  country: Country;
  level: L;
  note?: L;
}

export type ProjectTag = 'personal' | 'business' | 'college';

export type LinkKind = 'repo' | 'demo' | 'report' | 'slides' | 'file';

export interface ProjectLink {
  kind: LinkKind;
  href: string;
  /** Language of the document, when it differs from the page. */
  lang?: Lang;
  /** Overrides the default label for the kind. */
  label?: L;
}

export interface Project {
  id: string;
  title: L;
  tag: ProjectTag;
  /** Calendar year, or a range such as "2023–24". */
  year: string;
  /** For college projects: the degree, the subject and the year of the degree. */
  course?: { level: 'bachelor' | 'master'; subject: L; year: CourseYear; institution: string };
  summary: L;
  technologies: TechId[];
  links?: ProjectLink[];
}
