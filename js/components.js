/*
 * js/components.js — Piezas reutilizables de la interfaz (cabecera, tarjetas, contacto...).
 * Cada función devuelve un nodo del DOM. No contiene contenido propio.
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});
  var h = P.h;
  var t = P.t;
  var C = (P.components = {});

  // ---------- Cabecera y pie ----------
  C.header = function (activePage) {
    var profile = P.site.profile;
    var fullName = profile.fullName || profile.shortName || '';
    var shortName = profile.shortName || profile.fullName || '';
    var items = [
      { page: 'projects', section: 'projects', key: 'nav_projects', href: 'projects.html' },
      { page: 'experience', section: 'experience', key: 'nav_experience', href: 'experience.html' },
      { page: 'education', section: 'education', key: 'nav_education', href: 'education.html' }
    ];
    var links = items
      .filter(function (i) { return P.data.sectionVisible(i.section); })
      .map(function (i) {
        var current = activePage === i.page || (i.page === 'projects' && activePage === 'project');
        return h('li', null, h('a', { href: i.href, 'aria-current': current ? 'page' : false }, t(i.key)));
      });
    links.push(h('li', null, h('a', { href: '#contacto' }, t('nav_contact'))));

    return h('div', { class: 'wrap bar-in' },
      h('a', { class: 'brand', href: 'index.html' },
        h('img', { class: 'brand-logo', src: P.safeUrl('assets/icons/favicon.svg'), alt: '' }),
        h('span', { class: 'brand-name-full' }, fullName),
        h('span', { class: 'brand-name-short' }, shortName)
      ),
      h('nav', { id: 'site-nav', 'aria-label': t('nav_label') }, h('ul', null, links)),
      h('div', { class: 'bar-actions' },
        h('button', { type: 'button', class: 'icon-btn icon-only', id: 'theme-toggle' }),
        h('button', { type: 'button', class: 'icon-btn menu-btn', id: 'menu-toggle', 'aria-expanded': 'false', 'aria-controls': 'site-nav' }, t('menu'))
      )
    );
  };

  C.footer = function () {
    var p = P.site.profile;
    return h('div', { class: 'wrap' },
      h('p', null, '© ' + new Date().getFullYear() + ' ' + (p.fullName || p.shortName || '') + '. ' + t('footer_note'))
    );
  };

  // ---------- Bloques de sección ----------
  // Bloque de resumen con título, descripción, contenido y botón al final.
  C.section = function (id, title, lead, body, buttonText, buttonHref) {
    return h('section', { class: 'section', 'aria-labelledby': id },
      h('h2', { id: id }, title),
      lead ? h('p', { class: 'meta lead-sm' }, lead) : null,
      body,
      buttonText ? h('p', { class: 'more' }, h('a', { class: 'btn', href: buttonHref }, buttonText)) : null
    );
  };

  // ---------- Proyectos ----------
  C.projectCard = function (p) {
    var media = h('div', { class: 'card-media' });
    var thumb = p.thumbnail && P.safeUrl(p.thumbnail.src);
    if (thumb) media.appendChild(h('img', { src: thumb, alt: p.thumbnail.alt || '', loading: 'lazy' }));
    else media.appendChild(document.createTextNode(P.data.categoryLabel(p.category)));

    var meta = p.cardMeta || [p.version ? 'v' + p.version : '', p.platform || ''].filter(Boolean).join(' · ');
    return h('a', { class: 'card', href: 'project.html?id=' + encodeURIComponent(p.id) },
      media,
      h('div', { class: 'card-body' },
        meta ? h('p', { class: 'card-meta' }, meta) : null,
        h('h3', { class: 'card-title' }, p.title),
        h('p', { class: 'card-text' }, p.summary || ''),
        h('p', { class: 'tags' }, (p.tools || []).join(' · ')),
        h('p', { class: 'card-more' }, t('view_project'))
      )
    );
  };

  // ---------- Panel lateral del detalle de un proyecto: descarga y ficha técnica ----------
  C.projectAside = function (p) {
    var cards = [];

    (p.downloads || []).forEach(function (d) {
      var url = P.safeUrl(d.url);
      if (!url) return;
      var line = [d.platform, d.version ? 'v' + d.version : '', d.size].filter(Boolean).join(' · ');
      cards.push(h('section', { class: 'panel' },
        h('h3', null, t('download_title')),
        line ? h('p', { class: 'meta' }, line) : null,
        h('a', { class: 'btn btn-solid btn-block', href: url, rel: 'noopener' }, d.label || t('download_title')),
        d.note ? h('p', { class: 'note' }, d.note) : null,
        d.sha256
          ? h('details', { class: 'check' },
              h('summary', null, t('check_download')),
              h('p', null, 'SHA-256: ', h('code', null, d.sha256)),
              h('p', { class: 'note' }, t('check_download_explanation'))
            )
          : null
      ));
    });

    var rows = [
      ['spec_version', p.version], ['spec_platform', p.platform],
      ['spec_tools', (p.tools || []).join(', ')], ['spec_license', p.license], ['spec_usage', p.usage]
    ].filter(function (r) { return r[1]; });
    if (rows.length) {
      var dl = h('dl', null);
      rows.forEach(function (r) { dl.appendChild(h('dt', null, t(r[0]))); dl.appendChild(h('dd', null, r[1])); });
      cards.push(h('section', { class: 'panel' }, h('h3', null, t('spec_title')), dl));
    }
    return cards.length ? h('aside', { class: 'detail-aside' }, cards) : null;
  };

  // ---------- Logo cuadrado y miniatura (van a la izquierda del texto) ----------
  function logoTile(logo) {
    var src = logo && P.safeUrl(logo.src);
    return src ? h('div', { class: 'logo-tile' }, h('img', { src: src, alt: (logo && logo.alt) || '', loading: 'lazy' })) : null;
  }

  // Miniatura horizontal de un certificado. Si hay "url", al hacer clic abre el certificado.
  function certThumb(thumbnail, url, title) {
    var src = thumbnail && P.safeUrl(thumbnail.src);
    if (!src) return null;
    var img = h('img', { src: src, alt: thumbnail.alt || (t('certificate_of') + ' ' + title), loading: 'lazy' });
    return url
      ? h('a', { class: 'cert-thumb', href: url, target: '_blank', rel: 'noopener', 'aria-label': t('verify') + ': ' + title }, img)
      : h('div', { class: 'cert-thumb' }, img);
  }

  // ---------- Experiencia ----------
  C.experienceItem = function (e) {
    var typeKey = 'type_' + e.type;
    var typeLabel = e.type && e.type !== 'job' && P.hasText(typeKey) ? ' · ' + t(typeKey) : '';
    var period = P.formatPeriod(e.start, e.end, e.current);
    var main = h('div', { class: 'item-main' },
      h('div', { class: 'item-head' },
        h('h3', null, e.role),
        period ? h('p', { class: 'meta' }, period) : null
      ),
      h('p', { class: 'meta' }, (e.organization || '') + typeLabel + (e.location ? ' · ' + e.location : '')),
      e.bullets && e.bullets.length
        ? h('ul', { class: 'bullets' }, e.bullets.map(function (b) { return h('li', null, b); }))
        : null
    );
    return h('article', { class: 'item' }, h('div', { class: 'item-row' }, logoTile(e.logo), main));
  };

  // ---------- Formación y logros ----------
  C.educationItem = function (e) {
    var period = e.date ? P.formatMonth(e.date) : P.formatPeriod(e.start, e.end);
    var verify = P.safeUrl(e.url);
    var meta = [e.institution, e.status].filter(Boolean).join(' · ');
    var thumb = certThumb(e.thumbnail, verify, e.title);
    var lead = thumb || logoTile(e.logo);

    var main = h('div', { class: 'item-main' },
      h('div', { class: 'item-head' },
        h('h3', null, e.title),
        period ? h('p', { class: 'meta' }, period) : null
      ),
      meta ? h('p', { class: 'meta' }, meta) : null,
      e.description ? h('p', { class: 'item-text' }, e.description) : null,
      e.credentialId || verify
        ? h('p', { class: 'meta small' },
            e.credentialId ? t('credential') + ': ' + e.credentialId + (verify ? ' · ' : '') : null,
            verify ? h('a', { href: verify, target: '_blank', rel: 'noopener' }, t('verify')) : null)
        : null
    );
    return h('article', { class: 'item' }, h('div', { class: thumb ? 'item-row has-thumb' : 'item-row' }, lead, main));
  };

  // ---------- Visor de imágenes (lightbox) ----------
  // Se activa desde pages.js al hacer clic en una miniatura de captura.
  C.imageViewer = (function () {
    var overlay = null;
    var triggerEl = null;
    function hide() {
      if (!overlay) return;
      document.body.removeChild(overlay);
      overlay = null;
      document.body.style.overflow = '';
      if (triggerEl) { triggerEl.focus(); triggerEl = null; }
    }
    return {
      show: function (src, alt, caption) {
        if (overlay) hide();
        triggerEl = document.activeElement;
        document.body.style.overflow = 'hidden';
        overlay = h('div', {
          class: 'viewer-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': alt || t('enlarge')
        });
        var inner = h('div', { class: 'viewer-inner' });
        inner.appendChild(h('img', { src: src, alt: alt || '' }));
        if (caption) inner.appendChild(h('figcaption', { class: 'viewer-caption' }, caption));
        var closeBtn = h('button', {
          type: 'button', class: 'viewer-close', 'aria-label': t('close_viewer'), title: t('close_viewer')
        }, '✕');
        inner.appendChild(closeBtn);
        overlay.appendChild(inner);
        closeBtn.addEventListener('click', hide);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) hide(); });
        var onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); hide(); } };
        overlay.addEventListener('keydown', onKey);
        document.body.appendChild(overlay);
        closeBtn.focus();
      },
      hide: hide
    };
  })();

  // ---------- Reproductor de video con portada ----------
  // Muestra una portada con botón de reproducir; el iframe de YouTube (sin cookies) se crea solo al hacer clic.
  // Con "poster" local no se pide nada a YouTube hasta que alguien reproduce el video.
  C.videoPlayer = function (video, title) {
    var container = h('div', { class: 'video-container' });
    var poster = video.poster && P.safeUrl(video.poster.src);
    var thumbUrl = poster || 'https://img.youtube.com/vi/' + video.youtubeId + '/maxresdefault.jpg';

    var playBtn = h('button', {
      type: 'button', class: 'video-play-btn', 'aria-label': t('video_play') + (title ? ': ' + title : ''), title: t('video_play')
    });
    var svgPlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgPlay.setAttribute('width', '64');
    svgPlay.setAttribute('height', '64');
    svgPlay.setAttribute('viewBox', '0 0 24 24');
    svgPlay.setAttribute('fill', 'white');
    svgPlay.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M8 5v14l11-7z');
    svgPlay.appendChild(path);
    playBtn.appendChild(svgPlay);

    var thumbWrapper = h('div', { class: 'video-thumb' });
    thumbWrapper.style.backgroundImage = 'url("' + thumbUrl.replace(/"/g, '%22') + '")';
    thumbWrapper.appendChild(playBtn);
    container.appendChild(thumbWrapper);

    // Abierto con doble clic (file://), YouTube rechaza el video: se avisa.
    var fileNote = null;
    if (location.protocol === 'file:') {
      fileNote = h('p', { class: 'note file-note' }, t('video_file_note'));
      container.appendChild(fileNote);
    }

    playBtn.addEventListener('click', function () {
      var iframe = h('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + video.youtubeId + '?autoplay=1',
        title: t('video_title') + (title ? ': ' + title : ''),
        allowfullscreen: true,
        allow: 'autoplay; encrypted-media',
        referrerpolicy: 'strict-origin-when-cross-origin'
      });
      container.removeChild(thumbWrapper);
      if (fileNote) container.removeChild(fileNote);
      container.appendChild(h('div', { class: 'video' }, iframe));
    });
    return container;
  };

  // ---------- Contacto ----------
  C.contact = function () {
    var p = P.site.profile || {};
    var c = P.site.contact || {};
    var availability = Array.isArray(p.availability) ? p.availability : [p.availability];
    var links = [];
    [['linkedin', c.linkedin], ['github', c.github]].forEach(function (pair) {
      var url = P.safeUrl(pair[1]);
      if (url) links.push(h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, t(pair[0])));
    });

    return h('section', { class: 'contact', id: 'contacto', 'aria-labelledby': 'contact-title' },
      h('div', null,
        h('h2', { id: 'contact-title' }, t('contact_title')),
        availability.map(function (line) {
          return line ? h('p', { class: 'meta' }, line) : null;
        })
      ),
      h('div', { class: 'contact-actions' },
        links.length ? h('p', { class: 'links' }, links) : null
      )
    );
  };
})();
