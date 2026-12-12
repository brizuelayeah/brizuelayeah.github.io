import type { Experience } from './types';

/**
 * Most recent first. These are placeholders: replace them with real entries.
 * To add a logo: put the file in src/assets/logos/, import it at the top and set `logo`.
 */
export const experience: Experience[] = [
  {
    id: 'placeholder-company-a',
    company: 'Company Name',
    location: { en: 'City, Country', es: 'Ciudad, País' },
    start: '2025-03',
    end: null,
    roles: [
      {
        title: { en: 'Role title', es: 'Puesto' },
        start: '2025-09',
        end: null,
      },
      {
        title: { en: 'Previous role title', es: 'Puesto anterior' },
        start: '2025-03',
        end: '2025-08',
      },
    ],
    about: {
      en: 'One or two sentences on what the company does and which team you were in.',
      es: 'Una o dos frases sobre a qué se dedica la empresa y en qué equipo estabas.',
    },
    learnt: {
      en: 'A short paragraph on what you learnt here: the problems you worked on, the technologies you used and how the team worked.',
      es: 'Un párrafo breve sobre lo que aprendiste aquí: los problemas en los que trabajaste, las tecnologías que usaste y cómo trabajaba el equipo.',
    },
    skills: [
      { en: 'Concept or skill', es: 'Concepto o habilidad' },
      { en: 'Another concept', es: 'Otro concepto' },
      { en: 'A third one', es: 'Un tercero' },
    ],
    technologies: ['python', 'pandas', 'scikitlearn', 'git'],
  },
  {
    id: 'placeholder-company-b',
    company: 'Another Company',
    location: { en: 'City, Country', es: 'Ciudad, País' },
    start: '2024-06',
    end: '2024-09',
    roles: [{ title: { en: 'Intern', es: 'Becario' } }],
    about: {
      en: 'One or two sentences on what the company does.',
      es: 'Una o dos frases sobre a qué se dedica la empresa.',
    },
    learnt: {
      en: 'A short paragraph on what you learnt here.',
      es: 'Un párrafo breve sobre lo que aprendiste aquí.',
    },
    skills: [
      { en: 'Concept or skill', es: 'Concepto o habilidad' },
      { en: 'Another concept', es: 'Otro concepto' },
    ],
    technologies: ['sql', 'powerbi', 'excel'],
  },
];
