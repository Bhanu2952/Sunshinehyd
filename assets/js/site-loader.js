/* Sunshine Hospitality Services — JS-rendered site loader V20 */
(function () {
  'use strict';
  var BUILD = '2026.12.05.36';
  var script = document.currentScript;
  var loaderUrl = script ? new URL(script.src, document.baseURI) : new URL('/assets/js/site-loader.js', document.baseURI);
  var SITE_ROOT = new URL('/', loaderUrl).href;
  var ROUTES = {
    '/': 'index.html',
    '/about/': 'about.html',
    '/services/': 'services.html',
    '/industries/': 'industries.html',
    '/why-choose-us/': 'why-choose-us.html',
    '/blog/': 'blog.html',
    '/careers/': 'careers.html',
    '/contact/': 'contact.html',
    '/faq/': 'faq.html',
    '/gallery/': 'gallery.html',
    '/equipment/': 'equipment.html',
    '/projects/': 'projects.html',
    '/privacy-policy/': 'privacy-policy.html',
    '/terms-conditions/': 'terms-conditions.html',
    '/404/': '404.html'
  };

  function registerDynamicRoutes() {
    Object.keys(window.SUNSHINE_PAGES || {}).forEach(function (key) {
      if (key.indexOf('services/') === 0 || key.indexOf('blog/') === 0) {
        ROUTES['/' + key.slice(0, -5) + '/'] = key;
      }
    });
  }

  function normalPath() {
    var path = location.pathname.replace(/\/+/g, '/');
    if (path.length > 1 && !path.endsWith('/')) path += '/';
    return path;
  }

  function routeKey() {
    var path = normalPath();
    if (ROUTES[path]) return ROUTES[path];

    /* Backward compatibility for old .html URLs. */
    var legacy = path.replace(/\/$/, '');
    var match = legacy.match(/\/([^/]+)\.html$/i);
    if (match) {
      var candidate = match[1] + '.html';
      if ((window.SUNSHINE_PAGES || {})[candidate]) return candidate;
      var nested = legacy.replace(/^\//, '') + '.html';
      if ((window.SUNSHINE_PAGES || {})[nested]) return nested;
    }
    return '404.html';
  }

  function isExternal(value) {
    return !value || /^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(value) || value.charAt(0) === '/';
  }

  function resolveRootAsset(value) {
    if (isExternal(value)) return value;
    if (/^(assets\/|manifest\.json$|sitemap\.xml$|robots\.txt$|llms\.txt$)/i.test(value)) {
      return new URL(value.replace(/^\/+/, ''), SITE_ROOT).href;
    }
    return value;
  }

  function setThemeEarly() {
    try {
      if (localStorage.getItem('sunshine_theme') === 'dark') {
        document.documentElement.classList.add('theme-dark');
      }
    } catch (e) {}
  }

  function setupStaticNavigation() {
    var navToggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.site-nav');
    if (!navToggle || !nav || navToggle.getAttribute('data-nav-toggle-ready') === 'true') return;

    navToggle.setAttribute('data-nav-toggle-ready', 'true');
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  function addHead(markup) {
    if (!markup || document.head.querySelector("meta[data-sunshine-static-head]")) return;
    var template = document.createElement('template');
    template.innerHTML = markup;
    Array.from(template.content.querySelectorAll('[href],[src]')).forEach(function (el) {
      if (el.hasAttribute('href')) el.setAttribute('href', resolveRootAsset(el.getAttribute('href')));
      if (el.hasAttribute('src')) el.setAttribute('src', resolveRootAsset(el.getAttribute('src')));
    });
    Array.from(template.content.childNodes).forEach(function (node) {
      document.head.appendChild(node.cloneNode(true));
    });
  }

  function addStructuredData(items) {
    if (document.head.querySelector("script[data-sunshine-schema]")) return;
    (items || []).forEach(function (item) {
      if (!item || item.type !== 'application/ld+json' || !item.content) return;
      var script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = item.content;
      document.head.appendChild(script);
    });
  }

  function loadScript(url, done) {
    var s = document.createElement('script');
    s.src = url;
    s.defer = true;
    s.onload = done || function () {};
    s.onerror = function () {
      console.error('Sunshine asset failed:', url);
      document.documentElement.classList.add('js-load-error');
    };
    document.body.appendChild(s);
  }

  function render() {
    setThemeEarly();
    registerDynamicRoutes();
    var pages = window.SUNSHINE_PAGES || {};
    var key = routeKey();
    var page = pages[key] || pages['404.html'];

    if (!page) {
      document.body.innerHTML = '<main class="site-fatal"><div><h1>Sunshine Hospitality Services</h1><p>Please refresh the page once.</p></div></main>';
      return;
    }

    addHead(page.head);
    addStructuredData(page.scripts);
    var prerendered = document.body.getAttribute('data-static-page') === key &&
      document.body.getAttribute('data-static-build') === BUILD;
    if (!prerendered) {
      document.body.innerHTML = page.body || '';
      document.body.setAttribute('data-static-page', key);
      document.body.setAttribute('data-static-build', BUILD);
    }

    /* Resolve root assets without breaking nested routes. */
    document.querySelectorAll('[href],[src]').forEach(function (el) {
      if (el.hasAttribute('href')) el.setAttribute('href', resolveRootAsset(el.getAttribute('href')));
      if (el.hasAttribute('src')) el.setAttribute('src', resolveRootAsset(el.getAttribute('src')));
    });

    loadScript(new URL('assets/js/script.js?v=' + BUILD, SITE_ROOT).href);
  }

  setThemeEarly();
  setupStaticNavigation();
  var content = document.createElement('script');
  content.src = new URL('assets/js/site-content.js?v=' + BUILD, SITE_ROOT).href;
  content.defer = true;
  content.onload = render;
  content.onerror = function () {
    console.error('Sunshine content failed:', content.src);
    document.documentElement.classList.add('js-load-error');
  };
  document.head.appendChild(content);
})();
