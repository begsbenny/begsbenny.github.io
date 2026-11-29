/*
 * js/app.js — Arranque: protege secciones apagadas, dibuja cabecera/contenido/pie y activa el tema y el menú.
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});
  var t = P.t;

  // Páginas que dependen de una sección: si la sección está apagada, se vuelve al inicio.
  var GUARD = { projects: 'projects', project: 'projects', experience: 'experience', education: 'education' };

  function setupTheme(button) {
    var root = document.documentElement;
    function current() {
      var explicit = root.getAttribute('data-theme');
      if (explicit) return explicit;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function paint() {
      var dark = current() === 'dark';
      var label = dark ? t('theme_to_light') : t('theme_to_dark');
      button.textContent = '';
      button.appendChild(P.icon(dark ? 'sun' : 'moon'));   // sol = pasar a claro; luna = pasar a oscuro
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* sin almacenamiento */ }
      paint();
    });
    paint();
  }

  function setupMenu(button) {
    var nav = document.getElementById('site-nav');
    function closeMenu() {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.textContent = t('menu');
    }

    button.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? t('menu_close') : t('menu');
    });

    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        if (nav.classList.contains('open')) closeMenu();
      });
    }
  }

  function setMeta(info) {
    if (info && info.title) document.title = info.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && info && info.description) meta.setAttribute('content', info.description);
  }

  function boot() {
    var page = document.body.getAttribute('data-page');
    if (GUARD[page] && !P.data.sectionVisible(GUARD[page])) {
      window.location.replace('index.html');
      return;
    }

    document.documentElement.lang = (P.site.settings && P.site.settings.lang) || 'es';
    document.querySelector('.skip').textContent = t('skip');

    var header = document.getElementById('site-header');
    var main = document.getElementById('main');
    var footer = document.getElementById('site-footer');

    header.appendChild(P.components.header(page));
    footer.appendChild(P.components.footer());

    main.textContent = '';
    var render = P.pages[page];
    if (render) setMeta(render(main));

    setupTheme(document.getElementById('theme-toggle'));
    setupMenu(document.getElementById('menu-toggle'));

    // Si la URL tiene un ancla, esperar a que el contenido se dibuje y luego desplazarse.
    if (window.location.hash) {
      setTimeout(function () {
        var target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView();
      }, 100);
    }
    if (/[?&]debug=1/.test(window.location.search)) P.validate();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
