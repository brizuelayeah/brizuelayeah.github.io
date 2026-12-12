import type { Experience } from './types';
import amazonLogo from '../assets/logos/amazon.svg';
import bitbrainLogo from '../assets/logos/bitbrain.png';
import benkeiLogo from '../assets/logos/benkei.png';
import predictlandLogo from '../assets/logos/predictland.png';

/** Most recent first. */
export const experience: Experience[] = [
  {
    id: 'amazon',
    company: 'Amazon Logistics',
    sector: { en: 'DZG2 delivery station', es: 'Estación de reparto DZG2' },
    logo: amazonLogo,
    location: { en: 'Spain', es: 'España' },
    start: '2025-03',
    end: null,
    roles: [
      { title: { en: 'Shift Manager, Delivery Operations', es: 'Shift Manager, Operaciones de Reparto' } },
      { title: { en: 'Operations Shift Manager', es: 'Operations Shift Manager' } },
    ],
    about: {
      en: "A delivery station in Amazon's last-mile network, where parcels are sorted and handed over to the Delivery Service Partners that take them to customers.",
      es: 'Una estación de reparto de la red de última milla de Amazon, donde los paquetes se clasifican y se entregan a las empresas de reparto (Delivery Service Partners) que los llevan hasta el cliente.',
    },
    learnt: {
      en: 'As Operations Shift Manager I led a team of around ten people during high-volume events, analysing operational KPIs and allocating people and resources so the station met its delivery targets. In Delivery Operations I now work with four Delivery Service Partners on the road side of the operation: planning each day, reporting with data and negotiating changes to the delivery strategy.',
      es: 'Como Operations Shift Manager dirigí un equipo de unas diez personas en los picos de volumen, analizando los KPI operativos y repartiendo personas y recursos para que la estación cumpliera sus objetivos de entrega. En Delivery Operations trabajo ahora con cuatro Delivery Service Partners en la parte de ruta: planificación diaria, informes basados en datos y negociación de cambios en la estrategia de reparto.',
    },
    skills: [
      { en: 'Team leadership', es: 'Liderazgo de equipos' },
      { en: 'Operational KPIs', es: 'KPI operativos' },
      { en: 'Resource allocation', es: 'Asignación de recursos' },
      { en: 'Stakeholder management', es: 'Gestión de stakeholders' },
      { en: 'Data-driven negotiation', es: 'Negociación basada en datos' },
    ],
    technologies: ['excel', 'm365'],
  },
  {
    id: 'bitbrain',
    company: 'Bit&Brain Technologies',
    sector: { en: 'Neurotechnology and research', es: 'Neurotecnología e investigación' },
    logo: bitbrainLogo,
    website: 'https://www.bitbrain.com',
    location: { en: 'Zaragoza, Spain', es: 'Zaragoza, España' },
    start: '2024-09',
    end: '2025-02',
    roles: [{ title: { en: 'Data Science Intern, bachelor thesis', es: 'Becario de Ciencia de Datos, Trabajo Fin de Grado' } }],
    about: {
      en: 'Bitbrain builds EEG devices and software for measuring and analysing brain activity, and carries out its own neuroscience research.',
      es: 'Bitbrain desarrolla dispositivos EEG y software para medir y analizar la actividad cerebral, y lleva a cabo su propia investigación en neurociencia.',
    },
    learnt: {
      en: 'I wrote my bachelor thesis in the Data Science team: decoding the cognitive state of older adults from EEG recorded during sleep. I learnt to preprocess EEG signals and extract features from sleep macrostructure and microstructure, picked up the sleep neuroscience behind them, and trained and tuned both classical machine learning and deep learning classifiers. Taking part in the team\'s project meetings showed me how research projects are run from the inside.',
      es: 'Hice mi Trabajo Fin de Grado en el equipo de Data Science: decodificar el estado cognitivo de personas mayores a partir del EEG registrado durante el sueño. Aprendí a preprocesar señales EEG y extraer features de la macroestructura y la microestructura del sueño, la neurociencia del sueño que hay detrás, y a entrenar y ajustar clasificadores de machine learning clásico y de deep learning. Participar en las reuniones de proyecto del equipo me enseñó cómo funciona la investigación desde dentro.',
    },
    skills: [
      { en: 'EEG signal processing', es: 'Procesado de señal EEG' },
      { en: 'Feature extraction and selection', es: 'Extracción y selección de features' },
      { en: 'Sleep neuroscience', es: 'Neurociencia del sueño' },
      { en: 'Model evaluation and tuning', es: 'Evaluación y ajuste de modelos' },
      { en: 'Presenting results', es: 'Presentación de resultados' },
    ],
    technologies: ['python', 'pandas', 'numpy', 'scikitlearn', 'tensorflow', 'keras'],
  },
  {
    id: 'benkei',
    company: 'Benkei Consulting',
    sector: { en: 'Innovation and strategy', es: 'Innovación y estrategia' },
    logo: benkeiLogo,
    location: { en: 'Lyon, France', es: 'Lyon, Francia' },
    start: '2024-06',
    end: '2024-08',
    roles: [{ title: { en: 'Intern', es: 'Becario' } }],
    about: {
      en: 'A French consultancy that helps organisations win funding for large collaborative research projects from the European Commission, and then manages those projects.',
      es: 'Una consultora francesa que ayuda a las organizaciones a conseguir financiación de la Comisión Europea para grandes proyectos de investigación colaborativos, y después gestiona esos proyectos.',
    },
    learnt: {
      en: 'My task was to analyse use cases for generative AI in the international technical projects the company manages. It introduced me to research and development: I read AI papers, talked with colleagues from very different fields (PhDs, engineers, biologists) and learnt how project management methodologies keep many partners on schedule. Working in English every day took my level to professional proficiency.',
      es: 'Mi tarea fue analizar casos de uso de la IA generativa en los proyectos técnicos internacionales que gestiona la empresa. Me introdujo en el mundo de la I+D: leí artículos de IA, hablé con compañeros de campos muy distintos (doctores, ingenieros, biólogos) y aprendí cómo las metodologías de gestión de proyectos mantienen a muchos socios dentro de plazo. Trabajar en inglés a diario llevó mi nivel a un uso profesional.',
    },
    skills: [
      { en: 'Generative AI use cases', es: 'Casos de uso de IA generativa' },
      { en: 'Project management', es: 'Gestión de proyectos' },
      { en: 'Reading research papers', es: 'Lectura de artículos científicos' },
      { en: 'Working in English', es: 'Trabajo en inglés' },
    ],
    technologies: ['m365'],
  },
  {
    id: 'predictland',
    company: 'PredictLand AI',
    sector: { en: 'AI and big data consulting', es: 'Consultoría de IA y big data' },
    logo: predictlandLogo,
    location: { en: 'Spain', es: 'España' },
    start: '2023-06',
    end: '2023-08',
    roles: [{ title: { en: 'Intern', es: 'Becario' } }],
    about: {
      en: 'A consultancy that uses data and artificial intelligence to help large companies sell more, reduce product waste and automate tasks.',
      es: 'Una consultora que usa datos e inteligencia artificial para ayudar a grandes empresas a vender más, reducir el desperdicio de producto y automatizar tareas.',
    },
    learnt: {
      en: 'My first job in IT. I helped build an internal framework that automates the data pipeline and makes it easier for the data scientists to connect to the main cloud providers, which is how I got to know Azure, AWS and Google Cloud. I also saw how projects are organised in a consulting company.',
      es: 'Mi primer trabajo en informática. Ayudé a desarrollar un framework interno que automatiza el pipeline de datos y facilita a los data scientists la conexión con los principales proveedores cloud, y así conocí Azure, AWS y Google Cloud. También vi cómo se organizan los proyectos en una consultora.',
    },
    skills: [
      { en: 'Data pipelines', es: 'Pipelines de datos' },
      { en: 'Cloud providers', es: 'Proveedores cloud' },
      { en: 'Consulting projects', es: 'Proyectos de consultoría' },
    ],
    technologies: ['azure', 'aws', 'gcp'],
  },
];
