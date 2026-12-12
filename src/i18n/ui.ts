import type { L, Lang, YearMonth } from '../data/types';

export const langs: Lang[] = ['en', 'es'];

export type PageKey = 'home' | 'experience' | 'education' | 'projects' | 'contact';

export const navPages: Exclude<PageKey, 'home'>[] = ['experience', 'education', 'projects', 'contact'];

const strings = {
  'nav.home': { en: 'Home', es: 'Inicio' },
  'nav.experience': { en: 'Experience', es: 'Experiencia' },
  'nav.education': { en: 'Education', es: 'Formación' },
  'nav.projects': { en: 'Projects', es: 'Proyectos' },
  'nav.contact': { en: 'Contact', es: 'Contacto' },
  'nav.label': { en: 'Main', es: 'Principal' },
  'lang.label': { en: 'Language', es: 'Idioma' },
  'lang.switchTo': { en: 'Leer en español', es: 'Read in English' },

  'home.title': { en: 'Óscar Brizuela', es: 'Óscar Brizuela' },
  'home.description': {
    en: 'Education, experience, skills and projects of Óscar Brizuela, computer engineer.',
    es: 'Formación, experiencia, conocimientos y proyectos de Óscar Brizuela, ingeniero informático.',
  },
  'home.photoLabel': { en: 'Photo', es: 'Foto' },
  'home.writeToMe': { en: 'Write to me', es: 'Escríbeme' },
  'home.skills': { en: 'Skills', es: 'Conocimientos' },
  'home.skillsNote': {
    en: 'Every technology used in the experience, studies and projects listed on this site.',
    es: 'Todas las tecnologías que aparecen en la experiencia, los estudios y los proyectos de esta web.',
  },
  'home.index': { en: 'On this site', es: 'En esta web' },
  'home.index.experience': {
    en: 'Companies I have worked with, my roles and what I learnt at each.',
    es: 'Empresas en las que he trabajado, mis puestos y lo que aprendí en cada una.',
  },
  'home.index.education': {
    en: 'Universities, the subjects I took and the languages I speak.',
    es: 'Universidades, las asignaturas que cursé y los idiomas que hablo.',
  },
  'home.index.projects': {
    en: 'Personal, business and college projects, with the tools behind them.',
    es: 'Proyectos personales, de negocio y de universidad, con las herramientas usadas.',
  },
  'home.index.contact': {
    en: 'A form that sends your message straight to my inbox.',
    es: 'Un formulario que envía tu mensaje directamente a mi correo.',
  },

  'cat.language': { en: 'Languages', es: 'Lenguajes' },
  'cat.data': { en: 'Data and machine learning', es: 'Datos y aprendizaje automático' },
  'cat.vision': { en: 'Robotics, vision and graphics', es: 'Robótica, visión y gráficos' },
  'cat.web': { en: 'Web and mobile', es: 'Web y móvil' },
  'cat.systems': { en: 'Systems, cloud and hardware', es: 'Sistemas, cloud y hardware' },
  'cat.tools': { en: 'Tools', es: 'Herramientas' },

  'date.present': { en: 'Present', es: 'Actualidad' },

  'exp.title': { en: 'Experience', es: 'Experiencia' },
  'exp.lede': {
    en: 'Where I have worked, what I did there and what I took away from it.',
    es: 'Dónde he trabajado, qué hice y qué me llevé de cada sitio.',
  },
  'exp.volunteering': {
    en: 'I have also volunteered in two Erasmus+ social projects, in Turkey and Italy.',
    es: 'También he participado como voluntario en dos proyectos sociales Erasmus+, en Turquía e Italia.',
  },
  'exp.learnt': { en: 'What I learnt', es: 'Lo que aprendí' },
  'exp.technologies': { en: 'Technologies', es: 'Tecnologías' },

  'edu.title': { en: 'Education', es: 'Formación' },
  'edu.lede': {
    en: 'Where I have studied, the subjects of my degree and the languages I speak.',
    es: 'Dónde he estudiado, las asignaturas de mi grado y los idiomas que hablo.',
  },
  'edu.studyPlan': { en: 'Study plan', es: 'Plan de estudios' },
  'edu.subjects': { en: 'subjects', es: 'asignaturas' },
  'edu.projects': { en: 'Projects', es: 'Proyectos' },
  'edu.year': { en: 'Year', es: 'Curso' },
  'edu.subject': { en: 'Subject', es: 'Asignatura' },
  'edu.technologies': { en: 'Technologies', es: 'Tecnologías' },
  'edu.languages': { en: 'Languages', es: 'Idiomas' },
  'edu.website': { en: 'Website', es: 'Web' },
  'edu.year.1': { en: 'First', es: 'Primero' },
  'edu.year.2': { en: 'Second', es: 'Segundo' },
  'edu.year.3': { en: 'Third', es: 'Tercero' },
  'edu.year.4': { en: 'Fourth', es: 'Cuarto' },
  'edu.year.5': { en: 'Fifth', es: 'Quinto' },
  'edu.ord.1': { en: '1st', es: '1.º' },
  'edu.ord.2': { en: '2nd', es: '2.º' },
  'edu.ord.3': { en: '3rd', es: '3.º' },
  'edu.ord.4': { en: '4th', es: '4.º' },
  'edu.ord.5': { en: '5th', es: '5.º' },
  'edu.track': { en: 'Track', es: 'Mención' },
  'edu.level.master': { en: "Master's degree", es: 'Máster' },
  'edu.level.bachelor': { en: "Bachelor's degree", es: 'Grado' },
  'edu.level.school': { en: 'Secondary school', es: 'Educación secundaria' },
  'edu.graduated': { en: 'Finished', es: 'Finalizado' },

  'proj.title': { en: 'Projects', es: 'Proyectos' },
  'proj.lede': {
    en: 'Things I have built on my own, for clients and at university. Most college reports are written in Spanish.',
    es: 'Lo que he construido por mi cuenta, para clientes y en la universidad.',
  },
  'proj.filter': { en: 'Show', es: 'Mostrar' },
  'proj.search': { en: 'Search projects', es: 'Buscar proyectos' },
  'proj.searchPlaceholder': { en: 'Search projects by name', es: 'Buscar proyectos por nombre' },
  'proj.suggestions': { en: 'Matching projects', es: 'Proyectos que coinciden' },
  'proj.noResults': { en: 'No project matches that name.', es: 'Ningún proyecto coincide con ese nombre.' },
  'proj.all': { en: 'All', es: 'Todos' },
  'proj.tag.personal': { en: 'Personal', es: 'Personal' },
  'proj.tag.business': { en: 'Business', es: 'Negocio' },
  'proj.tag.college': { en: 'College', es: 'Universidad' },
  'proj.repo': { en: 'Code on GitHub', es: 'Código en GitHub' },
  'proj.demo': { en: 'Live', es: 'Ver en línea' },
  'proj.report': { en: 'Report', es: 'Memoria' },
  'proj.slides': { en: 'Slides', es: 'Presentación' },
  'proj.file': { en: 'File', es: 'Archivo' },
  'proj.inSpanish': { en: 'in Spanish', es: 'en español' },
  'proj.inEnglish': { en: 'in English', es: 'en inglés' },
  'proj.courseYear': { en: 'year', es: 'curso' },
  'proj.github.title': { en: 'More on GitHub', es: 'Más en GitHub' },
  'proj.github.text': {
    en: 'Smaller experiments, coursework and the source code of this site.',
    es: 'Experimentos más pequeños, trabajos de clase y el código de esta web.',
  },

  'contact.title': { en: 'Contact', es: 'Contacto' },
  'contact.lede': {
    en: 'Write to me about a job, a project or anything on this site. The message goes straight to my inbox and I usually answer within a few days.',
    es: 'Escríbeme sobre un trabajo, un proyecto o cualquier cosa de esta web. El mensaje llega directamente a mi correo y suelo responder en unos días.',
  },
  'contact.elsewhere': { en: 'You can also find me on', es: 'También estoy en' },
  'contact.and': { en: 'and', es: 'y' },
  'contact.name': { en: 'Name', es: 'Nombre' },
  'contact.email': { en: 'Email', es: 'Correo electrónico' },
  'contact.subject': { en: 'Subject', es: 'Asunto' },
  'contact.message': { en: 'Message', es: 'Mensaje' },
  'contact.send': { en: 'Send message', es: 'Enviar mensaje' },
  'contact.sending': { en: 'Sending…', es: 'Enviando…' },
  'contact.success': {
    en: 'Thanks, your message has been sent. I will reply to the address you gave.',
    es: 'Gracias, tu mensaje se ha enviado. Te responderé a la dirección que has indicado.',
  },
  'contact.error': {
    en: 'The message could not be sent. Please try again in a moment, or reach me on LinkedIn.',
    es: 'No se ha podido enviar el mensaje. Inténtalo de nuevo en un momento o escríbeme por LinkedIn.',
  },
  'contact.notConfigured': {
    en: 'The contact form is not connected yet. Until it is, please reach me on LinkedIn.',
    es: 'El formulario de contacto aún no está conectado. Mientras tanto, escríbeme por LinkedIn.',
  },
  'contact.subjectPrefix': { en: 'Portfolio', es: 'Portfolio' },

  'notFound.title': { en: 'Page not found', es: 'Página no encontrada' },
  'notFound.text': {
    en: 'There is nothing at this address.',
    es: 'No hay nada en esta dirección.',
  },
  'notFound.back': { en: 'Go to the home page', es: 'Ir a la página de inicio' },
} satisfies Record<string, L>;

export type StringKey = keyof typeof strings;

export function useT(lang: Lang) {
  return (key: StringKey) => strings[key][lang];
}

/** Picks the right language from a bilingual value. */
export function pick(value: L, lang: Lang) {
  return value[lang];
}

export function pagePath(lang: Lang, page: PageKey) {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return page === 'home' ? `${prefix}/` : `${prefix}/${page}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

const locales: Record<Lang, string> = { en: 'en-US', es: 'es-ES' };

export function formatMonth(ym: YearMonth, lang: Lang) {
  const [y, m] = ym.split('-').map(Number);
  const text = new Intl.DateTimeFormat(locales[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
  return text.charAt(0).toUpperCase() + text.slice(1).replace('.', '');
}

export function formatRange(start: YearMonth, end: YearMonth | null, lang: Lang) {
  const t = useT(lang);
  return `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : t('date.present')}`;
}
