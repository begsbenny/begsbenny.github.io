/*
 * data/education.js — Formación, certificados, logros y grupos de estudio.
 *
 * Campos: id, kind ('degree' | 'certification' | 'award' | 'study-group'), title, institution,
 *   status (opcional, ej. 'Egresado'), start, end, date ('AAAA' o 'AAAA-MM'),
 *   description (opcional), credentialId (opcional), url (enlace al certificado, opcional),
 *   logo {src, alt} (logo cuadrado de la institución, opcional),
 *   thumbnail {src, alt} (miniatura horizontal del certificado, opcional; al hacer clic abre la url),
 *   visible, featured, order (opcional)
 *
 * Si un certificado no tiene página pública de verificación, el PDF se guarda en
 * assets/docs/certificates/ y "url" apunta a ese PDF.
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.education = [
  /* ---------- Estudios ---------- */
  {
    id: 'psychology-unmsm',
    kind: 'degree',
    title: 'Psicología',
    institution: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    status: 'Egresado',
    start: '2021',
    end: '2026',
    logo: { src: 'assets/img/logos/unmsm.webp', alt: '' },
    visible: true,
    featured: true,
    order: 1
  },
  {
    id: 'english-icpna',
    kind: 'degree',
    title: 'Inglés, nivel avanzado',
    institution: 'Instituto Cultural Peruano Norteamericano (ICPNA)',
    status: 'Nivel avanzado completado',
    description: 'Programa de 432 horas.',
    logo: { src: 'assets/img/logos/icpna.webp', alt: '' },
    visible: true,
    featured: false,
    order: 2
  },
  {
    id: 'international-business-unmsm',
    kind: 'degree',
    title: 'Administración de Negocios Internacionales',
    institution: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    status: 'Hasta el VI ciclo',
    start: '2017',
    end: '2020',
    logo: { src: 'assets/img/logos/unmsm.webp', alt: '' },
    visible: true,
    featured: false,
    order: 3
  },

  /* ---------- Certificados (fechas según el propio certificado) ---------- */
  {
    id: 'python-developer-fcc',
    kind: 'certification',
    title: 'Python Developer',
    institution: 'freeCodeCamp',
    date: '2026-08',
    description:
      'Certificación en desarrollo con Python de más de 300 horas de estudio y práctica. Profundiza en fundamentos, bucles, diccionarios, manejo de excepciones, estructuras de datos (lineales, grafos y árboles), algoritmos, programación dinámica y POO, mediante proyectos como User Configuration Manager, Budget App, Polygon Area Calculator, Hash Table y Tower of Hanoi.',
    credentialId: 'begsbenny-pyv9',
    url: 'https://freecodecamp.org/certification/begsbenny/python-v9',
    thumbnail: { src: 'assets/img/certs/python-developer-fcc.webp', alt: 'Certificado Python Developer de freeCodeCamp' },
    visible: true,
    featured: true,
    order: 10
  },
  {
    id: 'sql-midudev',
    kind: 'certification',
    title: 'Aprende SQL',
    institution: 'midudev',
    date: '2026-10',
    description:
      'Certificación en diseño, consulta y gestión de bases de datos relacionales. Abarca consultas complejas (JOINs, subconsultas y agrupaciones), manipulación (DML) y definición estructural (DDL), SQL avanzado (CTEs, Window Functions y transacciones), optimización mediante vistas e índices e integración de MySQL y SQLite con Node.js.',
    credentialId: '7997c3bf-f29c-4548-82f3-eaa6c3468495',
    url: 'https://certificados.midudev.com/7997c3bf-f29c-4548-82f3-eaa6c3468495.pdf',
    thumbnail: { src: 'assets/img/certs/sql-midudev.webp', alt: 'Certificado Aprende SQL de midudev' },
    visible: true,
    featured: true,
    order: 11
  },
  {
    id: 'data-science-101-ibm',
    kind: 'certification',
    title: 'Data Science 101',
    institution: 'IBM / Cognitive Class',
    date: '2026-07',
    description:
      'Certificación en fundamentos de Ciencia de Datos y su integración en el entorno empresarial. Abarca conceptos base de Data Science y entorno cloud, comparación de herramientas tecnológicas del sector (R y Python), el rol del profesional de datos, casos de uso reales y estrategias de adopción en los negocios.',
    credentialId: 'ddb20f3d48a74d9c87068a24dbe403c4',
    url: 'https://courses.cognitiveclass.ai/certificates/ddb20f3d48a74d9c87068a24dbe403c4',
    thumbnail: { src: 'assets/img/certs/data-science-101-ibm.webp', alt: 'Certificado Data Science 101 de IBM y Cognitive Class' },
    visible: true,
    featured: false,
    order: 12
  },
  {
    id: 'python-101-ibm',
    kind: 'certification',
    title: 'Python 101 for Data Science',
    institution: 'IBM / Cognitive Class',
    date: '2026-01',
    description:
      'Certificación en Python para Ciencia de Datos enfocada en la manipulación, automatización y análisis de información. Abarca estructuras de datos, programación orientada a objetos (POO), manejo de archivos, gestión de datasets con Pandas, cálculo vectorial con NumPy y conexión con APIs para la extracción de datos.',
    credentialId: 'e3b32c8c004e4067b1fbfae3b99892cc',
    url: 'https://courses.cognitiveclass.ai/certificates/e3b32c8c004e4067b1fbfae3b99892cc',
    thumbnail: { src: 'assets/img/certs/python-101-ibm.webp', alt: 'Certificado Python 101 for Data Science de IBM y Cognitive Class' },
    visible: true,
    featured: false,
    order: 13
  },
  {
    id: 'pandas-kaggle',
    kind: 'certification',
    title: 'Pandas',
    institution: 'Kaggle Learn',
    date: '2026-02',
    description:
      'Formación práctica en manipulación y análisis de datos tabulares con Pandas mediante ejercicios aplicados. Abarca la creación, lectura y escritura de estructuras de datos y datasets, sentando las bases para la exploración, transformación y limpieza eficiente de información en Python.',
    url: 'https://www.kaggle.com/learn/certification/begsbenny/pandas',
    thumbnail: { src: 'assets/img/certs/pandas-kaggle.webp', alt: 'Certificado Pandas de Kaggle Learn' },
    visible: true,
    featured: false,
    order: 14
  },
  {
    id: 'power-bi-week',
    kind: 'certification',
    title: 'Semana Power BI Imparable',
    institution: 'Hazlo con Power BI',
    date: '2026-02',
    description: 'Formación práctica de 8 horas en visualización de datos y Business Intelligence con Power BI. Abarca el diseño de cuatro dashboards interactivos (comercial, productividad operativa, financiero y resumen de ventas), creación de medidas DAX (CALCULATE, SUM, DIVIDE, COUNTROWS), segmentadores dinámicos, mapas, gráficos combinados, cascadas, embudos y objetos visuales personalizados.',
    url: 'assets/docs/certificates/power-bi-week.pdf',
    thumbnail: { src: 'assets/img/certs/power-bi-week.webp', alt: 'Certificado de participación de la Semana Power BI Imparable' },
    visible: true,
    featured: false,
    order: 15
  },

  /* ---------- BORRADORES (visible:false hasta contar con el sustento) ---------- */
  {
    id: 'university-contest',
    kind: 'award',
    title: '[COMPLETAR] Nombre del concurso ganado',
    institution: '[COMPLETAR] Organizador',
    date: '',
    description: '[COMPLETAR] Qué se evaluaba y qué lugar obtuviste.',
    visible: false,
    featured: false,
    order: 5
  }
];
