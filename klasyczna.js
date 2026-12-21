/* Strona główna w wyglądzie klasycznym: układ jak w urzędowym serwisie prawnym
   (pasek z logo, menu, „Jesteś tutaj”, boczne ramki, wyszukiwarka i tabela aktów).
   Budowana dopiero wtedy, gdy ktoś wybierze wygląd klasyczny, więc nie dubluje treści dla Google.
   Akty: na żywo z publicznego API Sejmu RP (ostatnie 30 dni). */
(function () {
  var APP = 'https://app.zmiennikprawny.pl';
  var root = document.documentElement;
  var built = false;

  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };
  var pad = function (n, l) { return String(n).padStart(l, '0'); };
  var MIES = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];

  function months() {
    var d = new Date(), out = [];
    for (var i = 0; i < 3; i++) {
      var y = d.getFullYear(), m = d.getMonth();
      out.push({ href: APP + '/akty/' + y + '/' + pad(m + 1, 2), label: MIES[m].charAt(0).toUpperCase() + MIES[m].slice(1) + ' ' + y });
      d.setMonth(m - 1, 1);
    }
    return out;
  }

  function box(title, items) {
    return '<div class="kl-box"><div class="kl-box-h">' + title + '</div><ul>' + items.join('') + '</ul></div>';
  }
  var li = function (href, text, attrs) { return '<li><a href="' + href + '"' + (attrs || '') + '>' + text + '</a></li>'; };

  function build() {
    if (built) return;
    built = true;
    var faq = document.querySelector('#faq .faq');
    var mon = months();

    var html =
      '<div class="kl-top"><div class="kl-in kl-top-in">' +
        '<a class="kl-brand" href="/"><img src="logo-128.webp" alt="" width="52" height="52">' +
        '<span><b>ZmiennikPrawny</b><small>Serwis informacyjny o nowych aktach prawnych – Dziennik Ustaw RP</small></span></a>' +
        '<a class="kl-app" href="' + APP + '/">Otwórz aplikację</a>' +
      '</div></div>' +
      '<nav class="kl-nav" aria-label="Menu główne"><div class="kl-in">' +
        '<a href="/" aria-current="page">Strona główna</a>' +
        '<a href="' + APP + '/akty">Nowe akty</a>' +
        '<a href="' + APP + '/projekty">Projekty ustaw</a>' +
        '<a href="' + APP + '/kalendarz">Kalendarz</a>' +
        '<a href="' + APP + '/vacatio-legis">Vacatio legis</a>' +
        '<a href="' + APP + '/egzamin">Egzamin na aplikację</a>' +
        '<a href="#kl-faq">Pytania</a>' +
      '</div></nav>' +
      '<div class="kl-in kl-page">' +
        '<div class="kl-crumbs">Jesteś tutaj: <b>Strona główna</b></div>' +
        '<div class="kl-cols">' +
          '<aside class="kl-side">' +
            box('Wykaz miesięczny', mon.map(function (m, i) { return i === 0 ? '<li><a href="' + m.href + '"><b>» ' + m.label + '</b></a></li>' : li(m.href, m.label); })) +
            box('Rodzaj aktu', [
              li('#kl-wykaz', 'Ustawy', ' data-typ="ustawa"'),
              li('#kl-wykaz', 'Rozporządzenia', ' data-typ="rozporzadzenie"'),
              li('#kl-wykaz', 'Obwieszczenia', ' data-typ="obwieszczenie"'),
              li('#kl-wykaz', 'Wszystkie', ' data-typ=""')
            ]) +
            box('Usługi', [
              li(APP + '/' + '#/obserwowane', 'Powiadomienia o nowych aktach'),
              li(APP + '/kalendarz', 'Kalendarz wejść w życie (iCal)'),
              li(APP + '/rss', 'Kanały RSS'),
              li(APP + '/dla-stron', 'Widżet dla stron WWW'),
              li(APP + '/vacatio-legis', 'Monitor vacatio legis'),
              li(APP + '/egzamin', 'Pytania z egzaminów na aplikację')
            ]) +
            box('O serwisie', [
              li('/jak-powstal', 'Jak powstał projekt'),
              li('/regulamin', 'Regulamin'),
              li('/prywatnosc', 'Polityka prywatności')
            ]) +
          '</aside>' +
          '<main class="kl-main" id="kl-tresc">' +
            '<h1>Nowe akty prawne – Dziennik Ustaw RP</h1>' +
            '<p>ZmiennikPrawny pokazuje nowe ustawy, rozporządzenia i obwieszczenia z Dziennika Ustaw RP, z datą ogłoszenia i wejścia w życie, oraz projekty ustaw rozpatrywane przez Sejm. Korzystanie z serwisu jest bezpłatne i nie wymaga zakładania konta. Dane pochodzą z publicznego API Sejmu RP.</p>' +
            '<form class="kl-search" id="kl-wykaz" role="search">' +
              '<label for="kl-q">Wyszukaj:</label>' +
              '<input id="kl-q" type="search" placeholder="numer pozycji lub słowo z tytułu, np. podatek">' +
              '<label for="kl-r">Rodzaj:</label>' +
              '<select id="kl-r"><option value="">wszystkie</option><option value="ustawa">ustawy</option><option value="rozporzadzenie">rozporządzenia</option><option value="obwieszczenie">obwieszczenia</option></select>' +
              '<button type="submit">Szukaj</button>' +
            '</form>' +
            '<div class="kl-table"><table><caption>Akty ogłoszone w Dzienniku Ustaw w ostatnich 30 dniach</caption>' +
              '<thead><tr><th scope="col">Pozycja</th><th scope="col">PDF</th><th scope="col">Ogłoszono</th><th scope="col">Rodzaj</th><th scope="col">Tytuł</th></tr></thead>' +
              '<tbody id="kl-rows"><tr><td colspan="5">Wczytywanie aktów z API Sejmu RP…</td></tr></tbody></table></div>' +
            '<p class="kl-count" id="kl-count"></p>' +
            '<h2>Informacje o serwisie</h2>' +
            '<ul class="kl-list">' +
              '<li>data ogłoszenia i data wejścia w życie przy każdym akcie, z linkiem do oficjalnego PDF,</li>' +
              '<li>wykaz aktów wchodzących w życie w ciągu najbliższych 14 dni i <a href="' + APP + '/kalendarz">kalendarz</a> do Google, Apple lub Outlooka,</li>' +
              '<li>powiadomienia o nowych aktach w wybranych tematach i podsumowanie tygodnia,</li>' +
              '<li><a href="' + APP + '/projekty">projekty ustaw</a> z etapem prac legislacyjnych,</li>' +
              '<li>wyjaśnienia aktów prostym językiem, z przepisem przy każdej zmianie,</li>' +
              '<li><a href="' + APP + '/egzamin">450 pytań z egzaminów wstępnych</a> na aplikacje 2024–2026, z odpowiedzią i podstawą prawną.</li>' +
            '</ul>' +
            '<div class="kl-ai"><div class="kl-ai-h">Objaśnienie aktu – Dz.U. 2026 poz. 1530 (przykład, wygenerowane przez AI)</div><div class="kl-ai-b">' +
              '<p><b>Czego dotyczy:</b> Akt określa szczegółowy wykaz danych, które przedsiębiorcy telekomunikacyjni muszą zatrzymywać, przechowywać, udostępniać i chronić, oraz wskazuje podmioty zwolnione z tych obowiązków.</p>' +
              '<p><b>Kogo dotyczy:</b> przedsiębiorcy telekomunikacyjni.</p>' +
              '<p class="kl-note">Objaśnienie ma charakter pomocniczy, może zawierać błędy i nie stanowi porady prawnej. Moc prawną ma wyłącznie tekst opublikowany w Dzienniku Ustaw.</p>' +
            '</div></div>' +
            '<h2 id="kl-faq">Najczęstsze pytania</h2><div class="kl-faq" id="kl-faq-list"></div>' +
          '</main>' +
        '</div>' +
      '</div>';

    var wrap = document.createElement('div');
    wrap.id = 'kl';
    wrap.innerHTML = html;
    document.body.insertBefore(wrap, document.body.firstChild);

    // FAQ: te same pytania co w wyglądzie nowoczesnym (kopia z tej samej strony)
    if (faq) document.getElementById('kl-faq-list').innerHTML = faq.innerHTML;

    // Rodzaj aktu z bocznej ramki ustawia filtr tabeli
    wrap.querySelectorAll('a[data-typ]').forEach(function (a) {
      a.addEventListener('click', function () {
        document.getElementById('kl-r').value = a.getAttribute('data-typ');
        render();
      });
    });
    var form = document.getElementById('kl-wykaz');
    form.addEventListener('submit', function (e) { e.preventDefault(); render(); });
    document.getElementById('kl-r').addEventListener('change', render);
    document.getElementById('kl-q').addEventListener('input', function () { clearTimeout(form._t); form._t = setTimeout(render, 200); });

    load();
  }

  var acts = null;
  var kind = function (t) {
    t = (t || '').toLowerCase();
    if (t.indexOf('ustawa') === 0) return ['ustawa', 'ustawa'];
    if (t.indexOf('rozporządzenie') === 0) return ['rozporzadzenie', 'rozporządzenie'];
    if (t.indexOf('obwieszczenie') === 0 || t.indexOf('ogłoszenie') === 0) return ['obwieszczenie', 'obwieszczenie'];
    return ['inne', 'inny akt'];
  };

  function load() {
    var ctrl = new AbortController();
    setTimeout(function () { ctrl.abort(); }, 8000);
    var from = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    fetch('https://api.sejm.gov.pl/eli/acts/search?publisher=DU&pubDateFrom=' + from + '&limit=500', { signal: ctrl.signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        acts = (d.items || []).filter(function (a) { return a.title && (a.promulgation || a.announcementDate); }).map(function (a) {
          var k = kind(a.type || a.title);
          return { year: a.year, pos: a.pos, title: a.title, date: String(a.promulgation || a.announcementDate).slice(0, 10), k: k[0], kl: k[1] };
        }).sort(function (a, b) { return b.date < a.date ? -1 : b.date > a.date ? 1 : b.pos - a.pos; });
        render();
      })
      .catch(function () {
        document.getElementById('kl-rows').innerHTML = '<tr><td colspan="5">Nie udało się teraz pobrać aktów z API Sejmu RP. <a href="' + APP + '/akty">Zobacz listę nowych aktów w aplikacji »</a></td></tr>';
      });
  }

  function render() {
    if (!acts) return;
    var q = document.getElementById('kl-q').value.trim().toLowerCase();
    var r = document.getElementById('kl-r').value;
    var list = acts.filter(function (a) {
      if (r && a.k !== r) return false;
      if (!q) return true;
      return a.title.toLowerCase().indexOf(q) >= 0 || ('poz. ' + a.pos) === q.replace(/^poz\.?\s*/, 'poz. ') || String(a.pos) === q;
    });
    var limit = q || r ? 50 : 15;
    var rows = list.slice(0, limit).map(function (a) {
      var pdf = 'https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU' + a.year + pad(a.pos, 7) + '/O/D' + a.year + pad(a.pos, 4) + '.pdf';
      return '<tr><td class="nw" data-l="Pozycja"><a href="' + APP + '/akt/' + a.year + '/' + a.pos + '">Dz.U. ' + a.year + ' poz. ' + a.pos + '</a></td>' +
        '<td data-l="PDF"><a href="' + pdf + '" rel="noopener">PDF</a></td><td class="nw" data-l="Ogłoszono">' + esc(a.date) + '</td><td data-l="Rodzaj">' + esc(a.kl) + '</td><td data-l="Tytuł">' + esc(a.title) + '</td></tr>';
    }).join('');
    document.getElementById('kl-rows').innerHTML = rows || '<tr><td colspan="5">Brak aktów spełniających kryteria w ostatnich 30 dniach.</td></tr>';
    document.getElementById('kl-count').innerHTML = 'Wyświetlono ' + Math.min(list.length, limit) + ' z ' + list.length +
      ' &nbsp;|&nbsp; Źródło: API Sejmu RP, ' + esc(new Date().toLocaleDateString('pl-PL')) +
      ' &nbsp;|&nbsp; <a href="' + APP + '/akty">Pełna lista aktów z ostatnich 30 dni »</a>';
  }

  function check() { if (root.classList.contains('klasyczny')) build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  document.addEventListener('zp-motyw', check);
})();
