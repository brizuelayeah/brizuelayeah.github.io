import type { Institution, Study, StudyLevel, Subject } from './types';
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

/** Master study plan, taught in English: subjects keep their official English names. */
const m = (name: string, technologies: Subject['technologies']): Subject => ({ name: { en: name, es: name }, technologies });

const masterSubjects: Subject[] = [
  m('Autonomous Robots', ['ros2', 'python', 'cpp', 'gazebo']),
  m('Computer Vision', ['python', 'pytorch', 'opencv', 'numpy', 'scipy', 'matplotlib', 'colmap']),
  m('Machine Learning', ['python', 'jupyter', 'numpy', 'scikitlearn', 'tensorflow', 'pytorch', 'matplotlib']),
  m('Modeling and Simulation of Appearance', ['cpp', 'eigen', 'blender']),
  m('Programming and Architecture of Computing Systems', ['cpp', 'c', 'eigen', 'opencl']),
  m('Computational Imaging', ['matlab', 'python', 'numpy']),
  m('Simultaneous Localization and Mapping', ['cpp', 'matlab', 'eigen', 'opencv']),
  m('Advanced SLAM', ['python', 'open3d', 'numpy', 'matplotlib']),
  m('Research and Innovation Activities', ['latex']),
];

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
  s(4, 'Legacy Systems', 'Sistemas Legados', ['python', 'audacity']),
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

export const institutions: Institution[] = [
  {
    id: 'eina',
    shortName: 'EINA',
    name: {
      en: 'School of Engineering and Architecture (EINA), University of Zaragoza',
      es: 'Escuela de Ingeniería y Arquitectura (EINA), Universidad de Zaragoza',
    },
    logo: einaLogo,
    website: 'https://eina.unizar.es',
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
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
  },
  {
    id: 'ucc',
    shortName: 'UCC',
    name: { en: 'University College Cork', es: 'University College Cork' },
    logo: uccLogo,
    website: 'https://www.ucc.ie',
    location: { en: 'Cork, Ireland', es: 'Cork, Irlanda' },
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
  },
  {
    id: 'maristas',
    shortName: 'El Pilar Maristas',
    name: { en: 'El Pilar Maristas School', es: 'Colegio El Pilar Maristas' },
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
    photos: [],
  },
];

export const levelOrder: StudyLevel[] = ['master', 'bachelor', 'school'];

/** Most recent first within each level. */
export const studies: Study[] = [
  {
    id: 'msc-rgcv',
    level: 'master',
    institution: 'eina',
    degree: {
      en: "Master's Degree in Robotics, Graphics and Computer Vision",
      es: 'Máster Universitario en Robótica, Gráficos y Visión por Computador',
    },
    track: { en: 'Robotics', es: 'Robótica' },
    start: '2025-09',
    end: null,
    description: {
      en: 'A 90-credit master’s at the University of Zaragoza, taught in English. I follow the Robotics track, together with subjects in computer vision, machine learning and graphics.',
      es: 'Un máster de 90 créditos de la Universidad de Zaragoza, impartido en inglés. Sigo la especialidad de Robótica, junto con asignaturas de visión por computador, aprendizaje automático y gráficos.',
    },
    subjects: masterSubjects,
  },
  {
    id: 'bsc-computer-engineering',
    level: 'bachelor',
    institution: 'eina',
    degree: {
      en: "Bachelor's Degree in Computer Engineering",
      es: 'Grado en Ingeniería Informática',
    },
    track: { en: 'Information Systems', es: 'Sistemas de Información' },
    start: '2020-09',
    end: '2025-01',
    description: {
      en: 'The engineering and architecture school of the University of Zaragoza, on the Río Ebro campus. I took the first, second and fourth years here and finished with my bachelor thesis at Bitbrain.',
      es: 'La escuela de ingeniería y arquitectura de la Universidad de Zaragoza, en el campus Río Ebro. Aquí cursé primero, segundo y cuarto, y terminé con mi Trabajo Fin de Grado en Bitbrain.',
    },
    note: {
      en: 'Third year taken at University College Cork.',
      es: 'Tercer curso realizado en University College Cork.',
    },
    subjects: bachelorSubjects,
  },
  {
    id: 'erasmus-ucc',
    level: 'bachelor',
    institution: 'ucc',
    degree: { en: 'Erasmus exchange year, Computer Science', es: 'Año de intercambio Erasmus, Computer Science' },
    start: '2022-09',
    end: '2023-06',
    description: {
      en: 'I spent the third year of my bachelor at UCC on an Erasmus exchange, taking modules from its Computer Science programme. It was where I first worked with artificial intelligence.',
      es: 'Pasé el tercer curso del grado en UCC con una beca Erasmus, cursando asignaturas de su programa de Computer Science. Allí trabajé por primera vez con inteligencia artificial.',
    },
    subjects: uccSubjects,
  },
  {
    id: 'baccalaureate',
    level: 'school',
    institution: 'maristas',
    degree: { en: 'Baccalaureate, technology track', es: 'Bachillerato Tecnológico' },
    end: '2020-06',
    description: {
      en: 'Secondary school, finishing with the technology track of the Spanish baccalaureate.',
      es: 'Educación secundaria, terminando con el Bachillerato Tecnológico.',
    },
    note: { en: 'Graduated with honours, final grade 10/10.', es: 'Matrícula de Honor, nota final 10.' },
  },
];

export function institutionOf(study: Study) {
  const inst = institutions.find((i) => i.id === study.institution);
  if (!inst) throw new Error(`Unknown institution "${study.institution}" in study "${study.id}"`);
  return inst;
}
