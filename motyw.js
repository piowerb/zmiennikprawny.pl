/* Wygląd strony: nowoczesny (domyślny) albo klasyczny. Wybór zostaje w localStorage tej przeglądarki, bez cookies.
   Wygląd klasyczny działa tylko na szerokich ekranach (komputer); na telefonie zawsze nowoczesny, bez przełącznika. */
(function () {
  var KEY = 'zp-motyw', root = document.documentElement, saved = null;
  var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : { matches: true };
  try {
    var q = new URLSearchParams(location.search).get('motyw');
    if (q === 'klasyczny' || q === 'nowoczesny') localStorage.setItem(KEY, q);
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  function apply() { root.classList.toggle('klasyczny', saved === 'klasyczny' && wide.matches); }
  apply();

  function current() { return saved === 'klasyczny' ? 'klasyczny' : 'nowoczesny'; }

  function sync() {
    var c = current(), chosen = null;
    try { chosen = localStorage.getItem(KEY); } catch (e) {}
    document.querySelectorAll('.motyw-sw button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-motyw') === c ? 'true' : 'false');
    });
    if (!chosen) return;
    // Wybór przechodzi do aplikacji (inna domena, więc osobna pamięć przeglądarki).
    document.querySelectorAll('a[href^="https://app.zmiennikprawny.pl"]').forEach(function (a) {
      try { var u = new URL(a.href); u.searchParams.set('motyw', c); a.href = u.toString(); } catch (e) {}
    });
  }

  function set(v) {
    saved = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
    apply();
    sync();
    document.dispatchEvent(new Event('zp-motyw'));
  }
  if (wide.addEventListener) wide.addEventListener('change', function () { apply(); document.dispatchEvent(new Event('zp-motyw')); });

  function mount() {
    var host = document.querySelector('footer .wrap') || document.querySelector('main');
    if (host && !host.querySelector('.motyw-sw')) {
      var row = document.createElement('div');
      row.className = 'motyw-row';
      row.innerHTML = '<span id="motyw-l">Wygląd strony:</span>' +
        '<div class="motyw-sw" role="group" aria-labelledby="motyw-l">' +
        '<button type="button" data-motyw="nowoczesny">Nowoczesny</button>' +
        '<button type="button" data-motyw="klasyczny">Klasyczny</button></div>';
      host.appendChild(row);
      row.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-motyw]');
        if (b) set(b.getAttribute('data-motyw'));
      });
    }
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
