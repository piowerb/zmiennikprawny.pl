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
  <img src="docs/screenshot-karty.png" alt="Karty z podglądem: stare i nowe brzmienie przepisu, powiadomienie i wykres zmian ustawy o PIT" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="Strona na telefonie" width="260">
</p>

---

## 📋 O projekcie

ZmiennikPrawny zbiera w jednym miejscu nowe ustawy, rozporządzenia i obwieszczenia z Dziennika Ustaw, a także projekty ustaw, które dopiero przechodzą przez Sejm, Senat i trafiają do Prezydenta. Dane pochodzą z oficjalnego API Sejmu RP. Wybrane tematy można obserwować i dostawać powiadomienia push, gdy pojawi się nowy akt. Każdy akt można też wyjaśnić prostym językiem dzięki AI. Aplikacja jest darmowa i nie wymaga zakładania konta.

To repozytorium zawiera tylko stronę informacyjną. Sama aplikacja (React + TypeScript, hostowana na Vercel) jest w repozytorium [piowerb/ZmiennikPrawny](https://github.com/piowerb/ZmiennikPrawny).

## ℹ️ Co jest na stronie

- **Wyszukiwarka** – pole na górze strony otwiera wyniki od razu w aplikacji. Fraza trafia do adresu po znaku `#` (`/#/szukaj/…`), więc nie jest wysyłana na serwer aplikacji; bez JavaScriptu działa zwykły formularz z `?q=…`. Podczas pisania pojawiają się podpowiedzi z krótkiej listy popularnych ustaw (także po skrótach, np. „KC”, „VAT”); lista jest w kodzie strony, więc samo pisanie niczego nie wysyła
- **Kalendarz zmian na żywo** – co wchodzi w życie w ciągu najbliższych 28 dni: każdy kwadrat to jeden akt. Duża data pokazuje dzień, w którym zmienia się najwięcej, a wybranie innego dnia (kliknięcie, klawiatura albo przesunięcie palca po wykresie) zmienia datę i listę pierwszych aktów
- **Co Cię dotyczy?** – sześć zestawów (np. pracownik, najemca), które otwierają w aplikacji wybór tematów do obserwowania
- **Ostatnio ogłoszone ustawy** – sześć najnowszych ustaw (na telefonie cztery): zdanie o tym, co się zmienia, skrócony tytuł i data, od której obowiązują
- **Pytania** – krótkie odpowiedzi i obrazkowa instrukcja włączenia powiadomień na iPhonie i Androidzie; także w danych strukturalnych
- **Bez ręcznej aktualizacji** – daty, liczby i listy strona pobiera przy każdym otwarciu
- **Responsywność** – pełne dopasowanie do telefonów, w tym iPhone'ów z notchem (safe areas)
- **SEO** – dane strukturalne (WebSite, Organization, WebApplication, FAQPage), Open Graph, `sitemap.xml`, `robots.txt`
- **Dokumenty** – [polityka prywatności](https://zmiennikprawny.pl/prywatnosc) i [regulamin](https://zmiennikprawny.pl/regulamin) w tym samym wyglądzie co strona główna, na komputerze ze spisem treści obok tekstu
- **Stopka** – czym jest serwis, skąd są dane i co jest wiążące, do tego kontakt, dokumenty, GitHub i LinkedIn
- **Sztywny układ** – strona przewija się tylko w pionie, bez przesuwania na boki i powiększania palcami; tekst można powiększyć w ustawieniach przeglądarki
- **Jak powstał** – case study projektu: problem, decyzje prawne i techniczne, wnioski
- **Karty z podglądem** – prawdziwy przepis przed zmianą i po niej oraz wykres zmian ustawy o PIT. Dane przychodzą z aplikacji (`/przyklad.json`); gdy jej nie ma, zostaje stały przykład zapisany w kodzie strony
- **Prywatność** – zero ciasteczek; jedyny zewnętrzny skrypt to anonimowe statystyki odwiedzin Cloudflare Web Analytics (bez ciasteczek i bez identyfikowania użytkownika). FAQ wyjaśnia też, co trafia na serwer po włączeniu powiadomień w aplikacji (tylko adres subskrypcji i tematy), a pełne zasady opisuje polityka prywatności
- **Dostępność** – kontrast tekstu i kolejność nagłówków zgodne z WCAG (Lighthouse)

## 🎨 System projektowy

Strona, aplikacja i publiczne strony aktów mają jeden wygląd. Reguły są w pliku `styl.css`, a style samej strony głównej w `index.html`.

| Element | Zasada |
|---|---|
| Kolor | biel, atrament `#14211b`, jedna szarość `#55635b`, jedna linia `#dfe5e1`, jedna zieleń `#005130`; czerwień tylko dla błędu i weta |
| Zielona powierzchnia | zawsze mówi, kiedy coś wchodzi w życie; nie służy do ozdoby |
| Pismo | na urządzeniach Apple systemowe (San Francisco), wszędzie indziej Hanken Grotesk; tekst 17 px, podpisy 15 px, tytuły 21–72 px |
| Odstępy | wielokrotności 4 px, treść najwyżej 1160 px szerokości |
| Listy | linie i typografia zamiast kart i cieni; dzień po lewej, akty po prawej |
| Zaokrąglenia | 10 px na tym, co można kliknąć, 16 px na tablicy z datą |
| Ruch | 0,18–0,28 s, tylko w odpowiedzi na działanie; wyłącza się przy ustawieniu „ogranicz ruch” |
| Dostępność | kontrast co najmniej 4,5:1, widoczny fokus, przyciski główne co najmniej 44 px, obsługa klawiaturą |

## 🛠 Technologia

| Element | Rozwiązanie |
|---|---|
| Strona | statyczne pliki HTML ze wspólnym arkuszem `styl.css`, bez budowania |
| Biblioteki | brak – czysty HTML, CSS i JavaScript |
| Czcionka | Hanken Grotesk (licencja SIL OFL) z własnego serwera, 22 KB – bez Google Fonts, więc bez przesyłania danych do Google |
| Statystyki | Cloudflare Web Analytics (bez ciasteczek) |
| Hosting | GitHub Pages z własną domeną (`CNAME`) |
| Dane | [API Sejmu RP](https://api.sejm.gov.pl/) (najnowsze akty) i `ai.zmiennikprawny.pl/upcoming` (akty, które dopiero wejdą w życie, też z API Sejmu) |

## 📁 Struktura

```
index.html            strona główna
styl.css              wspólny system projektowy strony i dokumentów
spis.js               oś w spisie treści dokumentów: pokazuje, w której części jest czytelnik
prywatnosc.html       polityka prywatności (adres /prywatnosc)
regulamin.html        regulamin (adres /regulamin)
regulamin-2026-12-21.html  poprzednia wersja regulaminu (archiwum, noindex)
regulamin-2026-12-11.html  starsza wersja regulaminu (archiwum, noindex)
regulamin-2026-12-03.html  starsza wersja regulaminu (archiwum, noindex)
jak-powstal.html      case study projektu (adres /jak-powstal)
nauka.html            przekierowanie starego adresu /nauka (noindex)
fonts/                czcionka Hanken Grotesk (tylko potrzebne znaki) i jej licencja
logo.png              logo (pełny rozmiar, m.in. do danych strukturalnych)
logo-144.webp         lekka wersja logo w nagłówku
favicon.ico           ikona karty przeglądarki
favicon-48.png        ikona karty przeglądarki (PNG)
apple-touch-icon.png  ikona na ekran główny iPhone'a
og-image.png          obrazek do podglądu linku w social media
404.html              strona błędu 404
robots.txt            ustawienia dla wyszukiwarek (wskazuje też mapę stron aktów w aplikacji)
sitemap.xml           mapa strony
CNAME                 domena zmiennikprawny.pl
docs/                 zrzuty ekranu do tego README
```

## 💻 Podgląd lokalny

Strona nie wymaga budowania ani instalowania zależności:

```bash
git clone https://github.com/piowerb/zmiennikprawny.pl.git
cd zmiennikprawny.pl
python3 -m http.server 8000
```

Potem otwórz `http://localhost:8000`. Lokalnie kalendarz zmian może być niepełny, bo usługa z listą nadchodzących aktów przyjmuje zapytania z przeglądarki tylko z domen projektu.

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
