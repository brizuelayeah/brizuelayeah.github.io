import type { ImageMetadata } from 'astro';
import type { TechId } from './technologies';

export type Lang = 'en' | 'es';

/** Text that exists in both languages. */
export type L = Record<Lang, string>;

/** Year and month, e.g. "2024-09". */
export type YearMonth = `${number}-${number}`;

export interface Photo {
  src: ImageMetadata;
  alt: L;
  caption?: L;
}

export interface Experience {
  id: string;
  company: string;
  logo?: ImageMetadata;
  website?: string;
  location: L;
  start: YearMonth;
  /** null means the job is ongoing. */
  end: YearMonth | null;
  roles: { title: L; start?: YearMonth; end?: YearMonth | null }[];
  /** One or two sentences on what the company does. */
  about: L;
  /** What I learnt there. */
  learnt: L;
  /** Concepts and skills, as short phrases. */
  skills: L[];
  technologies: TechId[];
}

export interface Subject {
  /** Academic year of the degree in which the subject was taken. */
  year: 1 | 2 | 3 | 4 | 5;
  name: L;
  technologies: TechId[];
}

export interface Institution {
  id: string;
  name: L;
  shortName: string;
  logo?: ImageMetadata;
  website?: string;
  photos: Photo[];
  degree: L;
  start: YearMonth;
  end: YearMonth | null;
  location: L;
  description: L;
  subjects: Subject[];
}

export interface SpokenLanguage {
  name: L;
  level: L;
  note?: L;
}

export type ProjectTag = 'personal' | 'business' | 'college';

export interface Project {
  id: string;
  title: L;
  tag: ProjectTag;
  year: string;
  summary: L;
  technologies: TechId[];
  links?: { repo?: string; demo?: string; report?: string };
}
