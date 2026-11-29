/*
 * js/utils.js — Utilidades pequeñas, sin dependencias.
 * Regla de seguridad: el contenido NUNCA se inserta con innerHTML; se usa h() (textContent).
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});

  // Crea elementos del DOM de forma segura.
  // Ejemplo: h('a', { href: 'x.html', class: 'btn' }, 'Texto', otroNodo)
  P.h = function (tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (name) {
        var value = attrs[name];
        if (value === false || value === null || value === undefined) return;
        if (name === 'class') el.className = value;
        else if (name.indexOf('on') === 0 && typeof value === 'function') el.addEventListener(name.slice(2), value);
        else el.setAttribute(name, value === true ? '' : value);
      });
    }
    for (var i = 2; i < arguments.length; i++) appendChild(el, arguments[i]);
    return el;
  };

  function appendChild(el, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) {
      child.forEach(function (c) { appendChild(el, c); });
      return;
    }
    el.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
  }

  // Iconos SVG sencillos (trazo con currentColor, así heredan el color del botón).
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var ICONS = {
    sun: [
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['path', { d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' }]
    ],
    moon: [
      ['path', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' }]
    ]
  };

  P.icon = function (name) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    var base = { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
    Object.keys(base).forEach(function (k) { svg.setAttribute(k, base[k]); });
    (ICONS[name] || []).forEach(function (spec) {
      var el = document.createElementNS(SVG_NS, spec[0]);
      Object.keys(spec[1]).forEach(function (k) { el.setAttribute(k, spec[1][k]); });
      svg.appendChild(el);
    });
    return svg;
  };

  // Acepta solo enlaces http(s) o rutas relativas. Rechaza javascript:, data:, etc.
  P.safeUrl = function (url) {
    if (!url || typeof url !== 'string') return '';
    var u = url.trim();
    if (/^\/\//.test(u)) return '';
    if (/^https?:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return u;
  };

  var MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];

  // '2026-04' -> 'abr 2026'; '2026' -> '2026'
  P.formatMonth = function (value) {
    if (!value) return '';
    var parts = String(value).split('-');
    var month = parseInt(parts[1], 10);
    return month >= 1 && month <= 12 ? MONTHS[month - 1] + ' ' + parts[0] : parts[0];
  };

  P.formatPeriod = function (start, end, current) {
    var a = P.formatMonth(start);
    var b = current ? P.t('present') : P.formatMonth(end);
    if (a && b) return a + ' – ' + b;
    return a || b || '';
  };

  P.getParam = function (name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (e) {
      return null;
    }
  };

})();
