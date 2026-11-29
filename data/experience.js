/*
 * data/experience.js — Experiencia laboral, prácticas, voluntariados y trabajo independiente.
 *
 * Campos: id, role, organization, type ('job' | 'internship' | 'volunteer' | 'freelance'),
 *   start ('AAAA-MM'), end ('AAAA-MM'), current (true si sigue vigente), location (opcional),
 *   logo {src, alt} (logo cuadrado de la organización, opcional), bullets[], visible, featured, order (opcional)
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.experience = [
  {
    id: 'soaint-people-trainee',
    role: 'People Trainee',
    organization: 'SOAINT PERU S.A.C.',
    type: 'job',
    logo: { src: 'assets/img/logos/soaint.webp', alt: '' },
    start: '2026-04',
    end: '2026-10',
    bullets: [
      'Lideré el proyecto de actualización de cláusulas contractuales, automatizando la generación de documentos y monitoreando las interacciones y el estado de firmas de cada colaborador.',
      'Desarrollé herramientas y scripts de automatización para optimizar flujos de trabajo repetitivos, con soporte técnico directo al área y a líderes administrativos.',
      'Automaticé flujos de comunicación masiva y personalizada por correo y chat, según las necesidades de cada campaña o proceso.',
      'Gestioné la estructuración y actualización continua de bases de datos del personal (internas y oficiales), garantizando integridad y exactitud de la información.',
      'Diseñé un dashboard analítico para el control del pasivo vacacional que clasifica automáticamente el riesgo de acumulación, para apoyar la planificación de descansos y backups.'
    ],
    visible: true,
    featured: true
  },
  {
    id: 'carabayllo-psychology-intern',
    role: 'Interno de Psicología',
    organization: 'Centro de Salud Mental Comunitario Carabayllo',
    type: 'internship',
    logo: { src: 'assets/img/logos/carabayllo.webp', alt: '' },
    start: '2025-01',
    end: '2025-12',
    bullets: [
      'Conduje entrevistas, evaluaciones e intervenciones psicológicas adaptadas a cada usuario, y participé en juntas de análisis de casos, evaluaciones integrales y visitas domiciliarias en un enfoque multidisciplinario.',
      'Diseñé y ejecuté talleres grupales (lectoescritura, adulto mayor, adolescentes con TEA) con recursos tecnológicos y estrategias metodológicas para potenciar la socialización, la estimulación cognitiva y la autonomía.',
      'Analicé historias clínicas y bases de datos para detectar patrones de asistencia irregular y gestionar la revinculación de usuarios, apoyando el cumplimiento de indicadores de producción.',
      'Desarrollé dos aplicaciones de escritorio en Python (generador de sílabas y generador de operaciones) para la práctica del taller de lectoescritura y cálculo, del que era responsable, y las publiqué como código abierto en GitHub.'
    ],
    visible: true,
    featured: true
  },
  {
    id: 'konecta-financial-support',
    role: 'Asesor de Soporte en Canales Digitales (Edenred)',
    organization: 'Konecta BTO, S.L. Sucursal en Perú',
    type: 'job',
    logo: { src: 'assets/img/logos/konecta.webp', alt: '' },
    start: '2024-01',
    end: '2024-03',
    bullets: [
      'Atención a usuarios y resolución de incidencias en plataformas digitales y canales de soporte operativo.'
    ],
    visible: true,
    featured: false
  },
  {
    id: 'covisian-digital-support',
    role: 'Asesor de Soporte Financiero (BBVA)',
    organization: 'Covisian España S.L.',
    type: 'job',
    logo: { src: 'assets/img/logos/covisian.webp', alt: '' },
    start: '2023-03',
    end: '2023-05',
    bullets: [
      'Brindé soporte técnico y gestioné incidencias en banca digital y servicios financieros, resolviendo problemas en canales digitales y mejorando la experiencia del usuario con una comunicación efectiva.'
    ],
    visible: true,
    featured: false
  },

  /* ---------- BORRADORES (visible:false hasta completarlos) ---------- */
  {
    id: 'freelance-research-support',
    role: 'Analista estadístico independiente (asesoría de investigación)',
    organization: 'Clientes confidenciales',
    type: 'freelance',
    start: '',
    end: '',
    bullets: [
      '[COMPLETAR] Qué análisis hacías, con qué herramientas y cuántos casos. Sin nombres de clientes, universidades ni títulos de tesis.'
    ],
    visible: false,
    featured: false
  }
];
