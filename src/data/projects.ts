import type { Project } from './types';

/** Most recent first. Placeholders: replace with real projects. */
export const projects: Project[] = [
  {
    id: 'placeholder-personal',
    title: { en: 'Personal project title', es: 'Título del proyecto personal' },
    tag: 'personal',
    year: '2026',
    summary: {
      en: 'Two or three sentences: what it does, why you built it and what was interesting about it.',
      es: 'Dos o tres frases: qué hace, por qué lo construiste y qué tuvo de interesante.',
    },
    technologies: ['typescript', 'react', 'nodejs'],
    links: { repo: 'https://github.com/brizuelayeah', demo: 'https://brizuelayeah.github.io' },
  },
  {
    id: 'placeholder-business',
    title: { en: 'Business project title', es: 'Título del proyecto de negocio' },
    tag: 'business',
    year: '2026',
    summary: {
      en: 'Two or three sentences on the client or problem and what you delivered.',
      es: 'Dos o tres frases sobre el cliente o el problema y lo que entregaste.',
    },
    technologies: ['python', 'postgresql', 'docker'],
    links: { demo: 'https://brizuelayeah.github.io' },
  },
  {
    id: 'placeholder-college',
    title: { en: 'College project title', es: 'Título del proyecto de universidad' },
    tag: 'college',
    year: '2024',
    summary: {
      en: 'Two or three sentences on the subject, the assignment and your approach.',
      es: 'Dos o tres frases sobre la asignatura, el encargo y cómo lo abordaste.',
    },
    technologies: ['python', 'scikitlearn', 'jupyter'],
    links: { repo: 'https://github.com/brizuelayeah' },
  },
];
