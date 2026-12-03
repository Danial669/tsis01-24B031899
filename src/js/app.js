/* Behavior: language switching, mobile menu, copy-email button, scroll reveal. No dependencies. */
(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'site-lang';
  var root = document.documentElement;

  function safeGet() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function safeSet(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage may be blocked: ignore */ }
  }

  function pickInitialLang() {
    var fromUrl = null;
    try { fromUrl = new URLSearchParams(window.location.search).get('lang'); } catch (e) { /* ignore */ }
    if (LANGS.indexOf(fromUrl) !== -1) { return fromUrl; }
    var stored = safeGet();
    if (LANGS.indexOf(stored) !== -1) { return stored; }
    var nav = String(navigator.language || '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : DEFAULT_LANG;
  }

  function text(lang, key) {
    var dict = (window.I18N && window.I18N[lang]) || {};
    if (dict[key] !== undefined) { return dict[key]; }
    var fallback = (window.I18N && window.I18N[DEFAULT_LANG]) || {};
    return fallback[key];
  }

  var current = DEFAULT_LANG;

  function applyLanguage(lang, remember) {
    if (LANGS.indexOf(lang) === -1 || !window.I18N) { return; }
    current = lang;
    root.setAttribute('lang', lang);

    var title = text(lang, 'meta.title');
    if (title) { document.title = title; }
    var meta = document.querySelector('meta[name="description"]');
    var desc = text(lang, 'meta.description');
    if (meta && desc) { meta.setAttribute('content', desc); }

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n'));
      if (value !== undefined) { el.textContent = value; }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n-aria'));
      if (value !== undefined) { el.setAttribute('aria-label', value); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n-alt'));
      if (value !== undefined) { el.setAttribute('alt', value); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var status = document.getElementById('copy-status');
    if (status) { status.textContent = ''; }

    if (remember) { safeSet(lang); }
  }

  function initLanguage() {
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
      btn.addEventListener('click', function () {
        var chosen = btn.getAttribute('data-lang');
        applyLanguage(chosen, true);
        // Keep the address bar in step with the choice, so a reload or a shared link matches what is shown.
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('lang', chosen);
          window.history.replaceState(null, '', url.toString());
        } catch (e) { /* ignore */ }
      });
    });
    applyLanguage(pickInitialLang(), false);
  }

  function initMenu() {
    var btn = document.querySelector('.menu-btn');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) { return; }
    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('open', open);
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.tagName === 'A') { setOpen(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function initCopy() {
    var button = document.getElementById('copy-mail');
    var link = document.querySelector('.mail-link');
    var status = document.getElementById('copy-status');
    if (!button || !link || !status) { return; }
    button.addEventListener('click', function () {
      var address = link.textContent.trim();
      function done(ok) {
        status.textContent = text(current, ok ? 'contact.copied' : 'contact.failed') || '';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) { return; }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { return; }
    root.classList.add('anim');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
    // Safety net: never leave content hidden if the observer does not fire.
    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add('in'); });
    }, 3000);
  }

  initLanguage();
  initMenu();
  initCopy();
  initReveal();
})();
