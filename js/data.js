/*
 * js/data.js — Acceso a los datos y reglas de visibilidad.
 * Las páginas nunca leen window.PORTFOLIO_DATA directamente: siempre pasan por aquí.
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});
  var D = window.PORTFOLIO_DATA || {};
  var site = D.site || { profile: {}, contact: {}, sections: {}, settings: {} };
  P.site = site;

  // Un elemento solo se muestra si tiene visible:true de forma explícita (más seguro).
  function isOn(item) {
    return !!item && item.visible === true;
  }

  // Orden: primero por "order" (menor primero), luego por fecha más reciente.
  function sortItems(list, getDate) {
    return list.slice().sort(function (a, b) {
      var oa = typeof a.order === 'number' ? a.order : 1000;
      var ob = typeof b.order === 'number' ? b.order : 1000;
      if (oa !== ob) return oa - ob;
      var da = getDate(a) || '';
      var db = getDate(b) || '';
      return da < db ? 1 : da > db ? -1 : 0;
    });
  }

  function limit(list, n) {
    return typeof n === 'number' ? list.slice(0, n) : list;
  }

  // Si no hay destacados, se muestran los primeros para no dejar el bloque vacío.
  function featuredOrFirst(list, n) {
    var featured = list.filter(function (x) { return x.featured === true; });
    return limit(featured.length ? featured : list, n);
  }

  var settings = site.settings || {};
  var home = settings.home || {};

  P.data = {
    // Las secciones están activas por defecto; solo se apagan con visible:false.
    sectionVisible: function (name) {
      var s = site.sections && site.sections[name];
      return !s || s.visible !== false;
    },

    projects: function () {
      return sortItems((D.projects || []).filter(isOn), function (p) { return p.date; });
    },
    featuredProjects: function () {
      return featuredOrFirst(this.projects(), home.projects);
    },
    projectById: function (id) {
      var list = this.projects();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    },

    experience: function () {
      return sortItems((D.experience || []).filter(isOn), function (e) { return e.start; });
    },
    featuredExperience: function () {
      return featuredOrFirst(this.experience(), home.experience);
    },

    education: function () {
      return sortItems((D.education || []).filter(isOn), function (e) { return e.date || e.end || e.start; });
    },
    featuredEducation: function () {
      return featuredOrFirst(this.education(), home.education);
    },

    // Categorías con proyectos suficientes (regla minProjectsPerCategory).
    categories: function () {
      var min = typeof settings.minProjectsPerCategory === 'number' ? settings.minProjectsPerCategory : 1;
      var projects = this.projects();
      return (settings.categories || []).filter(function (c) {
        var count = projects.filter(function (p) { return p.category === c.id; }).length;
        return count >= min && count > 0;
      });
    },
    categoryLabel: function (id) {
      var list = settings.categories || [];
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].label;
      return id || '';
    }
  };

  // Revisión de calidad de los datos. Se ejecuta con ?debug=1 en la URL y escribe en la consola.
  P.validate = function () {
    var warnings = [];
    var seen = {};
    function warn(msg) { warnings.push(msg); }

    function check(collection, label, required) {
      (D[collection] || []).forEach(function (item) {
        var where = label + ' "' + (item.id || '(sin id)') + '"';
        if (!item.id) warn(where + ': falta "id".');
        else if (seen[collection + ':' + item.id]) warn(where + ': el "id" está repetido.');
        seen[collection + ':' + item.id] = true;
        required.forEach(function (field) {
          if (!item[field]) warn(where + ': falta "' + field + '".');
        });
        if (item.visible === true && JSON.stringify(item).indexOf('[COMPLETAR') !== -1) {
          warn(where + ': está visible pero todavía tiene marcadores [COMPLETAR].');
        }
      });
    }

    check('projects', 'Proyecto', ['title', 'category', 'summary']);
    check('experience', 'Experiencia', ['role', 'organization']);
    check('education', 'Formación', ['kind', 'title']);

    // Proyectos con pestañas: cada pestaña necesita id y label, sin repetirse, y solo tipos de bloque conocidos.
    (D.projects || []).forEach(function (p) {
      if (!p.tabs) return;
      var ids = {};
      p.tabs.forEach(function (tab) {
        if (!tab.id || !tab.label) warn('Proyecto "' + p.id + '": una pestaña no tiene "id" o "label".');
        if (ids[tab.id]) warn('Proyecto "' + p.id + '": la pestaña "' + tab.id + '" está repetida.');
        ids[tab.id] = true;
        (tab.blocks || []).forEach(function (b) {
          var known = P.blocks && P.blocks.types;
          if (known && known.indexOf(b.type) === -1) warn('Proyecto "' + p.id + '", pestaña "' + tab.id + '": el tipo de bloque "' + b.type + '" no existe.');
        });
      });
    });

    var validCats = (settings.categories || []).map(function (c) { return c.id; });
    (D.projects || []).forEach(function (p) {
      if (p.category && validCats.indexOf(p.category) === -1) {
        warn('Proyecto "' + p.id + '": la categoría "' + p.category + '" no existe en settings.categories.');
      }
      var links = p.links || {};
      Object.keys(links).forEach(function (k) {
        if (links[k] && !P.safeUrl(links[k])) warn('Proyecto "' + p.id + '": el enlace "' + k + '" no es válido.');
      });
    });

    if (window.console) {
      if (warnings.length) {
        console.group('Portafolio: ' + warnings.length + ' aviso(s)');
        warnings.forEach(function (w) { console.warn(w); });
        console.groupEnd();
      } else {
        console.info('Portafolio: los datos están correctos.');
      }
    }
    return warnings;
  };
})();
