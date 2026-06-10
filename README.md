# Aprema – laiptinių dažymas ir remontas

Vieno puslapio svetainė UAB „Aprema" (Šiauliai). Statinis HTML / CSS / JS, jokių priklausomybių, paruošta deploy.

## Struktūra

```
index.html      – visas puslapio turinys (LT)
css/style.css   – stiliai (mobile-first)
js/main.js      – mobili navigacija, scroll animacijos
fonts/          – Manrope (latin + latin-ext, saugoma lokaliai)
img/            – favicon ir nuotraukos
robots.txt      – paieškos sistemoms
sitemap.xml     – svetainės žemėlapis
```

## Prieš paleidžiant gyvai

1. **Portfolio nuotraukos.** Galerijoje ir hero sekcijoje dabar naudojami `picsum.photos` pakaitalai. Vietos pažymėtos `<!-- TODO -->` komentarais `index.html` faile – pakeiskite tikromis darbų nuotraukomis (įkelkite į `img/` ir atnaujinkite `src`).
2. **Domenas.** `index.html`, `sitemap.xml` ir `robots.txt` failuose pakeiskite `https://aprema.lt/` į tikrą domeną.
3. **OG paveikslėlis.** Įkelkite `img/og-cover.jpg` (1200x630) dalinimuisi soc. tinkluose.
4. **Kontaktų forma.** Forma siunčia laiškus per [formsubmit.co](https://formsubmit.co) į `uabaprema@gmail.com`. Po pirmo pateikimo FormSubmit atsiųs patvirtinimo laišką – jį reikia patvirtinti vieną kartą.

## Paleidimas lokaliai

Atidarykite `index.html` naršyklėje arba:

```bash
npx serve .
```

## Deploy

Tinka bet kokiam statiniam hostingui: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
