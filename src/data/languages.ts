import type { SpokenLanguage } from './types';

export const languages: SpokenLanguage[] = [
  { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
  {
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'C1', es: 'C1' },
    note: { en: 'B2 certificate; C1 level in daily professional use.', es: 'Certificado B2; nivel C1 en el uso profesional diario.' },
  },
  { name: { en: 'French', es: 'Francés' }, level: { en: 'B1', es: 'B1' } },
];
