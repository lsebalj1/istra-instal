# Istra Instal

Statična web stranica obrta Istra Instal (Vižinada): visinski radovi, klima uređaji, elektroinstalacije, vodoinstalacije i podno grijanje. Bez backenda, baze i ovisnosti.

## Pokretanje lokalno

ES moduli ne rade preko `file://`, treba lokalni server:

```
npx serve .
# ili
python -m http.server 8080
```

## Struktura

| Putanja | Namjena |
|---|---|
| `index.html` | Ljuska aplikacije + prerenderana početna (generira se) |
| `js/lib/mini.js` | Mini framework: sigurni `html` predlošci + hash router |
| `js/data.js` | **Jedini izvor sadržaja** (usluge, mjesta, kontakti, domena) |
| `js/views/`, `js/components/` | Pogledi (početna, privatnost, 404) i komponente |
| `js/lib/consent.js`, `js/consent-ui.js` | Cookie pristanak (localStorage, bez kolačića) |
| `usluge/*`, `podrucje-rada/` | Statične SEO stranice (generiraju se) |
| `tools/` | Generator SEO/GEO sloja (ne objavljivati) |
| `_headers`, `nginx.conf.example` | Sigurnosna zaglavlja, rate limit |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO/GEO (generiraju se) |

## Izmjena sadržaja

1. Urediti `js/data.js`.
2. Pokrenuti `node tools/build-seo.mjs` (Node 18+), što osvježava početnu, stranice usluga, sitemap, robots i `llms.txt`.
3. Commitati i generirane datoteke.

## Prije objave (TODO)

- [ ] `site.url` u `js/data.js`: zamijeniti `https://TODO-DOMENA.hr` pa ponovno pokrenuti build
- [ ] `.well-known/security.txt`: pravi kontakt e-mail
- [ ] `privatnost` (`js/views/privacy.js`): naziv, OIB i adresa voditelja obrade, e-mail za privatnost, hosting/CDN, rok čuvanja zapisa; ukloniti oznaku "radna verzija"
- [ ] Potvrditi tekstove usluga i popis mjesta u `js/data.js`
- [ ] Uključiti rate limiting / DDoS zaštitu na hostingu (npr. Cloudflare)
- [ ] Ne objavljivati `tools/` i `nginx.conf.example`

## Hosting

Zaglavlja iz `_headers` rade na Cloudflare Pages i Netlify. Za vlastiti nginx vidi `nginx.conf.example`.

## Jezici
- hr (zadani, korijen `/`), en `/en/`, de `/de/`, it `/it/`, sl `/sl/` — statične stranice, prevedeni slugovi, hreflang, prekidač jezika u podnožju.
- Tekstovi: `js/i18n/{hr,en,de,it,sl}.js`. Nakon izmjene: `node tools/build-seo.mjs`.
