/*
 * js/pages.js — Qué muestra cada página.
 * Cada función recibe el <main> ya vacío y devuelve { title, description }.
 */
(function () {
  'use strict';
  var P = (window.Portfolio = window.Portfolio || {});
  var h = P.h;
  var t = P.t;
  var C = P.components;
  var pages = (P.pages = {});

  function wrap() {
    return h('div', { class: 'wrap' });
  }

  function mapList(list, fn) {
    return list.map(fn);
  }

  function showcaseHero(p, repo) {
    var toolTags = p.tools && p.tools.length ? h('div', { class: 'showcase-tools' },
      h('span', { class: 'showcase-tools-label' }, t('tools') + ':'),
      h('ul', { class: 'showcase-tool-chips' }, p.tools.map(function (tool) {
        return h('li', null, h('span', { class: 'showcase-tool-chip' }, tool));
      }))) : null;
    var heroVideo = null;
    if (p.video && /^[\w-]{6,20}$/.test(p.video.youtubeId || '')) {
      var videoPlayer = C.videoPlayer(p.video, p.title);
      heroVideo = h('figure', { class: 'showcase-hero-video' },
        videoPlayer,
        p.showcase && p.showcase.videoCaption ? h('figcaption', null, p.showcase.videoCaption) : null);
    }
    var actions = [];
    if (repo) actions.push(h('a', { class: 'btn btn-solid', href: repo, target: '_blank', rel: 'noopener' }, t('view_repo')));
    var headerDownload = p.headerDownload || {};
    var headerDownloadUrl = P.safeUrl(headerDownload.url);
    if (headerDownloadUrl && headerDownload.label) {
      actions.push(h('a', { class: 'btn', href: headerDownloadUrl, target: '_blank', rel: 'noopener noreferrer' }, headerDownload.label));
    }
    var heroCopy = h('div', { class: 'showcase-hero-copy' },
      h('a', { class: 'btn showcase-back', href: 'projects.html' }, t('back_to_projects')),
      h('h1', null, p.title),
      p.summary ? h('p', { class: 'lead' }, p.summary) : null,
      p.badge ? h('p', { class: 'badges' }, h('span', { class: 'badge' }, p.badge)) : null,
      toolTags,
      actions.length ? h('p', { class: 'actions' }, actions) : null);
    return h('section', { class: 'page-head project-header showcase-hero' }, heroCopy, heroVideo);
  }

  function showcaseProject(p, repo) {
    var media = p.media || [];

    function figure(item, className, loading, showCaption) {
      var src = P.safeUrl(item && item.src);
      if (!src) return null;
      var fig = h('figure', { class: 'block-figure' + (className ? ' ' + className : '') });
      var btn = h('button', {
        type: 'button', class: 'gallery-thumb',
        'aria-label': t('enlarge') + (item.alt ? ': ' + item.alt : ''),
        title: t('enlarge')
      });
      btn.appendChild(h('img', { src: src, alt: item.alt || '', loading: loading }));
      btn.addEventListener('click', function () {
        C.imageViewer.show(src, item.alt || '', item.caption || '');
      });
      fig.appendChild(btn);
      if (showCaption && item.caption) fig.appendChild(h('figcaption', null, item.caption));
      return fig;
    }

    function section(id, title, content) {
      return h('section', {
        class: 'project-block showcase-section', id: id, 'aria-labelledby': id + '-title'
      }, h('h2', { class: 'project-block-title', id: id + '-title' }, title), content);
    }

    function disclosure(title, content) {
      return h('details', { class: 'showcase-disclosure' },
        h('summary', null, title),
        h('div', { class: 'showcase-disclosure-content' }, content));
    }

    var showcase = h('div', { class: 'project-showcase' });
    showcase.appendChild(showcaseHero(p, repo));
    var content = h('div', { class: 'project-content showcase-content' });

    var storyCards = [
      { title: t('showcase_problem'), text: (p.problem || []).join(' ') },
      { title: t('showcase_solution'), text: p.showcase && p.showcase.solution || p.summary || '' },
      { title: t('showcase_result'), text: p.showcase && p.showcase.result || '' }
    ].filter(function (item) { return item.text; });
    content.appendChild(h('section', {
      class: 'project-block showcase-triad', 'aria-label': t('showcase_problem') + ', ' + t('showcase_solution') + ', ' + t('showcase_result')
    }, storyCards.map(function (item) {
      return h('article', { class: 'showcase-card' }, h('h2', null, item.title), h('p', null, item.text));
    })));

    if (p.showcase && p.showcase.metrics && p.showcase.metrics.length) {
      content.appendChild(section('showcase-metrics', t('showcase_metrics_title'),
        h('ul', { class: 'showcase-metrics' }, p.showcase.metrics.map(function (metric) {
          return h('li', null, h('strong', null, metric.value), h('span', null, metric.label));
        }))));
    }

    if (p.features && p.features.length) {
      var featureGridClass = 'showcase-tool-grid';
      if (p.showcase && p.showcase.featureColumns === 3) {
        featureGridClass += ' showcase-tool-grid--three';
      }
      content.appendChild(section('features', t('detail_features'), h('ul', { class: featureGridClass },
        p.features.map(function (feature) {
          var separator = feature.indexOf(':');
          var title = separator >= 0 ? feature.slice(0, separator + 1) : '';
          var text = separator >= 0 ? feature.slice(separator + 1).trim() : feature;
          return h('li', null, h('article', { class: 'showcase-card showcase-tool' },
            title ? h('h3', null, title) : null, h('p', null, text)));
        }))));
    }

    var gallery = media.map(function (item) { return figure(item, '', 'lazy', true); }).filter(Boolean);
    if (gallery.length) {
      content.appendChild(section('media', t('detail_media'), h('div', { class: 'gallery showcase-gallery' }, gallery)));
    }

    if (p.showcase && p.showcase.proofs && p.showcase.proofs.length) {
      content.appendChild(section('showcase-proof', t('showcase_proof_title'),
        h('ul', { class: 'showcase-proof-grid' }, p.showcase.proofs.map(function (proof) {
          return h('li', null, h('article', { class: 'showcase-card showcase-proof' },
            h('h3', null, proof.title), proof.text ? h('p', null, proof.text) : null));
        }))));
    }

    var accordions = [];
    if (p.structure && p.structure.tree) {
      accordions.push(disclosure(t('detail_structure'), [
        p.structure.intro ? h('p', null, p.structure.intro) : null,
        h('pre', { class: 'code', tabindex: '0' }, h('code', null, p.structure.tree))
      ]));
    }
    if (p.decisions && p.decisions.length) {
      accordions.push(disclosure(t('detail_decisions'), h('ul', null, p.decisions.map(function (decision) {
        return h('li', null, decision);
      }))));
    }
    if (p.run && p.run.commands && p.run.commands.length) {
      accordions.push(disclosure(t('detail_run'), [
        p.run.intro ? h('p', null, p.run.intro) : null,
        h('pre', { class: 'code', tabindex: '0' }, h('code', null, p.run.commands.join('\n')))
      ]));
    }
    var download = (p.downloads || []).filter(function (item) { return P.safeUrl(item.url); })[0];
    var specRows = [
      [t('spec_version'), p.version],
      [t('spec_platform'), p.platform],
      [t('spec_tools'), (p.tools || []).join(', ')],
      [t('spec_license'), p.license]
    ].filter(function (row) { return row[1]; });
    var spec = h('dl', { class: 'showcase-specs' });
    specRows.forEach(function (row) {
      spec.appendChild(h('dt', null, row[0]));
      spec.appendChild(h('dd', null, row[1]));
    });
    if (download && download.sha256) {
      spec.appendChild(h('dt', null, t('check_download')));
      spec.appendChild(h('dd', null,
        h('code', { class: 'showcase-checksum' }, download.sha256),
        h('p', { class: 'note' }, t('check_download_explanation'))));
    }
    accordions.push(disclosure(t('showcase_license_title'), spec));
    content.appendChild(section('showcase-details', t('showcase_details_title'),
      h('div', { class: 'showcase-accordions' }, accordions)));

    if (download) {
      var downloadMeta = [download.version ? 'v' + download.version : '', download.size].filter(Boolean).join(' · ');
      content.appendChild(section('showcase-download', t('download_title'),
        h('div', { class: 'panel showcase-download-card' },
          h('div', { class: 'showcase-download-info' },
            downloadMeta ? h('p', { class: 'meta' }, downloadMeta) : null,
            download.note ? h('p', { class: 'note' }, download.note) : null),
          h('a', { class: 'btn btn-solid', href: P.safeUrl(download.url), target: '_blank', rel: 'noopener' }, download.label || t('download_title')))));
    }

    showcase.appendChild(content);
    return showcase;
  }

  // ---------- Inicio (resumen) ----------
  pages.home = function (main) {
    var pr = P.site.profile;
    var box = wrap();
    var cv = P.safeUrl(pr.cvUrl);
    var photo = P.safeUrl(pr.photo);

    var avatar = photo
      ? h('img', { class: 'avatar', src: photo, alt: pr.photoAlt || '' })
      : h('div', { class: 'avatar', 'aria-hidden': 'true' }, pr.initials || '');

    box.appendChild(h('section', { class: 'hero' },
      h('div', null,
        h('h1', null, pr.headline || ''),
        h('p', { class: 'lead' }, pr.summary || ''),
        h('p', { class: 'actions' },
          P.data.sectionVisible('projects') ? h('a', { class: 'btn btn-solid', href: 'projects.html' }, t('see_projects')) : null,
          cv ? h('a', { class: 'btn', href: cv, target: '_blank', rel: 'noopener' }, t('download_cv')) : null
        )
      ),
      avatar
    ));

    var projects = P.data.featuredProjects();
    if (P.data.sectionVisible('projects') && projects.length) {
      box.appendChild(C.section('home-projects', t('projects_title'), t('home_projects_lead'),
        h('div', { class: 'grid' }, mapList(projects, C.projectCard)),
        t('view_all_projects'), 'projects.html'));
    }

    var experience = P.data.featuredExperience();
    if (P.data.sectionVisible('experience') && experience.length) {
      box.appendChild(C.section('home-experience', t('experience_title'), t('experience_lead'),
        h('div', null, mapList(experience, C.experienceItem)),
        t('view_all_experience'), 'experience.html'));
    }

    var education = P.data.featuredEducation();
    if (P.data.sectionVisible('education') && education.length) {
      box.appendChild(C.section('home-education', t('education_title'), t('education_lead'),
        h('div', null, mapList(education, C.educationItem)),
        t('view_all_education'), 'education.html'));
    }

    box.appendChild(C.contact());
    main.appendChild(box);
    return { title: pr.fullName + ' · ' + pr.title, description: pr.summary };
  };

  // ---------- Lista de proyectos con filtros ----------
  pages.projects = function (main) {
    var all = P.data.projects();
    var cats = P.data.categories();
    var active = P.getParam('cat');
    if (!cats.some(function (c) { return c.id === active; })) active = null;

    var grid = h('div', { class: 'grid' });
    var count = h('p', { class: 'status', 'aria-live': 'polite' }, '');
    var chips = [];

    function paint() {
      grid.textContent = '';
      var list = all.filter(function (p) { return !active || p.category === active; });
      if (!list.length) grid.appendChild(h('p', { class: 'meta' }, t('empty_projects')));
      list.forEach(function (p) { grid.appendChild(C.projectCard(p)); });
      chips.forEach(function (chip) {
        chip.el.setAttribute('aria-pressed', String(chip.id === active));
      });
      try {
        history.replaceState(null, '', active ? '?cat=' + encodeURIComponent(active) : window.location.pathname);
      } catch (e) { /* abierto desde archivo local: se ignora */ }
    }

    function makeChip(id, label) {
      var el = h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', onclick: function () { active = id; paint(); } }, label);
      chips.push({ id: id, el: el });
      return el;
    }

    var box = wrap();
    box.appendChild(h('section', { class: 'page-head' }, h('h1', null, t('projects_title')), h('p', { class: 'lead' }, t('projects_lead'))));
    if (cats.length > 1) {
      box.appendChild(h('div', { class: 'chips', role: 'group', 'aria-label': t('filter_label') },
        makeChip(null, t('filter_all')),
        cats.map(function (c) { return makeChip(c.id, c.label); })
      ));
    }
    box.appendChild(grid);
    box.appendChild(count);
    box.appendChild(C.contact());
    main.appendChild(box);
    paint();
    return { title: t('projects_title') + ' · ' + P.site.profile.shortName, description: t('projects_lead') };
  };

  // ---------- Detalle de un proyecto ----------
  // Cabecera (título, resumen, herramientas, botón GitHub).
  // Columna principal: El problema → Demostración (video) → Qué hace → Capturas → resto de bloques.
  // Panel lateral: Descargar y Ficha del proyecto (sticky en desktop).
  // En celular (≈375 px), el panel de descarga va justo después de la cabecera.

  pages.project = function (main) {
    var box = wrap();
    var p = P.data.projectById(P.getParam('id'));

    if (!p) {
      box.appendChild(h('section', { class: 'page-head' },
        h('p', null, h('a', { class: 'btn', href: 'projects.html' }, t('back_to_projects'))),
        h('h1', null, t('not_found'))));
      box.appendChild(C.contact());
      main.appendChild(box);
      return { title: t('not_found'), description: '' };
    }

    var repo = P.safeUrl(p.links && p.links.repo);
    var hasVideo = !!(p.video && /^[\w-]{6,20}$/.test(p.video.youtubeId || ''));

    var showcaseHeroOnly = !!(p.showcase && p.showcase.heroOnly);

    if (p.showcase && !showcaseHeroOnly) {
      box.appendChild(showcaseProject(p, repo));
    } else if (showcaseHeroOnly) {
      box.classList.add('project-showcase');
      box.appendChild(showcaseHero(p, repo));
    } else {
      // Cabecera compartida por el resto de proyectos.
      var headerActions = [];
      if (repo) headerActions.push(h('a', { class: 'btn btn-solid', href: repo, target: '_blank', rel: 'noopener' }, t('view_repo')));
      var headerDownload = p.headerDownload || {};
      var headerDownloadUrl = P.safeUrl(headerDownload.url);
      if (headerDownloadUrl && headerDownload.label) {
        headerActions.push(h('a', { class: 'btn', href: headerDownloadUrl, target: '_blank', rel: 'noopener noreferrer' }, headerDownload.label));
      }
      box.appendChild(h('section', { class: 'page-head project-header' },
        h('p', null, h('a', { class: 'btn', href: 'projects.html' }, t('back_to_projects'))),
        h('h1', null, p.title),
        h('p', { class: 'lead' }, p.summary || ''),
        p.tools && p.tools.length ? h('p', { class: 'tags' }, t('tools') + ': ' + p.tools.join(' · ')) : null,
        p.badge ? h('p', { class: 'badges' }, h('span', { class: 'badge' }, p.badge)) : null,
        headerActions.length ? h('p', { class: 'actions' }, headerActions) : null));
    }

    // Proyectos con pestañas (p. ej. de análisis de datos): las pestañas ocupan todo el ancho.
    if ((!p.showcase || showcaseHeroOnly) && p.tabs && p.tabs.length) {
      box.appendChild(h('div', { class: 'project-content detail-tabs' }, P.blocks.tabs(p)));
    } else if (!p.showcase) {
      // Columna principal
      var body = h('div', { class: 'detail-main' });
      function block(id, title, content) {
        body.appendChild(h('section', {
          class: 'project-block', id: id, 'aria-labelledby': id + '-t'
        }, h('h2', { class: 'project-block-title', id: id + '-t' }, title), content));
      }
      function paras(list) { return (list || []).map(function (x) { return h('p', null, x); }); }
      function bullets(list) { return h('ul', null, list.map(function (x) { return h('li', null, x); })); }
      function code(text) { return h('pre', { class: 'code', tabindex: '0' }, h('code', null, text)); }

      // 1) El problema
      if (p.problem && p.problem.length) block('problem', t('detail_problem'), paras(p.problem));

      // 2) Demostración (video con portada; se reproduce dentro de la página)
      if (hasVideo) block('demo', t('detail_demo'), C.videoPlayer(p.video, p.title));

      // 3) Qué hace
      if (p.features && p.features.length) block('features', t('detail_features'), bullets(p.features));

      // 4) Capturas con visor
      var figures = (p.media || []).map(function (m) {
        var src = P.safeUrl(m && m.src);
        if (!src) return null;
        var fig = h('figure', { class: 'block-figure' });
        var btn = h('button', {
          type: 'button', class: 'gallery-thumb',
          'aria-label': t('enlarge') + (m.alt ? ': ' + m.alt : ''),
          title: t('enlarge')
        });
        btn.appendChild(h('img', { src: src, alt: m.alt || '', loading: 'lazy' }));
        btn.addEventListener('click', function () {
          C.imageViewer.show(src, m.alt || '', m.caption || '');
        });
        fig.appendChild(btn);
        if (m.caption) fig.appendChild(h('figcaption', null, m.caption));
        return fig;
      }).filter(Boolean);
      if (figures.length) block('media', t('detail_media'), h('div', { class: 'gallery' }, figures));

      // 5) Resto de bloques (contexto, descripción, estructura, decisiones, ejecución)
      if (p.context && p.context.length) block('context', t('detail_context'), paras(p.context));
      if (p.description && p.description.length) block('about', t('detail_about'), paras(p.description));
      if (p.structure && p.structure.tree) {
        block('structure', t('detail_structure'), [p.structure.intro ? h('p', { class: 'meta' }, p.structure.intro) : null, code(p.structure.tree)]);
      }
      if (p.decisions && p.decisions.length) block('decisions', t('detail_decisions'), bullets(p.decisions));
      if (p.run && p.run.commands && p.run.commands.length) {
        block('run', t('detail_run'), [p.run.intro ? h('p', { class: 'meta' }, p.run.intro) : null, code(p.run.commands.join('\n'))]);
      }

      // Panel lateral
      var aside = C.projectAside(p);

      // Layout: columna principal + panel lateral
      // En celular, el panel de descarga va después de la cabecera (antes de "El problema").
      // La estructura HTML es: box > header > aside (solo móvil) > detail-layout > body + aside (desktop)
      // Para lograr el orden en móvil, el aside se coloca como hijo directo de box y se muestra/oculta con CSS.
      if (aside) {
        // Clonar el aside para móvil (aparece después de la cabecera) y desktop (panel lateral)
        var asideMobile = aside.cloneNode(true);
        // Re-adjuntar event listeners del visor de imágenes en el clon
        box.appendChild(h('div', { class: 'detail-aside-mobile' }, asideMobile));
        box.appendChild(h('div', { class: 'project-content detail-layout' }, body, aside));
      } else {
        box.appendChild(h('div', { class: 'project-content detail-single' }, body));
      }

    }

    // Anterior y siguiente
    var list = P.data.projects();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === p.id) idx = i;
    var prev = idx > 0 ? list[idx - 1] : null;
    var next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    if (prev || next) {
      box.appendChild(h('nav', { class: 'project-nav', 'aria-label': t('project_nav') },
        prev ? h('a', { href: 'project.html?id=' + encodeURIComponent(prev.id) }, t('prev_project') + ': ' + prev.title) : h('span'),
        next ? h('a', { href: 'project.html?id=' + encodeURIComponent(next.id) }, t('next_project') + ': ' + next.title) : null));
    }

    box.appendChild(C.contact());
    main.appendChild(box);
    return { title: p.title + ' · ' + P.site.profile.shortName, description: p.summary };
  };

  // ---------- Experiencia ----------
  pages.experience = function (main) {
    var box = wrap();
    box.appendChild(h('section', { class: 'page-head' }, h('h1', null, t('experience_title')), h('p', { class: 'lead' }, t('experience_lead'))));
    box.appendChild(h('div', null, mapList(P.data.experience(), C.experienceItem)));
    box.appendChild(C.contact());
    main.appendChild(box);
    return { title: t('experience_title') + ' · ' + P.site.profile.shortName, description: t('experience_lead') };
  };

  // ---------- Formación y logros, agrupados por tipo ----------
  var KIND_ORDER = ['degree', 'certification', 'award', 'study-group'];

  pages.education = function (main) {
    var box = wrap();
    box.appendChild(h('section', { class: 'page-head' }, h('h1', null, t('education_title')), h('p', { class: 'lead' }, t('education_lead'))));
    var all = P.data.education();
    KIND_ORDER.forEach(function (kind) {
      var group = all.filter(function (e) { return e.kind === kind; });
      if (!group.length) return;
      box.appendChild(h('section', { class: 'section', 'aria-labelledby': 'kind-' + kind },
        h('h2', { id: 'kind-' + kind }, t('kind_' + kind.replace('-', '_'))),
        h('div', null, mapList(group, C.educationItem))));
    });
    box.appendChild(C.contact());
    main.appendChild(box);
    return { title: t('education_title') + ' · ' + P.site.profile.shortName, description: t('education_lead') };
  };
})();
