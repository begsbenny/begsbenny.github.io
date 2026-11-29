/*
 * js/blocks.js — Bloques de contenido y pestañas para proyectos con "tabs" (por ejemplo, de análisis de datos).
 * Cada pestaña de data/projects.js trae una lista de bloques { type, ... }. Aquí solo hay lógica de
 * presentación: el contenido siempre viene de data/. Todo se dibuja con Portfolio.h() (texto seguro).
 * Tipos de bloque: paragraphs, list, table, facts, stats, image, gallery, annotated, code, video, callout.
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});
  var h = P.h;
  var t = P.t;
  var C = P.components;
  var B = (P.blocks = {});
  var R = {};

  function heading(b) { return b.title ? h('h2', { class: 'project-block-title' }, b.title) : null; }
  function box(b, content) { return h('div', { class: 'project-block' }, heading(b), content); }

  // Figura con botón que abre el visor de imágenes (sin salir de la página).
  function figureNode(m) {
    var src = P.safeUrl(m && m.src);
    if (!src) return null;
    var btn = h('button', {
      type: 'button', class: 'gallery-thumb',
      'aria-label': t('enlarge') + (m.alt ? ': ' + m.alt : ''), title: t('enlarge'),
      onclick: function () { C.imageViewer.show(src, m.alt || '', m.caption || ''); }
    }, h('img', { src: src, alt: m.alt || '', loading: 'lazy' }));
    return h('figure', { class: 'block-figure' }, btn, m.caption ? h('figcaption', null, m.caption) : null);
  }

  R.paragraphs = function (b) {
    var content = (b.items || []).map(function (x) { return h('p', null, x); });
    var url = b.link && P.safeUrl(b.link.url);
    if (url && b.link.label) {
      content.push(h('p', { class: 'actions' }, h('a', {
        class: 'btn', href: url, target: '_blank', rel: 'noopener noreferrer'
      }, b.link.label)));
    }
    return box(b, content);
  };

  R.list = function (b) {
    return box(b, h(b.ordered ? 'ol' : 'ul', null,
      (b.items || []).map(function (x) { return h('li', null, x); })));
  };

  // La primera columna es el encabezado de cada fila. La tabla se desplaza dentro de su marco en pantallas angostas.
  R.table = function (b) {
    var head = h('thead', null, h('tr', null, (b.columns || []).map(function (c) { return h('th', { scope: 'col' }, c); })));
    var body = h('tbody', null, (b.rows || []).map(function (row) {
      return h('tr', null, row.map(function (cell, i) { return i === 0 ? h('th', { scope: 'row' }, cell) : h('td', null, cell); }));
    }));
    var table = h('table', null, b.caption ? h('caption', null, b.caption) : null, head, body);
    return box(b, h('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': b.title || t('table_label') }, table));
  };

  R.facts = function (b) {
    var dl = h('dl', { class: 'block-facts' });
    (b.items || []).forEach(function (it) { dl.appendChild(h('dt', null, it.label)); dl.appendChild(h('dd', null, it.value)); });
    return box(b, dl);
  };

  R.stats = function (b) {
    return box(b, h('ul', { class: 'stats' }, (b.items || []).map(function (it) {
      return h('li', null, h('strong', null, it.value), h('span', null, it.label));
    })));
  };

  R.image = function (b) { return box(b, figureNode(b)); };

  R.gallery = function (b) {
    return box(b, h('div', { class: 'gallery' }, (b.items || []).map(figureNode).filter(Boolean)));
  };

  // Imagen con zonas numeradas (x, y en % del ancho y el alto) y una leyenda debajo.
  // Los números sobre la imagen son decorativos: la leyenda es el contenido accesible.
  R.annotated = function (b) {
    var src = P.safeUrl(b.src);
    if (!src) return null;
    var media = h('div', { class: 'annotated-media' }, h('img', { src: src, alt: b.alt || '', loading: 'lazy' }));
    var legend = h('ol', { class: 'legend' });
    (b.markers || []).forEach(function (m, i) {
      var marker = h('span', { class: 'marker', 'aria-hidden': 'true' }, String(i + 1));
      marker.style.left = Math.max(0, Math.min(100, Number(m.x) || 0)) + '%';
      marker.style.top = Math.max(0, Math.min(100, Number(m.y) || 0)) + '%';
      media.appendChild(marker);
      legend.appendChild(h('li', null, h('span', null, h('strong', null, m.label + '. '), m.text)));
    });
    return box(b, h('figure', { class: 'annotated' },
      media,
      b.caption ? h('figcaption', null, b.caption) : null,
      h('p', { class: 'annotated-actions' }, h('button', {
        type: 'button', class: 'btn',
        onclick: function () { C.imageViewer.show(src, b.alt || '', b.caption || ''); }
      }, t('view_large'))),
      legend));
  };

  R.code = function (b) {
    return box(b, [
      b.label ? h('p', { class: 'block-label' }, b.label) : null,
      h('pre', { class: 'code', tabindex: '0' }, h('code', null, b.text || '')),
      b.caption ? h('p', { class: 'meta' }, b.caption) : null
    ]);
  };

  R.video = function (b) {
    if (!b.video || !/^[\w-]{6,20}$/.test(b.video.youtubeId || '')) return null;
    return box(b, C.videoPlayer(b.video, b.title || ''));
  };

  R.callout = function (b) { return h('p', { class: 'callout', role: 'note' }, b.text); };

  B.types = Object.keys(R);

  B.render = function (b) {
    var fn = b && R[b.type];
    if (!fn) {
      if (window.console) console.warn('Portfolio: tipo de bloque desconocido: ' + (b && b.type));
      return null;
    }
    return fn(b);
  };

  // ---------- Pestañas accesibles (role tablist, flechas, Inicio y Fin) ----------
  B.tabs = function (p) {
    var tabs = (p.tabs || []).filter(function (tab) { return tab && tab.id && tab.label; });
    var wanted = P.getParam('tab');
    var current = 0;
    tabs.forEach(function (tab, i) { if (tab.id === wanted) current = i; });

    var list = h('div', { class: 'tablist', role: 'tablist', 'aria-label': t('tabs_label') });
    var buttons = [];
    var panels = [];

    function select(i, focus) {
      current = i;
      buttons.forEach(function (btn, k) {
        btn.setAttribute('aria-selected', String(k === i));
        btn.setAttribute('tabindex', k === i ? '0' : '-1');
        panels[k].hidden = k !== i;
      });
      if (focus) buttons[i].focus();
    }

    tabs.forEach(function (tab, i) {
      var tabId = 'tab-' + tab.id;
      var panelId = 'panel-' + tab.id;
      var btn = h('button', {
        type: 'button', class: 'tab', role: 'tab', id: tabId,
        'aria-controls': panelId, 'aria-selected': 'false', tabindex: '-1',
        onclick: function () {
          select(i, false);
          try { // Guarda la pestaña en la dirección (?tab=) para poder compartir el enlace.
            var params = new URLSearchParams(window.location.search);
            if (i === 0) params.delete('tab'); else params.set('tab', tab.id);
            var qs = params.toString();
            history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
          } catch (e) { /* abierto desde archivo local: se ignora */ }
        }
      }, tab.label);
      var panel = h('div', { class: 'tabpanel', role: 'tabpanel', id: panelId, 'aria-labelledby': tabId, tabindex: '0', hidden: true },
        (tab.blocks || []).map(B.render));
      buttons.push(btn);
      panels.push(panel);
      list.appendChild(btn);
    });

    list.addEventListener('keydown', function (e) {
      var n = tabs.length;
      var next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % n;
      else if (e.key === 'ArrowLeft') next = (current - 1 + n) % n;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = n - 1;
      if (next === null) return;
      e.preventDefault();
      select(next, true);
    });

    select(current, false);
    return h('div', { class: 'project-tabs' }, list, panels);
  };
})();
