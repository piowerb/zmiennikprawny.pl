/* Wygląd strony: nowoczesny (domyślny) albo klasyczny. Wybór zostaje w localStorage tej przeglądarki, bez cookies.
   Wygląd klasyczny działa tylko na szerokich ekranach (komputer); na telefonie zawsze nowoczesny, bez przełącznika.
   NA RAZIE UKRYTE: przełącznik i wygląd klasyczny działają tylko w przeglądarce, w której otwarto stronę
   z ?motyw-test=1 (wyłączenie: ?motyw-test=0). Dla pozostałych strona wygląda jak dotąd. */
(function () {
  var KEY = 'zp-motyw', DEV = 'zp-motyw-test', root = document.documentElement, saved = null, dev = false;
  var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : { matches: true };
  try {
    var params = new URLSearchParams(location.search), t = params.get('motyw-test');
    if (t === '1') localStorage.setItem(DEV, '1');
    if (t === '0') localStorage.removeItem(DEV);
    dev = localStorage.getItem(DEV) === '1';
    var q = params.get('motyw');
    if (dev && (q === 'klasyczny' || q === 'nowoczesny')) localStorage.setItem(KEY, q);
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  // Wygląd klasyczny i adresy testowe (?motyw=…, ?motyw-test=…) mają na razie noindex – Google indeksuje tylko wersję nowoczesną.
  function noindex() {
    var m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m); }
    m.content = 'noindex, nofollow';
  }
  var testUrl = /[?&]motyw(-test)?=/.test(location.search);
  function apply() {
    root.classList.toggle('klasyczny', dev && saved === 'klasyczny' && wide.matches);
    if (testUrl || root.classList.contains('klasyczny')) noindex();
  }
  apply();

  function current() { return saved === 'klasyczny' ? 'klasyczny' : 'nowoczesny'; }

  function sync() {
    var c = current(), chosen = null;
    try { chosen = localStorage.getItem(KEY); } catch (e) {}
    document.querySelectorAll('.motyw-sw button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-motyw') === c ? 'true' : 'false');
    });
    if (!dev || !chosen) return;
    // Wybór przechodzi do aplikacji (inna domena, więc osobna pamięć przeglądarki).
    document.querySelectorAll('a[href^="https://app.zmiennikprawny.pl"]').forEach(function (a) {
      try { var u = new URL(a.href); u.searchParams.set('motyw', c); u.searchParams.set('motyw-test', '1'); a.href = u.toString(); } catch (e) {}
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
    if (!dev) return;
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
        if (!b) return;
        set(b.getAttribute('data-motyw'));
        // Przełącznik jest w stopce, a nowy wygląd najlepiej widać od góry strony
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
