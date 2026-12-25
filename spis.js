// Spis treści pokazuje, w której części dokumentu jest czytelnik. Bez skryptu zostaje zwykłą listą linków.
(() => {
  const spis = document.querySelector('.toc');
  const linki = [...(spis?.querySelectorAll('a') || [])];
  const czesci = linki.map(a => document.getElementById(a.hash.slice(1)));
  if (!linki.length || czesci.includes(null)) return;
  spis.classList.add('os');

  let skok = null, teraz = -1; // skok: część wybrana kliknięciem, ważna do pierwszego przewinięcia
  const ustaw = () => {
    if (skok && Math.abs(scrollY - skok.y) > 4) skok = null;
    // Linia czytania: górna ćwiartka ekranu, a przy końcu strony schodzi na dół, żeby objąć też krótkie ostatnie części
    const zostalo = document.documentElement.scrollHeight - innerHeight - scrollY;
    const linia = innerHeight * Math.max(.25, 1 - zostalo / (innerHeight * .75));
    const i = skok ? skok.i : Math.max(0, czesci.findLastIndex(c => c.getBoundingClientRect().top <= linia));
    if (i === teraz) return;
    teraz = i;
    linki.forEach((a, k) => {
      a.parentElement.className = k < i ? 'byl' : k === i ? 'jest' : '';
      if (k === i) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  };
  const naCzesc = () => requestAnimationFrame(() => {
    const i = linki.findIndex(a => a.hash === location.hash);
    skok = i < 0 ? null : { i, y: scrollY };
    ustaw();
  });
  spis.addEventListener('click', naCzesc);
  addEventListener('hashchange', naCzesc);
  addEventListener('load', naCzesc);
  addEventListener('scroll', ustaw, { passive: true });
  addEventListener('resize', ustaw);
  ustaw();
})();
