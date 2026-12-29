<p align="center">
  <img src="logo.png" alt="ZmiennikPrawny" width="96" height="96">
</p>

<h1 align="center">zmiennikprawny.pl</h1>

<p align="center">
  The home page of <b>ZmiennikPrawny</b>, an app that tracks new legal acts from Poland's Journal of Laws (Dziennik Ustaw).
</p>

<p align="center">
  <a href="https://zmiennikprawny.pl"><b>Website</b></a> ·
  <a href="https://app.zmiennikprawny.pl"><b>App</b></a> ·
  <a href="https://github.com/piowerb/ZmiennikPrawny/blob/main/README.en.md"><b>App source code</b></a> ·
  <a href="README.md">🇵🇱 Wersja polska</a>
</p>

<p align="center">
  <img alt="GitHub Pages" src="docs/odznaki/pages.svg">
  <img alt="HTML5" src="docs/odznaki/html.svg">
  <img alt="CSS" src="docs/odznaki/css.svg">
  <img alt="JavaScript" src="docs/odznaki/javascript.svg">
  <br>
  <img alt="Data: Polish Sejm API" src="docs/odznaki/data.svg">
  <img alt="No cookies" src="docs/odznaki/cookies.svg">
  <img alt="Licence: all rights reserved" src="docs/odznaki/licence.svg">
</p>

<p align="center">
  <img src="docs/screenshot-desktop.webp" alt="zmiennikprawny.pl on a computer: search and a chart of acts that take effect in the next 28 days" width="100%">
  <img src="docs/screenshot-karty.webp" alt="Previews: old and new wording of a provision, a notification and a chart of amendments to the personal income tax act" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-mobile.webp" alt="The website on a phone" width="260">
</p>

---

This repository holds only the home page, the legal documents and the case study. The app itself (React and TypeScript, hosted on GitHub Pages) is in [piowerb/ZmiennikPrawny](https://github.com/piowerb/ZmiennikPrawny). The website is in Polish.

## What is on the page

- **Search** – opens results in the app. The phrase goes after `#` in the address, so it is not sent to the app's server. Suggestions come from a short list stored in the page
- **Live calendar** – what takes effect in the next 28 days, one square per act. The large date is the day with the most changes; picking another day updates the list
- **"Co Cię dotyczy?"** (What affects you?) – six sets, such as employee or tenant, that open a choice of topics to watch in the app
- **Latest statutes** – six on a computer, four on a phone: one sentence on what changes, a short title and the entry-into-force date
- **Previews** – a real provision before and after a change, and the history of amendments to the personal income tax act
- **Questions** – short answers and an illustrated guide to notifications on iPhone and Android
- **Documents** – [privacy policy](https://zmiennikprawny.pl/prywatnosc), [terms of service](https://zmiennikprawny.pl/regulamin) with archived versions, and the [case study](https://zmiennikprawny.pl/jak-powstal) (all in Polish)

Dates, numbers and lists load on every visit, so nothing needs updating by hand.

## Technology

| Part | Solution |
|---|---|
| Pages | static HTML with one shared stylesheet (`styl.css`), no build step |
| Libraries | none |
| Typeface | system font on Apple devices, self-hosted Hanken Grotesk (SIL OFL) elsewhere; no Google Fonts |
| Analytics | Cloudflare Web Analytics, without cookies |
| Hosting | GitHub Pages with a custom domain |
| Data | [Sejm API](https://api.sejm.gov.pl/), a Cloudflare Worker with the list of upcoming acts, and the app's own endpoints |

## Run locally

```bash
git clone https://github.com/piowerb/zmiennikprawny.pl.git
cd zmiennikprawny.pl
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The calendar may be incomplete locally, because the list of upcoming acts is served only to the project's domains.

## Disclaimer

ZmiennikPrawny is not run by the Sejm or the Government Legislation Centre. The information is not legal advice. Only the text published in the Journal of Laws is legally binding.

## Licence

All rights reserved. The code is public for reference only; reuse requires the author's permission. The Hanken Grotesk typeface is licensed under the SIL Open Font License.

---

<p align="center">Piotr Werbowy (<a href="https://github.com/piowerb">@piowerb</a>)</p>
