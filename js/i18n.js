/*
 * js/i18n.js — Textos de la interfaz.
 * Los textos del contenido (proyectos, experiencia, etc.) viven en /data; aquí solo están
 * los textos fijos de la interfaz. Para agregar un idioma: ver AGENTS.md, sección "Idiomas".
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});

  var STRINGS = {
    es: {
      skip: 'Saltar al contenido',
      nav_label: 'Navegación principal',
      nav_projects: 'Proyectos',
      nav_experience: 'Experiencia',
      nav_education: 'Formación y logros',
      nav_contact: 'Contacto',
      menu: 'Menú',
      menu_close: 'Cerrar menú',
      theme_to_dark: 'Activar modo oscuro',
      theme_to_light: 'Activar modo claro',
      present: 'actualidad',

      see_projects: 'Ver proyectos',
      download_cv: 'Descargar CV',
      view_all_projects: 'Ver todos los proyectos',
      view_all_experience: 'Ver experiencia completa',
      view_all_education: 'Ver formación y logros',

      projects_title: 'Proyectos',
      projects_lead: 'Análisis de datos, machine learning y herramientas. Filtra por categoría.',
      home_projects_lead: 'Una selección. El resto está en la página de proyectos.',
      filter_label: 'Filtrar proyectos por categoría',
      filter_all: 'Todos',
      empty_projects: 'Pronto habrá proyectos en esta categoría.',

      experience_title: 'Experiencia',
      experience_lead: 'Trabajo, prácticas y voluntariados con responsabilidad real.',
      education_title: 'Formación y logros',
      education_lead: 'Estudios, certificaciones y reconocimientos.',

      kind_degree: 'Estudios',
      kind_certification: 'Certificados',
      kind_award: 'Logros y reconocimientos',
      kind_study_group: 'Grupos de estudio',
      type_internship: 'Prácticas',
      type_volunteer: 'Voluntariado',
      type_freelance: 'Trabajo independiente',

      credential: 'ID de credencial',
      verify: 'Ver certificado',
      certificate_of: 'Certificado de',

      back_to_projects: '← Volver a proyectos',
      view_project: 'Ver proyecto',
      view_repo: 'Ver código en GitHub',
      enlarge: 'Ampliar captura',
      close_viewer: 'Cerrar visor de imagen',
      detail_demo: 'Demostración',
      detail_problem: 'El problema',
      detail_context: 'Dónde lo usé',
      detail_features: 'Qué hace',
      detail_media: 'Capturas',
      detail_structure: 'Cómo está organizado',
      detail_decisions: 'Decisiones técnicas',
      detail_run: 'Cómo ejecutarlo',
      detail_about: 'Acerca del proyecto',
      download_title: 'Descargar',
      showcase_problem: 'Problema',
      showcase_solution: 'Solución',
      showcase_result: 'Resultado',
      showcase_metrics_title: 'Cifras clave',
      showcase_proof_title: 'Qué demuestra este proyecto',
      showcase_details_title: 'Detalles técnicos',
      showcase_license_title: 'Ficha técnica y licencia',
      check_download: 'Comprobar la descarga',
      check_download_explanation: 'Sirve para comprobar que el archivo descargado es exactamente el que publiqué. Se calcula sobre el .zip, no sobre el .exe. En Windows se puede comprobar con PowerShell: Get-FileHash NombreDelArchivo.zip -Algorithm SHA256',
      video_play: 'Reproducir video',
      video_file_note: 'Para ver el video, abre el sitio con un servidor local o desde la versión publicada.',
      tabs_label: 'Secciones del proyecto',
      view_large: 'Ver en grande',
      table_label: 'Tabla de datos',
      spec_title: 'Ficha técnica',
      spec_version: 'Versión',
      spec_platform: 'Plataforma',
      spec_tools: 'Herramientas',
      spec_license: 'Licencia',
      spec_usage: 'Uso real',
      project_nav: 'Otros proyectos',
      prev_project: 'Proyecto anterior',
      next_project: 'Siguiente proyecto',
      not_found: 'No encontramos este proyecto.',
      tools: 'Herramientas',
      video_title: 'Video de demostración',

      contact_title: 'Contacto',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      footer_note: 'Todos los derechos reservados.'
    }
  };

  // Devuelve el texto en el idioma activo; si falta, usa español; si tampoco existe, devuelve la clave.
  P.t = function (key) {
    var lang = (P.site && P.site.settings && P.site.settings.lang) || 'es';
    var dict = STRINGS[lang] || STRINGS.es;
    if (dict[key] !== undefined) return dict[key];
    return STRINGS.es[key] !== undefined ? STRINGS.es[key] : key;
  };

  // Indica si existe una clave de texto (útil para etiquetas opcionales).
  P.hasText = function (key) {
    return STRINGS.es[key] !== undefined;
  };

  // Permite registrar otro idioma desde un archivo aparte (ej. js/i18n.en.js).
  P.registerStrings = function (lang, dict) {
    STRINGS[lang] = dict;
  };
})();
