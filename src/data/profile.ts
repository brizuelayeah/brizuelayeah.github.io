import type { ImageMetadata } from 'astro';
import type { L } from './types';

export const profile: {
  name: string;
  initials: string;
  role: L;
  intro: L[];
  /** Set to an imported image (e.g. `import photo from '../assets/photos/me.jpg'`) to replace the placeholder. */
  photo: ImageMetadata | null;
  links: { github: string; linkedin: string };
  /** Public access key from https://web3forms.com, tied to the inbox that receives contact messages. */
  web3formsKey: string;
} = {
  name: 'Óscar Brizuela',
  initials: 'ÓB',
  role: {
    en: 'Computer engineer working with data and machine learning',
    es: 'Ingeniero informático que trabaja con datos y aprendizaje automático',
  },
  intro: [
    {
      en: 'I studied Computer Engineering at the University of Zaragoza, with a year abroad at University College Cork. Most of my work has been in data science: preparing data, training models and explaining the results to the people who need them.',
      es: 'Estudié Ingeniería Informática en la Universidad de Zaragoza, con un año en University College Cork. La mayor parte de mi trabajo ha sido en ciencia de datos: preparar datos, entrenar modelos y explicar los resultados a quienes los necesitan.',
    },
    {
      en: 'This site lists my studies, the companies I have worked with and the projects I build on my own.',
      es: 'Aquí están mis estudios, las empresas en las que he trabajado y los proyectos que desarrollo por mi cuenta.',
    },
  ],
  photo: null,
  links: {
    github: 'https://github.com/brizuelayeah',
    linkedin: 'https://www.linkedin.com/in/oscar-brizuela/',
  },
  web3formsKey: '',
};
