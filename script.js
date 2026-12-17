/* Progressive enhancement: the entire folder is served as ordinary static files. */
(function () {
  'use strict';
  var copy = window.PARU_COPY;
  if (!copy) return;
  var root = document.documentElement;
  var tabs = Array.from(document.querySelectorAll('[data-tab]'));
  var keys = tabs.map(function (tab) { return tab.dataset.tab; });
  var active = 'discover';
  var language = 'en';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var image = document.getElementById('preview-image');
  var panel = document.getElementById('preview-panel');
  var textPanel = document.getElementById('preview-copy');
  var menu = document.querySelector('.menu-toggle');
  var navigation = document.getElementById('navigation');

  function value(path) {
    return path.split('.').reduce(function (item, key) { return item[key]; }, copy[language]);
  }
  function animateChange(pointer) {
    [image, textPanel].forEach(function (element) {
      if (!element.getAnimations) return;
      element.getAnimations().forEach(function (animation) { animation.cancel(); });
      if (pointer && !reducedMotion.matches && element.animate) {
        element.animate([{opacity: .55, transform: 'translateY(6px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 200, easing: 'cubic-bezier(.23,1,.32,1)'});
      }
    });
  }
  function updateScreen(pointer) {
    document.querySelector('.preview-tabs').classList.toggle('instant', !pointer);
    var screen = copy[language].screens[active];
    image.style.setProperty('--concept', (keys.indexOf(active) * 25) + '%');
    image.setAttribute('aria-label', screen.alt);
    document.getElementById('preview-title').textContent = screen.title;
    document.getElementById('preview-description').textContent = screen.body;
    var list = document.getElementById('preview-points');
    list.replaceChildren();
    screen.points.forEach(function (point) {
      var item = document.createElement('li');
      item.textContent = point;
      list.appendChild(item);
    });
    panel.setAttribute('aria-labelledby', 'tab-' + active);
    tabs.forEach(function (tab) {
      var selected = tab.dataset.tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    animateChange(pointer);
  }
  function selectTab(key, pointer) {
    if (active === key) return;
    active = key;
    updateScreen(pointer);
  }
  function closeMenu() {
    navigation.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', copy[language].nav.menu);
    menu.querySelector('use').setAttribute('href', '#menu');
  }
  function setLanguage(next, persist) {
    language = next === 'ru' ? 'ru' : 'en';
    root.lang = language;
    document.title = copy[language].meta.title;
    document.querySelector('meta[name="description"]').content = copy[language].meta.description;
    document.querySelectorAll('[data-copy]').forEach(function (element) { element.textContent = value(element.dataset.copy); });
    document.querySelectorAll('[data-label]').forEach(function (element) { element.setAttribute('aria-label', value(element.dataset.label)); });
    document.querySelectorAll('[data-language]').forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.language === language)); });
    var legalPaths = {privacy: 'privacy-policy', terms: 'terms-of-service'};
    document.querySelectorAll('[data-legal-page]').forEach(function (link) {
      var page = legalPaths[link.dataset.legalPage];
      if (!page) return;
      link.setAttribute('href', page + (language === 'ru' ? '-ru' : '') + '.html');
      link.setAttribute('hreflang', language);
    });
    document.querySelector('.hero-phone-front').setAttribute('aria-label', copy[language].screens.discover.alt);
    document.querySelector('.hero-phone-back').setAttribute('aria-label', copy[language].screens.feed.alt);
    navigation.setAttribute('aria-label', language === 'ru' ? 'Основная навигация' : 'Main navigation');
    closeMenu();
    updateScreen(false);
    if (persist) {
      try { localStorage.setItem('paru-language', language); } catch (_) { /* Storage can be unavailable. */ }
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (_) { /* A direct file preview still works. */ }
    }
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function (event) { selectTab(tab.dataset.tab, event.detail > 0); });
    tab.addEventListener('keydown', function (event) {
      var destination;
      if (event.key === 'ArrowRight') destination = (index + 1) % keys.length;
      if (event.key === 'ArrowLeft') destination = (index + keys.length - 1) % keys.length;
      if (event.key === 'Home') destination = 0;
      if (event.key === 'End') destination = keys.length - 1;
      if (destination === undefined) return;
      event.preventDefault();
      selectTab(keys[destination], false);
      tabs[destination].focus({preventScroll: true});
    });
  });
  document.querySelectorAll('[data-select]').forEach(function (link) {
    link.addEventListener('click', function () { selectTab(link.dataset.select, false); });
  });
  document.querySelectorAll('[data-language]').forEach(function (button) {
    button.addEventListener('click', function () { setLanguage(button.dataset.language, true); });
  });
  menu.addEventListener('click', function () {
    if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(); return; }
    navigation.classList.add('is-open');
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', copy[language].nav.close);
    menu.querySelector('use').setAttribute('href', '#close');
  });
  navigation.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
  });
  var requested = new URLSearchParams(window.location.search).get('lang');
  if (!requested) {
    try { requested = localStorage.getItem('paru-language'); } catch (_) { /* Use browser language below. */ }
  }
  if (!requested) requested = navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  setLanguage(requested, false);
  root.classList.add('js');
}());
