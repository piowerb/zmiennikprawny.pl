/* Wygląd strony: nowoczesny (domyślny) albo klasyczny. Wybór zostaje w localStorage tej przeglądarki, bez cookies. */
(function () {
  var KEY = 'zp-motyw', root = document.documentElement, saved = null;
  try {
    var q = new URLSearchParams(location.search).get('motyw');
    if (q === 'klasyczny' || q === 'nowoczesny') localStorage.setItem(KEY, q);
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  if (saved === 'klasyczny') root.classList.add('klasyczny');

  function current() { return root.classList.contains('klasyczny') ? 'klasyczny' : 'nowoczesny'; }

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
    try { localStorage.setItem(KEY, v); } catch (e) {}
    root.classList.toggle('klasyczny', v === 'klasyczny');
    sync();
    document.dispatchEvent(new Event('zp-motyw'));
  }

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
