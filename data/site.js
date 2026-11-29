/*
 * data/site.js — Configuración general y datos de perfil.
 * Aquí se decide qué secciones existen y cuántos elementos salen en el inicio.
 * Guía completa de campos: AGENTS.md
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.site = {
  profile: {
    shortName: 'Benny Rojas',                       // Se muestra en la barra de navegación
    fullName: 'Benny Ronaldo Rojas Villadeza',      // Se muestra en el pie y en el título
    initials: 'BR',                                  // Se usa si no hay foto
    photo: 'assets/img/perfil.webp',                 // Vacío = se muestran las iniciales
    photoAlt: 'Retrato de Benny Rojas',
    title: 'Psicología · Análisis de datos · Automatización',
    headline: 'Automatizo procesos, analizo datos y construyo herramientas interactivas.',
    summary:
      'Egresado de Psicología con perfil técnico en programación y analítica. Aplico código para eliminar tareas repetitivas, dar rigor a la investigación cuantitativa y transformar datos organizacionales en soluciones funcionales.',
    availability: [
      'Abierto a puestos de People Analytics, análisis de datos, automatización de procesos y administración de personal.',
      'Lima, Perú.'
    ],
    cvUrl: ''                                        // Ej.: 'assets/cv/CV_publico.pdf' (SIN celular). Vacío = botón oculto
  },

  contact: {
    linkedin: 'https://www.linkedin.com/in/bennyrojas/',
    github: 'https://github.com/begsbenny'
  },

  // Una sección con visible:false desaparece del menú, del inicio y de su página.
  sections: {
    projects: { visible: true },
    experience: { visible: true },
    education: { visible: true }
  },

  settings: {
    lang: 'es',
    // Cuántos elementos destacados (featured:true) se muestran en el inicio.
    home: { projects: 3, experience: 2, education: 3 },
    // Una categoría solo aparece en los filtros si tiene al menos esta cantidad de proyectos visibles.
    minProjectsPerCategory: 1,
    categories: [
      { id: 'data-analysis', label: 'Análisis de datos' },
      { id: 'machine-learning', label: 'Machine learning' },
      { id: 'tools', label: 'Herramientas y automatización' }
    ]
  }
};
