/* Shared language toggle + helpers for the design-sample demo pages.
   Pages mark translatable text with data-ar / data-en (text), data-ph-ar /
   data-ph-en (input placeholders) and data-title-ar / data-title-en (<title>),
   and re-render dynamic content on the 'langchange' event via T(ar, en). */
(function () {
  var KEY = 'mh-demo-lang';
  var lang = 'ar';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ar'; } catch (e) {}

  window.T = function (ar, en) { return lang === 'ar' ? ar : en; };

  function apply() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    var els = document.querySelectorAll('[data-ar]');
    for (var i = 0; i < els.length; i++) {
      var v = lang === 'ar' ? els[i].getAttribute('data-ar') : els[i].getAttribute('data-en');
      if (v !== null) els[i].textContent = v;
    }
    var phs = document.querySelectorAll('[data-ph-ar]');
    for (var j = 0; j < phs.length; j++) {
      var p = lang === 'ar' ? phs[j].getAttribute('data-ph-ar') : phs[j].getAttribute('data-ph-en');
      if (p !== null) phs[j].setAttribute('placeholder', p);
    }
    var t = document.querySelector('title[data-title-ar]');
    if (t) document.title = lang === 'ar' ? t.getAttribute('data-title-ar') : t.getAttribute('data-title-en');

    var btns = document.querySelectorAll('.langbtn');
    for (var k = 0; k < btns.length; k++) btns[k].textContent = lang === 'ar' ? 'English' : 'عربي';

    document.dispatchEvent(new Event('langchange'));
  }

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.langbtn') : null;
    if (!b) return;
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(KEY, lang); } catch (err) {}
    apply();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
