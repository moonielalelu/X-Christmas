# Christmas Shine – XHarmony EP site

Static one-page site (no build step, no dependencies).

- `index.html` – page, incl. Legal Notice (`#impressum`) and Privacy (`#datenschutz`)
- `css/` – styles and local `@font-face` (fonts self-hosted, no Google requests)
- `js/main.js` – sparkles and countdown (release: 11 Dec 2026, 00:00 local time)
- `assets/` – cover and fonts

## Before going live
- Fill the `[…]` placeholders in `index.html` (Legal Notice + Privacy: name, address, email)
- Replace the footer/CTA links if needed (Spotify, Apple Music, YouTube)

## Deploy (Vercel)
Import the repo in Vercel, framework preset **Other**, no build command, output directory = root.
