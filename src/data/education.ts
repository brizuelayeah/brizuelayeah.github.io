import type { Institution } from './types';
import einaLogo from '../assets/logos/eina.png';
import uccLogo from '../assets/logos/ucc.png';
import einaPhoto from '../assets/photos/eina-ada-byron.jpg';
import uccQuad from '../assets/photos/ucc-quad.jpg';
import uccWgb from '../assets/photos/ucc-western-gateway.jpg';

/**
 * Most recent first.
 * The subjects below are placeholders: replace them with the real study plan.
 */
export const education: Institution[] = [
  {
    id: 'eina',
    shortName: 'EINA',
    name: {
      en: 'School of Engineering and Architecture (EINA), University of Zaragoza',
      es: 'Escuela de Ingeniería y Arquitectura (EINA), Universidad de Zaragoza',
    },
    logo: einaLogo,
    website: 'https://eina.unizar.es',
    photos: [
      {
        src: einaPhoto,
        alt: {
          en: 'The Ada Byron building on the Río Ebro campus',
          es: 'El edificio Ada Byron del campus Río Ebro',
        },
        caption: { en: 'Ada Byron building, Río Ebro campus', es: 'Edificio Ada Byron, campus Río Ebro' },
      },
    ],
    degree: {
      en: "Bachelor's Degree in Computer Engineering",
      es: 'Grado en Ingeniería Informática',
    },
    start: '2020-09',
    end: '2025-02',
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
    description: {
      en: 'The engineering and architecture school of the University of Zaragoza, on the Río Ebro campus. I took the first, second and fourth years of the degree here and finished it with my bachelor thesis.',
      es: 'La escuela de ingeniería y arquitectura de la Universidad de Zaragoza, en el campus Río Ebro. Aquí cursé primero, segundo y cuarto del grado, y lo terminé con mi Trabajo Fin de Grado.',
    },
    subjects: [
      { year: 1, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['c'] },
      { year: 1, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['java'] },
      { year: 2, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['cpp', 'linux'] },
      { year: 2, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['sql', 'postgresql'] },
      { year: 4, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['python', 'knime'] },
      { year: 4, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['odoo'] },
    ],
  },
  {
    id: 'ucc',
    shortName: 'UCC',
    name: { en: 'University College Cork', es: 'University College Cork' },
    logo: uccLogo,
    website: 'https://www.ucc.ie',
    photos: [
      {
        src: uccQuad,
        alt: {
          en: 'The main quadrangle of University College Cork',
          es: 'El cuadrángulo principal de University College Cork',
        },
        caption: { en: 'The Quad', es: 'El cuadrángulo principal' },
      },
      {
        src: uccWgb,
        alt: {
          en: 'The Western Gateway Building, home of Computer Science at UCC',
          es: 'El Western Gateway Building, sede de Computer Science en UCC',
        },
        caption: { en: 'Western Gateway Building', es: 'Western Gateway Building' },
      },
    ],
    degree: {
      en: 'Exchange year, BSc Computer Science',
      es: 'Año de intercambio, BSc Computer Science',
    },
    start: '2022-09',
    end: '2023-05',
    location: { en: 'Cork, Ireland', es: 'Cork, Irlanda' },
    description: {
      en: 'I spent the third year of my degree at UCC, taking modules from its Computer Science programme.',
      es: 'Pasé el tercer curso del grado en UCC, con asignaturas de su programa de Computer Science.',
    },
    subjects: [
      { year: 3, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['python'] },
      { year: 3, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['javascript', 'html', 'css'] },
      { year: 3, name: { en: 'Subject name', es: 'Nombre de la asignatura' }, technologies: ['docker'] },
    ],
  },
];
