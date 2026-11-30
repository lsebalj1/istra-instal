// Generira SEO/GEO sloj i statične stranice iz js/data.js (jedini izvor istine). Pokretanje: node tools/build-seo.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { site } = await import(join(root, 'js/data.js'));
const home = (await import(join(root, 'js/views/home.js'))).default;
const T = await import(join(root, 'tools/templates.mjs'));
const read = (p) => readFileSync(join(root, p), 'utf8');
const write = (p, s) => { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

let page = read('index.html');
const title = page.match(/<title>(.*?)<\/title>/)[1];
const desc = page.match(/<meta name="description" content="(.*?)">/)[1];
const favicon = page.match(/<link rel="icon" [^>]*>/)[0];
const url = site.url.replace(/\/$/, '') + '/';
const img = url + 'assets/istra-instal.webp';
const g = site.geo;
const phones = site.phones.map((p) => p.href.replace('tel:', ''));
const areaServed = [{ '@type': 'AdministrativeArea', name: site.areaServed }, ...site.areas.map((a) => ({ '@type': 'City', name: a.name }))];
if (url.includes('TODO')) console.warn('UPOZORENJE: site.url u js/data.js je još placeholder.');

// ---------- početna ----------
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': url + '#website', url, name: 'Istra Instal', inLanguage: 'hr', publisher: { '@id': url + '#business' } },
    {
      '@type': ['HomeAndConstructionBusiness', 'HVACBusiness', 'Electrician', 'Plumber'],
      '@id': url + '#business', name: 'Istra Instal', legalName: site.company.legalName, taxID: site.company.oib, email: site.company.email, url, description: desc, image: img, telephone: phones,
      address: { '@type': 'PostalAddress', streetAddress: site.company.street, postalCode: site.company.postalCode, addressLocality: g.locality, addressRegion: g.region, addressCountry: g.country },
      geo: { '@type': 'GeoCoordinates', latitude: g.lat, longitude: g.lon },
      areaServed,
      knowsAbout: site.services.map((s) => s.name),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Usluge', itemListElement: site.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${url}usluge/${s.slug}/`, areaServed: site.areaServed } })) },
      sameAs: [site.instagram, site.facebook],
    },
  ],
};
const og = (t, d, u) => `
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:site_name" content="Istra Instal">
  <meta property="og:title" content="${esc(t)}">
  <meta property="og:description" content="${esc(d)}">
  <meta property="og:url" content="${u}">
  <meta property="og:image" content="${img}">
  <meta property="og:image:width" content="1677">
  <meta property="og:image:height" content="938">
  <meta property="og:image:alt" content="Radnik u košari autodizalice Istra Instal pri radu na kući.">
  <meta name="twitter:card" content="summary_large_image">`;
const ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
const seo = `
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="hr" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta name="robots" content="${ROBOTS}">${og(title, desc, url)}
  <meta name="geo.region" content="${g.regionCode}">
  <meta name="geo.placename" content="${g.locality}">
  <meta name="geo.position" content="${g.lat};${g.lon}">
  <meta name="ICBM" content="${g.lat}, ${g.lon}">
  <script type="application/ld+json">${json(ld)}</script>
  `;
const swap = (name, body) => {
  const re = new RegExp(`<!--${name}:start-->[\\s\\S]*?<!--${name}:end-->`);
  if (!re.test(page)) throw new Error('Nedostaje marker ' + name);
  page = page.replace(re, () => `<!--${name}:start-->${body}<!--${name}:end-->`);
};
swap('seo', seo);
swap('prerender', '\n' + String(home()) + '\n    ');
write('index.html', page);

// ---------- statične stranice ----------
const doc = ({ base, t, d, path, ldGraph, body }) => `<!DOCTYPE html>
<html lang="hr" data-base="${base}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#d9e8f7">
  <title>${esc(t)}</title>
  <meta name="description" content="${esc(d)}">
  ${favicon}
  <link rel="canonical" href="${url}${path}">
  <link rel="alternate" hreflang="hr" href="${url}${path}">
  <meta name="robots" content="${ROBOTS}">${og(t, d, url + path)}
  <meta name="geo.region" content="${g.regionCode}">
  <meta name="geo.placename" content="${g.locality}">
  <link rel="stylesheet" href="${base}css/style.css">
  <link rel="stylesheet" href="${base}css/privacy.css">
  <script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': ldGraph })}</script>
  <script type="module" src="${base}js/static.js"></script>
</head>
<body data-page="svc">
${String(body)}
  <div id="consent"></div>
</body>
</html>
`;
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const provider = { '@type': 'LocalBusiness', name: 'Istra Instal', url, telephone: phones };
const pages = [];
for (const s of site.services) {
  const path = `usluge/${s.slug}/`;
  write(path + 'index.html', doc({
    base: '../../', t: T.serviceTitle(s), d: T.serviceDesc(s), path,
    ldGraph: [
      { '@type': 'Service', name: s.name, serviceType: s.name, description: s.lead, url: url + path, inLanguage: 'hr', provider, areaServed },
      crumbs([['Početna', url], [s.name, url + path]]),
    ],
    body: T.servicePage(s, '../../'),
  }));
  pages.push(path);
}
write('podrucje-rada/index.html', doc({
  base: '../', t: T.areaTitle(), d: T.areaDesc(), path: 'podrucje-rada/',
  ldGraph: [
    { '@type': 'WebPage', name: 'Područje rada', url: url + 'podrucje-rada/', inLanguage: 'hr', about: { '@id': url + '#business' } },
    crumbs([['Početna', url], ['Područje rada', url + 'podrucje-rada/']]),
  ],
  body: T.areaPage('../'),
}));
pages.push('podrucje-rada/');

const legalPages = [
  ['pravne-informacije/', T.legalTitle(), T.legalDesc(), 'Podaci o tvrtki', T.legalPage('../')],
  ['prigovori/', T.complaintsTitle(), T.complaintsDesc(), 'Prigovori potrošača', T.complaintsPage('../')],
];
for (const [path, t, d, name, body] of legalPages) {
  write(path + 'index.html', doc({
    base: '../', t, d, path,
    ldGraph: [{ '@type': 'WebPage', name, url: url + path, inLanguage: 'hr', about: { '@id': url + '#business' } }, crumbs([['Početna', url], [name, url + path]])],
    body,
  }));
  pages.push(path);
}

// ---------- robots, sitemap, llms ----------
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /_to_delete/\n\n# AI tražilice i asistenti (GEO) — izričito dopušteni. Za zabranu treniranja ukloniti GPTBot, ClaudeBot, Google-Extended, Applebot-Extended.\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${url}sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...pages].map((p) => `  <url><loc>${url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('llms.txt', `# Istra Instal

> Istra Instal je obrt iz Vižinade (Istarska županija, Hrvatska) za visinske radove, klima uređaje, elektroinstalacije, vodoinstalacije i podno grijanje. Radi u ${T.list(site.areas.map((a) => a.loc))} i okolici.

## Usluge
${site.services.map((s) => `- [${s.name}](${url}usluge/${s.slug}/): ${s.lead}`).join('\n')}

## Područje rada
- [Pregled usluga po mjestima](${url}podrucje-rada/): ${site.areas.map((a) => a.name).join(', ')}

## Kontakt
${site.phones.map((p) => `- Telefon: ${p.label} (${p.href.replace('tel:', '')})`).join('\n')}
- E-pošta: ${site.company.email}
- Instagram: ${site.instagram}
- Facebook: ${site.facebook}

## Tvrtka
- ${site.company.legalName}, ${site.company.street}, ${site.company.postalCode} ${site.company.city}, OIB ${site.company.oib}
- [Podaci o tvrtki](${url}pravne-informacije/)
- [Prigovori potrošača](${url}prigovori/)

## English
Istra Instal is a Croatian trade business based in Vižinada, Istria, offering work at height (aerial lift), air conditioning, electrical installations, plumbing and underfloor heating in ${site.areas.map((a) => a.name).join(', ')} and surrounding areas. Phone: ${phones.join(', ')}.
`);
console.log('OK:', url, '| stranica:', pages.length + 1);
