// Generira SEO/GEO sloj i statične stranice iz js/data.js (jedini izvor istine). Pokretanje: node tools/build-seo.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { site } = await imp('js/data.js');
const homeView = (await imp('js/views/home.js')).default;
const privacyView = (await imp('js/views/privacy.js')).default;
const home = homeView;
const T = await imp('tools/templates.mjs');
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
import { L as L0x } from '../js/i18n/index.js';
const L0 = L0x.hr;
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
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Usluge', itemListElement: site.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${url}${L0x.hr.paths.svc}${s.slug}/`, areaServed: site.areaServed } })) },
      sameAs: [site.instagram, site.facebook],
    },
  ],
};
const og = (t, d, u, Tl = L0) => `
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${Tl.locale}">
  <meta property="og:site_name" content="Istra Instal">
  <meta property="og:title" content="${esc(t)}">
  <meta property="og:description" content="${esc(d)}">
  <meta property="og:url" content="${u}">
  <meta property="og:image" content="${img}">
  <meta property="og:image:width" content="1677">
  <meta property="og:image:height" content="938">
  <meta property="og:image:alt" content="${esc(Tl.sceneAlt)}">
  <meta name="twitter:card" content="summary_large_image">`;
const ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
const seo = `
  <link rel="canonical" href="${url}">
${['hr','en','de','it','sl'].map((l) => `  <link rel="alternate" hreflang="${l}" href="${url}${L0x[l].paths.home}">`).join('\n')}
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

// ---------- statične stranice (sve jezike) ----------
import { langs, L, makeCtx, pagePath } from '../js/i18n/index.js';
const abs = (lang, key, svc) => url + pagePath(lang, key, svc);
const exists = (lang, key) => !(lang === 'hr' && (key === 'privacy' || key === 'home'));
const altLinks = (key, svc) => {
  const ls = langs.filter((l) => (key === 'home' ? true : exists(l, key)));
  const x = ls.includes('hr') ? 'hr' : 'en';
  return ls.map((l) => `  <link rel="alternate" hreflang="${l}" href="${abs(l, key, svc)}">`).join('\n') + `\n  <link rel="alternate" hreflang="x-default" href="${abs(x, key, svc)}">`;
};
const doc = ({ ctx, t, d, ldGraph, body, home }) => {
  const path = ctx.from, u = url + path;
  return `<!DOCTYPE html>
<html lang="${ctx.T.htmlLang}" data-base="${ctx.base}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#d9e8f7">
  <title>${esc(t)}</title>
  <meta name="description" content="${esc(d)}">
  ${favicon}
  <link rel="canonical" href="${u}">
${altLinks(ctx.key, ctx.svc)}
  <meta name="robots" content="${ROBOTS}">${og(t, d, u, ctx.T)}
  <meta name="geo.region" content="${g.regionCode}">
  <meta name="geo.placename" content="${g.locality}">
  ${home ? `<link rel="preload" as="image" href="${ctx.base}assets/istra-instal.webp" type="image/webp">\n  ` : ''}<link rel="stylesheet" href="${ctx.base}css/style.css">
  <link rel="stylesheet" href="${ctx.base}css/privacy.css">
  <script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': ldGraph })}</script>
  <script type="module" src="${ctx.base}js/static.js"></script>
</head>
<body${home ? '' : ' data-page="svc"'}>
${home ? `<div id="app">${String(body)}</div>` : String(body)}
  <div id="consent"></div>
</body>
</html>
`;
};
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const provider = { '@type': 'LocalBusiness', name: 'Istra Instal', url, telephone: phones };
const pages = [];
const groups = [{ key: 'home' }, ...T.servicesOf(makeCtx('hr', 'home')).map((x) => ({ key: 'svc', svc: x.slug })), { key: 'area' }, { key: 'legal' }, { key: 'complaints' }, { key: 'privacy' }];
const pageName = (Tl, key) => ({ area: Tl.nav.area, legal: Tl.legal.h1, complaints: Tl.complaints.h1, privacy: Tl.privacyH1 }[key]);
for (const lang of langs) {
  for (const { key, svc } of groups) {
    if (lang === 'hr' && (key === 'home' || key === 'privacy')) continue;
    const ctx = makeCtx(lang, key, svc), Tl = ctx.T, m = T.meta(ctx), u = url + ctx.from;
    const homeUrl = url + Tl.paths.home;
    let ldGraph, body;
    if (key === 'home') {
      ldGraph = [{ '@type': 'WebPage', name: m.t, url: u, inLanguage: lang, about: { '@id': url + '#business' } }];
      body = homeView(ctx);
    } else if (key === 'svc') {
      const sv = Tl.services[svc];
      ldGraph = [{ '@type': 'Service', name: sv.name, serviceType: sv.name, description: sv.lead, url: u, inLanguage: lang, provider, areaServed }, crumbs([[Tl.crumbHome, homeUrl], [sv.name, u]])];
      body = T.servicePage(ctx);
    } else {
      const name = pageName(Tl, key);
      ldGraph = [{ '@type': 'WebPage', name, url: u, inLanguage: lang, about: { '@id': url + '#business' } }, crumbs([[Tl.crumbHome, homeUrl], [name, u]])];
      body = { area: T.areaPage, legal: T.legalPage, complaints: T.complaintsPage, privacy: privacyView }[key](ctx);
    }
    write(ctx.from + 'index.html', doc({ ctx, t: m.t, d: m.d, ldGraph, body, home: key === 'home' }));
    pages.push(ctx.from);
  }
}
// ---------- robots, sitemap, llms ----------
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /_to_delete/\n\n# AI tražilice i asistenti (GEO) — izričito dopušteni. Za zabranu treniranja ukloniti GPTBot, ClaudeBot, Google-Extended, Applebot-Extended.\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${url}sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...pages].map((p) => `  <url><loc>${url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('llms.txt', `# Istra Instal

> Istra Instal (ISTRA INSTAL d.o.o.) je tvrtka iz Vižinade (Istarska županija, Hrvatska) za visinske radove, klima uređaje, elektroinstalacije, vodoinstalacije i podno grijanje. Radi u ${L0x.hr.list(site.areas.map((a) => a.loc))} i okolici.

## Usluge
${site.services.map((s) => `- [${s.name}](${url}usluge/${s.slug}/): ${s.lead}`).join('\n')}

## Područje rada
- [Pregled usluga po mjestima](${url}podrucje-rada/): ${site.areas.map((a) => a.name).join(', ')}

## Kontakt
${site.phones.map((p) => `- Telefon: ${p.label} (${p.href.replace('tel:', '')})`).join('\n')}
- WhatsApp: ${site.whatsapp}
- E-pošta: ${site.company.email}
- Instagram: ${site.instagram}
- Facebook: ${site.facebook}

## Tvrtka
- ${site.company.legalName}, ${site.company.street}, ${site.company.postalCode} ${site.company.city}, OIB ${site.company.oib}
- [Podaci o tvrtki](${url}pravne-informacije/)
- [Prigovori potrošača](${url}prigovori/)

## Languages
${['en','de','it','sl'].map((l) => `- [${L0x[l].label}](${url}${L0x[l].paths.home})`).join('\n')}

## English
Istra Instal (ISTRA INSTAL d.o.o.) is a Croatian company based in Vižinada, Istria, offering work at height (aerial lift), air conditioning, electrical installations, plumbing and underfloor heating in ${site.areas.map((a) => a.name).join(', ')} and surrounding areas. Phone: ${phones.join(', ')}.
`);
console.log('OK:', url, '| stranica:', pages.length + 1);
