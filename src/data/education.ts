import type { Institution, Subject } from './types';
import einaLogo from '../assets/logos/eina.png';
import uccLogo from '../assets/logos/ucc.png';
import einaPhoto from '../assets/photos/eina-ada-byron.jpg';
import uccQuad from '../assets/photos/ucc-quad.jpg';
import uccWgb from '../assets/photos/ucc-western-gateway.jpg';

const s = (year: Subject['year'], en: string, es: string, technologies: Subject['technologies'] = []): Subject => ({
  year,
  name: { en, es },
  technologies,
});

/** Bachelor study plan. Third year was taken at UCC and is listed there. */
const bachelorSubjects: Subject[] = [
  s(1, 'Introduction to Computers', 'Introducción a los Computadores', ['logisim']),
  s(1, 'Business Management Fundamentals', 'Fundamentos de Administración de Empresas', ['excel']),
  s(1, 'Mathematics I', 'Matemáticas I', ['sage', 'jupyter']),
  s(1, 'Mathematics II', 'Matemáticas II', ['sage']),
  s(1, 'Programming I', 'Programación I', ['cpp']),
  s(1, 'Computer Architecture and Organisation I', 'Arquitectura y Organización de Computadores I', ['assembly', 'keil']),
  s(1, 'Statistics', 'Estadística', ['r', 'rstudio']),
  s(1, 'Discrete Mathematics', 'Matemática Discreta', ['sage', 'jupyter']),
  s(1, 'Physics and Electronics', 'Física y Electrónica'),
  s(1, 'Programming II', 'Programación II', ['cpp']),

  s(2, 'Data Structures and Algorithms', 'Estructuras de Datos y Algoritmos', ['cpp']),
  s(2, 'Computer Networks', 'Redes de Computadores', ['c']),
  s(2, 'Operating Systems', 'Sistemas Operativos', ['c', 'linux']),
  s(2, 'Concurrent and Distributed Systems Programming', 'Programación de Sistemas Concurrentes y Distribuidos', ['cpp']),
  s(2, 'Theory of Computation', 'Teoría de la Computación', ['flexbison']),
  s(2, 'Systems Administration', 'Administración de Sistemas', ['bash', 'linux', 'vmware']),
  s(2, 'Databases', 'Bases de Datos', ['sql', 'oracle', 'excel']),
  s(2, 'Computer Architecture and Organisation II', 'Arquitectura y Organización de Computadores II', ['vhdl', 'logisim']),
  s(2, 'Human-Computer Interaction', 'Interacción Persona-Ordenador', ['axure']),
  s(2, 'Programming Technology', 'Tecnología de Programación', ['cpp', 'haskell']),

  s(4, 'Algorithms for Hard Problems', 'Algoritmia para Problemas Difíciles', ['cpp', 'python']),
  s(4, 'Data Warehousing and Data Mining', 'Almacenes y Minería de Datos', ['sql', 'oracle', 'r', 'tableau']),
  s(4, 'Decision Support Systems', 'Sistemas de Ayuda a la Toma de Decisiones', ['knime', 'weka', 'java']),
  s(4, 'Legacy Systems', 'Sistemas Legados', ['python', 'tesseract', 'audacity']),
  s(4, 'Databases II', 'Bases de Datos II', ['sql', 'oracle', 'postgresql', 'mongodb', 'cassandra']),
  s(4, 'Information Systems II', 'Sistemas de Información II', ['odoo', 'docker']),
  s(4, 'Distributed Information Systems', 'Sistemas de Información Distribuidos', ['java', 'android', 'eclipse']),
  s(4, 'Information Technology in the Enterprise', 'Tecnologías de la Información en la Empresa', ['powerbi', 'excel']),
  s(4, 'Software Project', 'Proyecto Software', ['nodejs', 'express', 'github', 'postman']),
  s(4, 'Bachelor Thesis', 'Trabajo Fin de Grado', ['python', 'scikitlearn', 'tensorflow', 'keras']),
];

const uccSubjects: Subject[] = [
  s(3, 'Artificial Intelligence I', 'Inteligencia Artificial I', ['python', 'jupyter', 'pandas', 'numpy', 'matplotlib', 'scikitlearn', 'tensorflow', 'keras']),
  s(3, 'Artificial Intelligence II', 'Inteligencia Artificial II', ['python', 'jupyter', 'pandas', 'numpy', 'matplotlib', 'scikitlearn', 'tensorflow', 'keras']),
  s(3, 'C Programming for Microcontrollers', 'Programación en C para Microcontroladores', ['c', 'arduino']),
  s(3, 'Cloud Infrastructure and Services', 'Infraestructura y Servicios Cloud', ['aws', 'docker', 'python']),
  s(3, 'Parallel and Grid Computing', 'Computación Paralela y Grid', ['c', 'mpi', 'cuda']),
  s(3, 'Software Engineering', 'Ingeniería del Software', ['python', 'github']),
  s(3, 'Computer Systems Security', 'Seguridad de Sistemas Informáticos', ['c', 'python']),
  s(3, 'Internet of Things', 'Internet de las Cosas', ['c', 'python']),
  s(3, 'Web Development II', 'Desarrollo Web II', ['html', 'css', 'javascript', 'flask']),
];

/** Most recent first. */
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
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
    description: {
      en: 'The engineering and architecture school of the University of Zaragoza, on the Río Ebro campus. I took my bachelor here, apart from the third year, and I am now back for a master’s degree in robotics.',
      es: 'La escuela de ingeniería y arquitectura de la Universidad de Zaragoza, en el campus Río Ebro. Aquí cursé el grado, salvo el tercer año, y ahora he vuelto para hacer un máster en robótica.',
    },
    programmes: [
      {
        degree: {
          en: "Master's Degree in Robotics, Graphics and Computer Vision",
          es: 'Máster Universitario en Robótica, Gráficos y Visión por Computador',
        },
        track: { en: 'Robotics', es: 'Robótica' },
        start: '2025-09',
        end: null,
      },
      {
        degree: {
          en: "Bachelor's Degree in Computer Engineering",
          es: 'Grado en Ingeniería Informática',
        },
        track: { en: 'Information Systems', es: 'Sistemas de Información' },
        start: '2020-09',
        end: '2025-01',
        note: {
          en: 'Third year taken at University College Cork.',
          es: 'Tercer curso realizado en University College Cork.',
        },
        subjects: bachelorSubjects,
      },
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
    location: { en: 'Cork, Ireland', es: 'Cork, Irlanda' },
    description: {
      en: 'I spent the third year of my bachelor at UCC on an Erasmus exchange, taking modules from its Computer Science programme. It was where I first worked with artificial intelligence.',
      es: 'Pasé el tercer curso del grado en UCC con una beca Erasmus, cursando asignaturas de su programa de Computer Science. Allí trabajé por primera vez con inteligencia artificial.',
    },
    programmes: [
      {
        degree: { en: 'Erasmus exchange year, Computer Science', es: 'Año de intercambio Erasmus, Computer Science' },
        start: '2022-09',
        end: '2023-06',
        subjects: uccSubjects,
      },
    ],
  },
  {
    id: 'maristas',
    shortName: 'El Pilar Maristas',
    name: { en: 'El Pilar Maristas School', es: 'Colegio El Pilar Maristas' },
    photos: [],
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
    description: {
      en: 'Secondary school, finishing with the technology track of the Spanish baccalaureate.',
      es: 'Educación secundaria, terminando con el Bachillerato Tecnológico.',
    },
    programmes: [
      {
        degree: { en: 'Baccalaureate, technology track', es: 'Bachillerato Tecnológico' },
        end: '2020-06',
        note: { en: 'Graduated with honours, final grade 10/10.', es: 'Matrícula de Honor, nota final 10.' },
      },
    ],
  },
];
