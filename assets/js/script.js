/* Sunshine Hospitality Services — interactions V20 */
(function () {
  'use strict';
  const SITE_BUILD = '2026.12.05.36';
  const BUILD_KEY = 'sunshine_site_build';
  const THEME_KEY = 'sunshine_theme';

  /* Versioned cache state without clearing unrelated browser storage. */
  try {
    if (localStorage.getItem(BUILD_KEY) !== SITE_BUILD) localStorage.setItem(BUILD_KEY, SITE_BUILD);
  } catch (e) {}

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const moreToggle = document.querySelector('.nav-more-toggle');
  const moreMenu = document.querySelector('.nav-more');
  const themeToggle = document.querySelector('.theme-toggle');
  const yearNodes = document.querySelectorAll('[data-year]');
  const whatsappNumber = '919000202024';

  const ICONS = {
    moon: '<svg class="svg-icon moon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.7A8.5 8.5 0 0 1 9.3 3.5 8.5 8.5 0 1 0 20.5 14.7Z"/></svg>',
    sun: '<svg class="svg-icon sun-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    arrow: '<svg class="svg-icon arrow-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'
  };

  function closeMore() {
    if (!moreMenu) return;
    moreMenu.classList.remove('open');
    if (moreToggle) moreToggle.setAttribute('aria-expanded', 'false');
  }

  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (navToggle && nav && navToggle.getAttribute('data-nav-toggle-ready') !== 'true') {
    navToggle.setAttribute('data-nav-toggle-ready', 'true');
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      closeMore();
    }));
  }

  if (moreToggle && moreMenu) {
    moreToggle.addEventListener('click', event => {
      event.stopPropagation();
      const open = moreMenu.classList.toggle('open');
      moreToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', event => {
      if (!moreMenu.contains(event.target)) closeMore();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeMore(); if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); if (navToggle) { navToggle.setAttribute('aria-expanded','false'); navToggle.setAttribute('aria-label','Open menu'); navToggle.focus(); } } }
    });
  }

  /* Current-page navigation state for sighted and assistive-technology users. */
  (function markCurrentNav() {
    const current = (location.pathname.replace(/\/+$/, '') || '/');
    document.querySelectorAll('.site-nav a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      const target = (href.replace(/\/+$/, '') || '/');
      if (target === current) link.setAttribute('aria-current','page');
    });
    const more = document.querySelector('.nav-more');
    if (more && more.querySelector('[aria-current="page"]') && moreToggle) moreToggle.setAttribute('aria-current','true');
  })();

  /* Lightweight scroll reveals: premium motion without hiding content from crawlers. */
  (function setupRevealMotion() {
    const targets = Array.from(document.querySelectorAll('main > section, .service-card-v9, .card, .step, .article .card, .audience-links a, .check-list-v9 > div'));
    targets.forEach((el, i) => { el.classList.add('sunshine-reveal'); if (i < 8) el.style.setProperty('--reveal-delay', (i * 35) + 'ms'); });
    if (!('IntersectionObserver' in window) || prefersReducedMotion) { targets.forEach(el => el.classList.add('sunshine-reveal-visible')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('sunshine-reveal-visible'); io.unobserve(entry.target); } }), { threshold: .08, rootMargin: '0px 0px -35px 0px' });
    targets.forEach(el => io.observe(el));
    // Safety net: a fast programmatic scroll, an anchor jump, or a missed observer
    // callback should never leave content permanently invisible. Force-reveal
    // anything still hidden a couple of seconds after load, no matter what.
    setTimeout(() => {
      targets.forEach(el => el.classList.add('sunshine-reveal-visible'));
      io.disconnect();
    }, 2500);
  })();

  function setTheme(mode, animate) {
    const dark = mode === 'dark';
    const root = document.documentElement;
    if (animate && !prefersReducedMotion) {
      root.classList.add('theme-transition');
      window.clearTimeout(window.__sunshineThemeTimer);
      window.__sunshineThemeTimer = window.setTimeout(() => root.classList.remove('theme-transition'), 360);
    }
    root.classList.toggle('theme-dark', dark);
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) {}
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    const icon = themeToggle.querySelector('.theme-icon');
    const label = themeToggle.querySelector('.theme-label');
    if (icon) icon.innerHTML = dark ? ICONS.sun : ICONS.moon;
    if (label) label.textContent = dark ? 'Light' : 'Dark';
    themeToggle.classList.add('is-switching');
    window.clearTimeout(window.__sunshineThemeIconTimer);
    window.__sunshineThemeIconTimer = window.setTimeout(() => themeToggle.classList.remove('is-switching'), 280);
  }

  if (themeToggle) {
    let saved = 'light';
    try { saved = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) {}
    setTheme(document.documentElement.classList.contains('theme-dark') || saved === 'dark' ? 'dark' : 'light', false);
    themeToggle.addEventListener('click', () => setTheme(document.documentElement.classList.contains('theme-dark') ? 'light' : 'dark', true));
  }

  /* Retry transient remote/local image failures, based on the reference site's resilient image handling. */
  window.handleImgError = function (img) {
    if (!img || img.dataset.retries === 'done') return;
    const retries = parseInt(img.dataset.retries || '0', 10);
    if (retries < 2) {
      img.dataset.retries = String(retries + 1);
      const base = (img.currentSrc || img.src || '').split('?')[0];
      setTimeout(() => { img.src = base + (base.includes('?') ? '&' : '?') + 'retry=' + Date.now(); }, 700 * (retries + 1));
    } else {
      img.dataset.retries = 'done';
      img.classList.add('image-missing');
    }
  };
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading') && !img.classList.contains('brand-logo-img')) img.loading = 'lazy';
    img.addEventListener('error', () => window.handleImgError(img));
  });

  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());

  /* Accessible smooth in-page navigation. */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });

  /* FAQ keyboard/ARIA support for pages using the custom accordion markup. */
  document.querySelectorAll('.faq-item').forEach((item, index) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;
    const answerId = answer.id || `faq-answer-${index + 1}`;
    answer.id = answerId;
    question.setAttribute('aria-controls', answerId);
    question.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');
    question.addEventListener('click', () => {
      const open = !item.classList.contains('active');
      item.classList.toggle('active', open);
      question.setAttribute('aria-expanded', String(open));
    });
  });

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-up,.reveal-zoom').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-up,.reveal-zoom').forEach(el => el.classList.add('visible'));
  }

  const formStateTimers = new WeakMap();
  function showState(form, type, text) {
    const parent = form && form.parentElement;
    const box = parent ? parent.querySelector('.' + type) : null;
    if (!box) return;
    parent.querySelectorAll('.success,.info,.error').forEach(state => {
      window.clearTimeout(formStateTimers.get(state));
      state.classList.remove('show');
    });
    box.textContent = text;
    box.classList.add('show');
    formStateTimers.set(box, window.setTimeout(() => box.classList.remove('show'), 7000));
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, '');
    return /^[+\d()\s-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
  }

  function openWhatsApp(form) {
    const fd = new FormData(form);
    const get = key => String(fd.get(key) || '').trim();
    const name = get('Name');
    const company = get('Company');
    const phone = get('Phone');
    const email = get('Email');
    const service = get('Service') || get('Service Required');
    const location = get('Location');
    const area = get('Area');
    const timeline = get('Timeline');
    const message = get('Message') || get('Requirement');
    if (!name || !phone || !service) { showState(form, 'error', 'Please enter your name, phone number and required service.'); return; }
    if (!isValidPhone(phone)) { showState(form, 'error', 'Please enter a valid phone number using 7 to 15 digits.'); return; }
    const lines = ['Hello Sunshine Facilities,', '', 'I would like to enquire about your services.', '', `Name: ${name}`, company ? `Company: ${company}` : '', `Phone: ${phone}`, email ? `Email: ${email}` : '', `Service Required: ${service}`, location ? `Location: ${location}` : '', area ? `Approximate area or size: ${area}` : '', timeline ? `Preferred timeline: ${timeline}` : '', message ? `Requirement: ${message}` : ''].filter(Boolean);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    showState(form, 'info', 'WhatsApp will open with your enquiry. Review the details and tap Send to submit it.');
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  document.querySelectorAll('form[data-whatsapp-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    openWhatsApp(form);
  }));

})();
