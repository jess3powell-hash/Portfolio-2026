/* ============================================================
   Jessica Jones — Portfolio Site · interactions
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Theme ---------- */
  var stored = null;
  try { stored = localStorage.getItem('jp-theme'); } catch (e) {}
  if (stored) root.setAttribute('data-theme', stored);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.setAttribute('data-theme', 'light');
  }
  function toggleTheme() {
    var cur = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', cur);
    try { localStorage.setItem('jp-theme', cur); } catch (e) {}
  }
  document.querySelectorAll('[data-toggle-theme]').forEach(function (b) {
    b.addEventListener('click', toggleTheme);
  });

  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ANIM_OK = false;
  var EASE = 'cubic-bezier(.22,.61,.36,1)';

  /* ---------- Nav scroll state + progress ---------- */
  var nav = document.querySelector('.nav');
  var progress = document.querySelector('.progress');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 40);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menu = document.querySelector('.mobile-menu');
  document.querySelectorAll('[data-open-menu]').forEach(function (b) {
    b.addEventListener('click', function () { if (menu) menu.classList.add('open'); });
  });
  document.querySelectorAll('[data-close-menu]').forEach(function (b) {
    b.addEventListener('click', function () { if (menu) menu.classList.remove('open'); });
  });
  if (menu) menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('open'); });
  });

  /* ---------- Hero parallax ---------- */
  var grid = document.querySelector('.hero-grid');
  var glow = document.querySelector('.hero-glow');
  var hero = document.querySelector('.hero');
  if (hero && (grid || glow) && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.width / 2) / r.width;
      var dy = (e.clientY - r.height / 2) / r.height;
      if (grid) grid.style.transform = 'translate(' + dx * 22 + 'px,' + dy * 22 + 'px)';
      if (glow) glow.style.transform = 'translate(' + dx * -40 + 'px,' + dy * -30 + 'px)';
    });
  }

  /* ---------- Scroll reveal (inline-driven, visible by default) ---------- */
  var revIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.style.opacity = '1'; en.target.style.transform = 'none'; revIO.unobserve(en.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

  function hideForReveal(el) {
    var dly = parseFloat(el.getAttribute('data-delay') || '0');
    el.style.opacity = '0';
    el.style.transform = 'translateY(34px)';
    el.style.transition = 'opacity .8s ' + EASE + ' ' + dly + 's, transform .8s ' + EASE + ' ' + dly + 's';
  }
  function observeReveals(scope) {
    if (REDUCED || !ANIM_OK) return;
    (scope || document).querySelectorAll('.reveal').forEach(function (el) {
      if (el.__rev) return; el.__rev = true;
      hideForReveal(el);
      revIO.observe(el);
    });
  }

  function startReveals() {
    if (REDUCED) return;
    observeReveals(document);
    var heroKids = document.querySelectorAll('.reveal-stagger > *');
    heroKids.forEach(function (el, i) {
      el.style.transition = 'opacity .85s ' + EASE + ' ' + (0.05 + i * 0.12) + 's, transform .85s ' + EASE + ' ' + (0.05 + i * 0.12) + 's';
      el.style.opacity = '0';
      el.style.transform = 'translateY(26px)';
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        heroKids.forEach(function (el) { el.style.opacity = '1'; el.style.transform = 'none'; });
      });
    });
  }

  requestAnimationFrame(function () {
    ANIM_OK = true;
    startReveals();
  });

  /* ---------- Animated counters ---------- */
  function fmt(val, dec, prefix, suffix) {
    return (prefix || '') + val.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (suffix || '');
  }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var finalText = fmt(target, dec, prefix, suffix);
    if (REDUCED || !ANIM_OK) { el.textContent = finalText; return; }
    var dur = 1500, start = null;
    el.textContent = fmt(0, dec, prefix, suffix);
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased, dec, prefix, suffix);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = finalText;
    }
    requestAnimationFrame(step);
    setTimeout(function () { el.textContent = finalText; }, dur + 400);
  }
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { animateCount(en.target); countIO.unobserve(en.target); }
    });
  }, { threshold: 0.5 });
  function bindCounters(scope) {
    (scope || document).querySelectorAll('[data-count]').forEach(function (el) {
      if (!el.__bound) { el.__bound = true; countIO.observe(el); }
    });
  }
  bindCounters(document);

  /* ============================================================
     Case study full-page router
     ============================================================ */
  var CASES = window.JP_CASES || [];
  var home = document.getElementById('home');
  var casePage = document.getElementById('casepage');

  function slugify(s) { return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
  CASES.forEach(function (c) { c.slug = slugify(c.shortTitle); });

  function esc(s) { return s; }

  function outcomeHtml(o) {
    var numHtml;
    if (o.count != null) {
      numHtml = '<span class="num" data-count="' + o.count + '"' +
        (o.dec ? ' data-dec="' + o.dec + '"' : '') +
        (o.prefix ? ' data-prefix="' + o.prefix + '"' : '') +
        (o.suffix ? ' data-suffix="' + o.suffix + '"' : '') + '>' + (o.prefix || '') + '0' + (o.suffix || '') + '</span>';
    } else {
      numHtml = '<span class="num">' + o.num + '</span>';
    }
    return '<div class="outcome">' + numHtml + '<div class="lab">' + o.lab + '</div></div>';
  }

  function renderCase(i) {
    var c = CASES[i]; if (!c) return;
    var prev = (i - 1 + CASES.length) % CASES.length;
    var next = (i + 1) % CASES.length;

    var did = c.did.map(function (d, n) {
      return '<li class="cp-step"><span class="cp-step-n">' + String(n + 1).padStart(2, '0') + '</span><span class="cp-step-t">' + d + '</span></li>';
    }).join('');
    var outs = c.outcomes.map(outcomeHtml).join('');
    var tools = c.tools.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('');
    var challenges = c.challenges.map(function (ch) { return '<li>' + ch + '</li>'; }).join('');

    casePage.innerHTML =
      '<div class="cp-bar">' +
        '<a class="cp-back" href="#work"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back to all work</a>' +
        '<span class="cp-bar-name">' + c.shortTitle + '</span>' +
      '</div>' +

      '<header class="cp-hero">' +
        '<div class="wrap cp-hero-inner reveal">' +
          '<p class="overline overline--accent">' + c.client + '</p>' +
          '<h1 class="cp-title">' + c.title + '</h1>' +
          '<div class="cp-meta">' +
            '<div class="mi"><div class="ml">Role</div><div class="mv">' + c.role + '</div></div>' +
            '<div class="mi"><div class="ml">Period</div><div class="mv">' + c.period + '</div></div>' +
            '<div class="mi"><div class="ml">Scale</div><div class="mv">' + c.scale + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="cp-hero-img reveal"><img src="' + c.cover + '" alt="' + c.shortTitle + ' cover" loading="lazy"></div>' +
      '</header>' +

      '<div class="wrap cp-body">' +
        '<section class="cp-section reveal">' +
          '<div class="block-label">The Problem</div>' +
          '<p class="cp-problem">' + c.problem + '</p>' +
        '</section>' +

        '<blockquote class="cp-quote reveal">' + c.pullquote + '</blockquote>' +

        '<section class="cp-section reveal">' +
          '<div class="block-label">What I Did</div>' +
          '<ul class="cp-steps">' + did + '</ul>' +
        '</section>' +
      '</div>' +

      '<section class="cp-outcomes-wrap">' +
        '<div class="wrap reveal">' +
          '<div class="outcomes-band">' +
            '<div class="block-label">Key Outcomes</div>' +
            '<div class="outcomes-grid">' + outs + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="wrap cp-body">' +
        '<section class="cp-section reveal">' +
          '<div class="block-label">Tools Used</div>' +
          '<div class="cp-tools">' + tools + '</div>' +
        '</section>' +

        '<section class="cp-section reveal">' +
          '<div class="block-label">Approach</div>' +
          '<p class="cp-text">' + c.approach + '</p>' +
        '</section>' +

        '<blockquote class="cp-quote reveal">' + c.pullquote2 + '</blockquote>' +

        '<section class="cp-section reveal">' +
          '<div class="block-label">Challenges Overcome</div>' +
          '<ul class="cp-challenges">' + challenges + '</ul>' +
        '</section>' +
      '</div>' +

      '<section class="cp-reflect-band reveal">' +
        '<div class="wrap">' +
          '<div class="block-label">Reflection</div>' +
          '<div class="cp-reflect">' +
            '<div class="cp-reflect-col"><div class="cp-reflect-h">What worked</div><p>' + c.reflection.worked + '</p></div>' +
            '<div class="cp-reflect-col"><div class="cp-reflect-h">What I\u2019d improve</div><p>' + c.reflection.improve + '</p></div>' +
            '<div class="cp-reflect-col"><div class="cp-reflect-h">Lessons learned</div><p>' + c.reflection.learned + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<nav class="wrap cp-pager">' +
        '<a class="cp-pager-btn prev" href="#work/' + CASES[prev].slug + '"><span class="dir">\u2190 Previous</span><span class="nm">' + CASES[prev].shortTitle + '</span></a>' +
        '<a class="cp-pager-btn home" href="#work"><span class="dir">\u00b7</span><span class="nm">All work</span></a>' +
        '<a class="cp-pager-btn next" href="#work/' + CASES[next].slug + '"><span class="dir">Next \u2192</span><span class="nm">' + CASES[next].shortTitle + '</span></a>' +
      '</nav>' +

      '<section class="cp-cta reveal">' +
        '<div class="cp-cta-glow"></div>' +
        '<div class="wrap"><div class="cp-cta-inner">' +
          '<h2 class="cp-cta-head">Interested in working together?</h2>' +
          '<p class="cp-cta-sub">I\u2019m open to design system leadership, senior product design, and consulting opportunities.</p>' +
          '<div class="cp-cta-actions">' +
            '<a class="contact-btn contact-btn--primary" href="mailto:jess3powell@gmail.com"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m22 6-10 7L2 6"/></svg> Send an Email</a>' +
            '<a class="contact-btn contact-btn--ghost" href="https://www.linkedin.com/in/jessica-jones-57a517180/" target="_blank" rel="noopener">LinkedIn <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg></a>' +
          '</div>' +
        '</div></div>' +
      '</section>';

    bindCounters(casePage);
    // Case-study content is shown immediately — never gated on an animation that
    // could get stuck hidden (IntersectionObserver / transition timing). The home
    // page keeps its scroll-reveal animations; case pages prioritise visibility.
    casePage.querySelectorAll('.reveal').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  function findCaseBySlug(slug) {
    for (var i = 0; i < CASES.length; i++) if (CASES[i].slug === slug) return i;
    return -1;
  }

  function route() {
    var h = location.hash || '';
    var m = h.match(/^#work\/(.+)$/);
    if (m) {
      var i = findCaseBySlug(m[1]);
      if (i >= 0) {
        home.hidden = true;
        casePage.hidden = false;
        renderCase(i);
        window.scrollTo(0, 0);
        onScroll();
        return;
      }
    }
    // home (with optional in-page anchor)
    if (!casePage.hidden) {
      casePage.hidden = true;
      home.hidden = false;
    }
    onScroll();
  }

  window.addEventListener('hashchange', function () {
    var h = location.hash;
    var anchor = (h === '#work' || h === '' || /^#work\//.test(h)) ? null : h;
    route();
    // if hash is a plain in-page section anchor, smooth scroll to it
    if (anchor && home && !home.hidden) {
      var el = document.querySelector(anchor);
      if (el) { var top = el.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: top, behavior: REDUCED ? 'auto' : 'smooth' }); }
    } else if (h === '#work' && !home.hidden) {
      var work = document.getElementById('work');
      if (work) { var t2 = work.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: t2, behavior: REDUCED ? 'auto' : 'smooth' }); }
    }
  });

  /* in-page nav links: smooth scroll without triggering case route */
  document.querySelectorAll('a[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.charAt(0) !== '#') return;
      if (!home.hidden) {
        var el = document.querySelector(id);
        if (el) { e.preventDefault(); var top = el.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: top, behavior: REDUCED ? 'auto' : 'smooth' }); history.replaceState(null, '', id); }
      }
    });
  });

  // initial route
  route();
})();
