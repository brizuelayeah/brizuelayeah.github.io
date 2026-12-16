import type { ImageMetadata } from 'astro';
import type { L } from './types';
import type { TechId } from './technologies';
import photo from '../assets/photos/oscar-brizuela.jpg';

export const profile: {
  name: string;
  initials: string;
  role: L;
  intro: L[];
  extraSkills: TechId[];
  /** Portrait on the home page; null shows a placeholder with the initials. */
  photo: ImageMetadata | null;
  links: { github: string; linkedin: string };
  /** Public access key from https://web3forms.com, tied to the inbox that receives contact messages. */
  web3formsKey: string;
} = {
  name: 'Óscar Brizuela',
  initials: 'ÓB',
  role: {
    en: 'Computer engineer interested in AI and robotics',
    es: 'Ingeniero informático interesado en la IA y la robótica',
  },
  intro: [
    {
      en: 'I studied Computer Engineering at the University of Zaragoza, with an Erasmus year at University College Cork, and I am now taking the Master’s in Robotics, Graphics and Computer Vision at the same university.',
      es: 'Estudié Ingeniería Informática en la Universidad de Zaragoza, con un año de Erasmus en University College Cork, y ahora curso el Máster en Robótica, Gráficos y Visión por Computador en la misma universidad.',
    },
    {
      en: 'From March 2025 to December 2026 I was a shift manager at an Amazon delivery station, leading teams and working with delivery partners on daily targets. Before that, my internships were in data and AI: decoding cognitive state from sleep EEG at Bitbrain, studying generative AI use cases at Benkei and building cloud tooling at PredictLand.',
      es: 'De marzo de 2025 a diciembre de 2026 fui shift manager en una estación de reparto de Amazon, donde dirigí equipos y trabajé con las empresas de reparto para cumplir los objetivos diarios. Antes hice prácticas en datos e IA: decodificar el estado cognitivo a partir del EEG del sueño en Bitbrain, estudiar casos de uso de IA generativa en Benkei y desarrollar herramientas cloud en PredictLand.',
    },
  ],
  /** Technologies from the CV that are not attached to any entry on the site. */
  extraSkills: ['ros2'],
  photo,
  links: {
    github: 'https://github.com/brizuelayeah',
    linkedin: 'https://www.linkedin.com/in/oscar-brizuela/',
  },
  web3formsKey: 'f1f16fb7-b8ed-45dc-9f7d-a88feed00b33',
};
