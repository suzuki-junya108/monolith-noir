/* ============================================================
   MONOLITH NOIR v1.0 — Navigation System
   The Brutalist Gallery — Frosted glass sidebar navigation
   Injects shared nav, manages language & mobile drawer
   ============================================================ */

(function () {
  'use strict';

  /* ── Helper: build a nav link ── */
  function navLink(href, target, index, labelKey, labelText) {
    return '<a href="' + href + '" class="mn-nav__link" data-target="' + target + '" aria-label="' + labelText + '">'
      + '<span class="mn-nav__link-index">' + index + '</span>'
      + '<span class="mn-nav__link-name" data-i18n="' + labelKey + '">' + labelText + '</span>'
      + '<svg class="mn-icon" aria-hidden="true"><use href="#mn-icon-arrow-right"></use></svg>'
      + '</a>';
  }

  /* ── Nav HTML ── */
  var NAV_HTML = ''
    + '<nav class="mn-nav" id="mn-nav-el" role="navigation" aria-label="Main navigation">'

    /* ── Header ── */
    + '<div class="mn-nav__header">'
    +   '<div class="mn-nav__logo-mark" aria-hidden="true">MN</div>'
    +   '<div>'
    +     '<div class="mn-nav__brand-name">MONOLITH NOIR</div>'
    +     '<div class="mn-nav__brand-sub">v1.0</div>'
    +   '</div>'
    + '</div>'

    /* ── Pages ── */
    + '<div class="mn-nav__section">'
    +   '<div class="mn-nav__section-label" data-i18n="nav.pages">PAGES</div>'
    +   navLink('index.html',          'index',          '01', 'nav.landing',      'LANDING')
    +   navLink('dashboard.html',      'dashboard',      '02', 'nav.dashboard',    'DASHBOARD')
    +   navLink('gallery.html',        'gallery',        '03', 'nav.gallery',      'GALLERY')
    +   navLink('gallery-detail.html', 'gallery-detail', '04', 'nav.item_detail',  'ITEM DETAIL')
    +   navLink('icons.html',          'icons',          '05', 'nav.icons',        'ICONS')
    + '</div>'

    /* ── Samples ── */
    + '<div class="mn-nav__section">'
    +   '<div class="mn-nav__section-label" data-i18n="nav.samples">SAMPLES</div>'
    +   navLink('product.html',   'product',   '08', 'nav.product',   'PRODUCT')
    +   navLink('login.html',     'login',     '09', 'nav.login',     'LOGIN')
    +   navLink('register.html',  'register',  '10', 'nav.register',  'REGISTER')
    +   navLink('contact.html',   'contact',   '11', 'nav.contact',   'CONTACT')
    +   navLink('pricing.html',   'pricing',   '12', 'nav.pricing',   'PRICING')
    +   navLink('profile.html',   'profile',   '13', 'nav.profile',   'PROFILE')
    +   navLink('blog.html',      'blog',      '14', 'nav.blog',      'BLOG')
    +   navLink('analytics.html', 'analytics', '15', 'nav.analytics', 'ANALYTICS')
    +   navLink('inbox.html',     'inbox',     '16', 'nav.inbox',     'INBOX')
    +   navLink('errors.html',    'errors',    '17', 'nav.errors',    'ERRORS')
    + '</div>'

    /* ── System ── */
    + '<div class="mn-nav__section">'
    +   '<div class="mn-nav__section-label" data-i18n="nav.system">SYSTEM</div>'
    +   navLink('docs.html',     'docs',     '06', 'nav.design_docs', 'DESIGN DOCS')
    +   navLink('settings.html', 'settings', '07', 'nav.settings',    'SETTINGS')
    + '</div>'

    /* ── Tools ── */
    + '<div class="mn-nav__section">'
    +   '<div class="mn-nav__section-label" data-i18n="nav.tools">TOOLS</div>'
    +   navLink('generator.html', 'generator', '', 'nav.generator', 'GENERATOR')
    + '</div>'

    /* ── Language ── */
    + '<div class="mn-nav__lang-panel">'
    +   '<div class="mn-nav__section-label">LANGUAGE</div>'
    +   '<div class="mn-nav__lang-btns" role="group" aria-label="Language">'
    +     '<button class="mn-lang-btn" data-lang="ja" aria-label="\u65E5\u672C\u8A9E" aria-pressed="false">'
    +       '<span class="mn-lang-btn__label">JA</span>'
    +       '<span class="mn-lang-btn__name">\u65E5\u672C\u8A9E</span>'
    +     '</button>'
    +     '<button class="mn-lang-btn" data-lang="en" aria-label="English" aria-pressed="true">'
    +       '<span class="mn-lang-btn__label">EN</span>'
    +       '<span class="mn-lang-btn__name">English</span>'
    +     '</button>'
    +   '</div>'
    + '</div>'

    /* ── Footer ── */
    + '<div class="mn-nav__footer">'
    +   '<div data-i18n="nav.footer">THE BRUTALIST GALLERY</div>'
    + '</div>'

    + '</nav>'

    /* ── Mobile toggle button ── */
    + '<button class="mn-nav-toggle" id="mn-nav-toggle" aria-label="Toggle navigation">'
    +   '<svg class="mn-icon mn-icon--lg" aria-hidden="true"><use href="#mn-icon-menu"></use></svg>'
    + '</button>';

  /* ── Mount: replace #mn-nav placeholder ── */
  var mount = document.getElementById('mn-nav');
  if (mount) {
    mount.outerHTML = NAV_HTML;
  }

  /* ── Active page highlighting ── */
  var currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    var activeLink = document.querySelector('.mn-nav__link[data-target="' + currentPage + '"]');
    if (activeLink) {
      activeLink.classList.add('mn-nav__link--active');
      activeLink.setAttribute('aria-current', 'page');
    }
  }

  /* ── Mobile navigation ── */
  var backdrop = document.createElement('div');
  backdrop.className = 'mn-nav-backdrop';
  backdrop.id = 'mn-nav-backdrop';
  document.body.appendChild(backdrop);

  function closeNav() {
    var nav = document.getElementById('mn-nav-el');
    var bd = document.getElementById('mn-nav-backdrop');
    if (nav) nav.classList.remove('mn-nav--open');
    if (bd) bd.classList.remove('mn-nav-backdrop--visible');
  }

  function openNav() {
    var nav = document.getElementById('mn-nav-el');
    var bd = document.getElementById('mn-nav-backdrop');
    if (nav) nav.classList.add('mn-nav--open');
    if (bd) bd.classList.add('mn-nav-backdrop--visible');
  }

  /* Toggle button + close on outside click */
  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('#mn-nav-toggle');
    if (toggle) {
      var nav = document.getElementById('mn-nav-el');
      if (nav && nav.classList.contains('mn-nav--open')) {
        closeNav();
      } else {
        openNav();
      }
      return;
    }

    /* Close when clicking outside nav on mobile */
    if (window.innerWidth <= 768) {
      var nav = document.getElementById('mn-nav-el');
      if (nav && nav.classList.contains('mn-nav--open') && !nav.contains(e.target)) {
        closeNav();
      }
    }
  });

  /* Close on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && window.innerWidth <= 768) {
      closeNav();
    }
  });

  /* ── Public API ── */
  window.MonolithNoir = {
    setLang: function (lang) {
      /* Delegated to i18n.js — stub until it loads */
      if (window.MonolithNoir.setLang !== arguments.callee) {
        window.MonolithNoir.setLang(lang);
      }
    },
    getLang: function () {
      try { return localStorage.getItem('mn-lang') || 'en'; } catch (e) { return 'en'; }
    }
  };

})();
