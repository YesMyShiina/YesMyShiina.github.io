/* Mahiru · YesMyShiina — small interactions, no dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STORAGE_KEY = 'mahiru-site';

  /* ---------- persisted state ---------- */
  function readState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeState(patch) {
    var next = readState();
    for (var k in patch) { if (Object.prototype.hasOwnProperty.call(patch, k)) next[k] = patch[k]; }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
  }

  /* ---------- language ---------- */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));

  function lang() { return root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en'; }

  function syncAria() {
    var l = lang();
    var themed = document.querySelectorAll('[data-aria-en][data-aria-zh]');
    Array.prototype.forEach.call(themed, function (el) {
      el.setAttribute('aria-label', l === 'zh' ? el.getAttribute('data-aria-zh') : el.getAttribute('data-aria-en'));
    });
  }

  function setLang(next, persist) {
    next = next === 'zh' ? 'zh' : 'en';
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next === 'zh' ? 'zh-Hant' : 'en');
    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === next ? 'true' : 'false');
    });
    syncAria();
    if (persist) writeState({ lang: next });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-set-lang'), true); });
  });

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() { return root.getAttribute('data-theme') === 'dusk' ? 'dusk' : 'day'; }

  function syncTheme() {
    var dusk = currentTheme() === 'dusk';
    if (themeMeta) themeMeta.setAttribute('content', dusk ? '#181013' : '#fbf3e7');
    if (themeBtn) {
      // The label describes the action the button performs next.
      themeBtn.setAttribute('data-aria-en', dusk ? 'Switch to day theme' : 'Switch to night theme');
      themeBtn.setAttribute('data-aria-zh', dusk ? '切換到日間模式' : '切換到夜間模式');
    }
    syncAria();
  }

  function setTheme(next, persist) {
    next = next === 'dusk' ? 'dusk' : 'day';
    root.setAttribute('data-theme', next);
    syncTheme();
    if (persist) writeState({ theme: next });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(currentTheme() === 'dusk' ? 'day' : 'dusk', true);
    });
  }

  // Sync button states / labels with whatever the head script picked.
  setLang(lang(), false);
  syncTheme();

  /* ---------- copy handle ---------- */
  var copyBtn = document.getElementById('copy-handle');
  var copyStatus = document.getElementById('copy-status');
  var copyTimer = null;

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function announceCopied(ok) {
    if (!copyBtn) return;
    copyBtn.setAttribute('data-copied', ok ? 'true' : 'false');
    if (copyStatus) {
      copyStatus.textContent = ok
        ? (lang() === 'zh' ? '已複製 @YesMyShiina 到剪貼簿' : 'Copied @YesMyShiina to clipboard')
        : (lang() === 'zh' ? '複製失敗，請手動複製 @YesMyShiina' : 'Copy failed — please copy @YesMyShiina manually');
    }
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyBtn.setAttribute('data-copied', 'false');
    }, 1900);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = '@YesMyShiina';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { announceCopied(true); }, function () {
          announceCopied(fallbackCopy(text));
        });
      } else {
        announceCopied(fallbackCopy(text));
      }
    });
  }

  /* ---------- header shadow on scroll ---------- */
  var header = document.getElementById('site-header');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);

  function markActive(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) { a.setAttribute('aria-current', 'location'); } else { a.removeAttribute('aria-current'); }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { markActive(sections[i].id); return; }
      }
      markActive('');
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(function (sec) { navObserver.observe(sec); });
  }
})();
