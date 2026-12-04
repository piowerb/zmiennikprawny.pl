<p align="center">
  <img src="logo.png" alt="ZmiennikPrawny" width="96" height="96">
</p>

<h1 align="center">zmiennikprawny.pl</h1>

<p align="center">
  Strona główna <b>ZmiennikPrawnego</b> – aplikacji do śledzenia nowych aktów prawnych z Dziennika Ustaw RP.
</p>

<p align="center">
  <a href="https://zmiennikprawny.pl"><b>Strona</b></a> ·
  <a href="https://app.zmiennikprawny.pl"><b>Aplikacja</b></a> ·
  <a href="https://github.com/piowerb/ZmiennikPrawny"><b>Kod aplikacji</b></a>
</p>

<p align="center">
  <a href="https://zmiennikprawny.pl"><img alt="Status strony" src="https://img.shields.io/website?url=https%3A%2F%2Fzmiennikprawny.pl&label=zmiennikprawny.pl&up_message=online&down_message=offline&style=flat-square"></a>
  <img alt="GitHub Pages" src="https://img.shields.io/badge/hosting-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <br>
  <img alt="Dane: API Sejmu RP" src="https://img.shields.io/badge/dane-API_Sejmu_RP-005130?style=flat-square">
  <img alt="Bez ciasteczek" src="https://img.shields.io/badge/ciasteczka-brak-005130?style=flat-square">
  <img alt="Ostatni commit" src="https://img.shields.io/github/last-commit/piowerb/zmiennikprawny.pl?style=flat-square&label=ostatnia%20zmiana">
  <img alt="Licencja" src="https://img.shields.io/badge/licencja-wszelkie%20prawa%20zastrze%C5%BCone-lightgrey?style=flat-square">
</p>

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Strona zmiennikprawny.pl na komputerze" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-ai.png" alt="Sekcja Wyjaśnienia AI na stronie" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-mobile-1.png" alt="Strona na telefonie – nagłówek" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshot-mobile-2.png" alt="Strona na telefonie – wyjaśnienia AI" width="260">
</p>

---

## 📋 O projekcie

ZmiennikPrawny zbiera w jednym miejscu nowe ustawy, rozporządzenia i obwieszczenia z Dziennika Ustaw, a także projekty ustaw, które dopiero przechodzą przez Sejm, Senat i trafiają do Prezydenta. Dane pochodzą z oficjalnego API Sejmu RP. Wybrane tematy można obserwować i dostawać powiadomienia push, gdy pojawi się nowy akt. Każdy akt można też wyjaśnić prostym językiem dzięki AI, a w zakładce „Nauka” przygotować się do egzaminu wstępnego na aplikację adwokacką i radcowską na oficjalnych pytaniach z lat 2024–2026. Aplikacja jest darmowa i nie wymaga zakładania konta.

To repozytorium zawiera tylko stronę informacyjną. Sama aplikacja (React + TypeScript, hostowana na Vercel) jest w repozytorium [piowerb/ZmiennikPrawny](https://github.com/piowerb/ZmiennikPrawny).

## ℹ️ Co jest na stronie

- **Podgląd aplikacji na żywo** – ramka w nagłówku wygląda jak lista w aplikacji i pobiera najnowsze akty z API Sejmu (2, a na dużych ekranach 3, żeby cały podgląd mieścił się na pierwszym ekranie); podczas wczytywania pokazuje szare paski zamiast starych danych, a gdy API nie odpowie – przykładowe pozycje
- **Plakietka nad tytułem** – „Nowość: testy na aplikację adwokacką i radcowską” prowadzi prosto do zakładki Nauka w aplikacji (`app.zmiennikprawny.pl/#/nauka`); pełna nazwa aplikacji prawniczej, żeby nie myliła się z „Otwórz aplikację”
- **§ 1–6** – funkcje, wyjaśnienia AI, jak to działa, dla kogo, nowości (testy na aplikację adwokacką i radcowską, powiadomienia push, projekty ustaw – każda z linkiem do aplikacji) oraz FAQ, numerowane jak paragrafy w ustawie
- **§ 2. Wyjaśnienia AI** – opis nowej funkcji z przykładową kartą wygenerowaną przez AI dla prawdziwego aktu (Dz.U. 2026 poz. 1530)
- **Responsywność** – pełne dopasowanie do telefonów, w tym iPhone'ów z notchem (safe areas)
- **SEO** – dane strukturalne (WebSite, Organization, WebApplication, FAQPage), Open Graph, `sitemap.xml`, `robots.txt`
- **Testy na aplikację (`/nauka`)** – osobna strona dla Google: opis Nauki, egzaminy i dziedziny w bazie, 7 przykładowych pytań z odpowiedziami do odkrycia, FAQ (dane strukturalne FAQPage i BreadcrumbList); generowana skryptem z tej samej bazy pytań co aplikacja
- **Dokumenty** – [polityka prywatności](https://zmiennikprawny.pl/prywatnosc) i [regulamin](https://zmiennikprawny.pl/regulamin) w tym samym wyglądzie co strona główna, z przełącznikiem pokazującym, na której stronie jesteś
- **Stopka** – kontakt i linki w jednej linii (także na telefonie, gdzie LinkedIn i GitHub są samymi ikonkami): aplikacja, FAQ, testy na aplikację, polityka prywatności, regulamin, LinkedIn i GitHub
- **Prywatność** – zero ciasteczek; jedyny zewnętrzny skrypt to anonimowe statystyki odwiedzin Cloudflare Web Analytics (bez ciasteczek i bez identyfikowania użytkownika). FAQ wyjaśnia też, co trafia na serwer po włączeniu powiadomień w aplikacji (tylko adres subskrypcji i tematy), a pełne zasady opisuje polityka prywatności
- **Dostępność** – kontrast tekstu i kolejność nagłówków zgodne z WCAG (Lighthouse)

## 🛠 Technologia

| Element | Rozwiązanie |
|---|---|
| Strona | statyczne pliki HTML (`index.html`, `prywatnosc.html`, `regulamin.html`) z wbudowanym CSS i JS |
| Biblioteki | brak – czysty HTML, CSS i JavaScript |
| Czcionki | systemowe (bez Google Fonts, więc bez przesyłania danych do Google) |
| Statystyki | Cloudflare Web Analytics (bez ciasteczek) |
| Hosting | GitHub Pages z własną domeną (`CNAME`) |
| Dane | [API Sejmu RP](https://api.sejm.gov.pl/) – akty (ELI) i projekty ustaw |

## 📁 Struktura

```
index.html            strona główna
prywatnosc.html       polityka prywatności (adres /prywatnosc)
regulamin.html        regulamin (adres /regulamin)
regulamin-2026-12-03.html  poprzednia wersja regulaminu (archiwum, noindex)
nauka.html            testy na aplikację adwokacką i radcowską (adres /nauka) – opis, przykładowe pytania, FAQ
logo.png              logo (pełny rozmiar, m.in. do danych strukturalnych)
logo-128.webp         lekka wersja logo w nagłówku i stopce (4 KB zamiast 23 KB)
favicon.ico           ikona karty przeglądarki
favicon-48.png        ikona karty przeglądarki (PNG)
apple-touch-icon.png  ikona na ekran główny iPhone'a
og-image.png          obrazek do podglądu linku w social media
404.html              strona błędu 404
robots.txt            ustawienia dla wyszukiwarek
sitemap.xml           mapa strony
CNAME                 domena zmiennikprawny.pl
docs/                 zrzuty ekranu do tego README
```

## ⚖️ Zastrzeżenie

ZmiennikPrawny nie jest serwisem Sejmu RP ani Rządowego Centrum Legislacji. Informacje mają charakter pomocniczy i nie stanowią porady prawnej. Wiążące są wyłącznie teksty aktów opublikowane w Dzienniku Ustaw.

## 📄 Licencja

Wszelkie prawa zastrzeżone. Kod i projekt strony można przeglądać wyłącznie w celach poglądowych. Kopiowanie, modyfikowanie i wykorzystywanie ich we własnych projektach wymaga uprzedniej zgody autora.

---

<p align="center">
  Autor: Piotr Werbowy (<a href="https://github.com/piowerb">@piowerb</a>) · <a href="https://zmiennikprawny.pl/#kontakt">Kontakt</a>
  <br>
  <b>ZmiennikPrawny – bądź na bieżąco z prawem</b> ⚖️
</p>
