// Predlošci statičkih stranica (usluge, područje rada). Koristi isti html helper i komponente kao SPA.
import { html } from '../js/lib/mini.js';
import { site } from '../js/data.js';
import { footer } from '../js/components/footer.js';
import { phone } from '../js/components/phone.js';

export const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' i ' + a.at(-1));
const sep = (nodes) => nodes.flatMap((n, i) => (i ? [', ', n] : [n]));
export const nom = (n) => site.areas.slice(0, n).map((a) => a.name);
export const loc = (n) => site.areas.slice(0, n).map((a) => a.loc);

export const serviceTitle = (s) => `${s.name} ${nom(3).join(', ')} | Istra Instal`;
export const serviceDesc = (s) => `${s.name} u ${list(loc(4))} te u široj okolici. Istra Instal, Vižinada. Nazovite ${site.phones[0].label}.`;
export const areaTitle = () => `Područje rada: ${nom(5).join(', ')} i okolica | Istra Instal`;
export const areaDesc = () => `Istra Instal iz Vižinade radi u ${list(loc(5))} i okolici: visinski radovi, klima uređaji, elektroinstalacije, vodoinstalacije i podno grijanje.`;

const header = (base) => html`
  <header>
    <a class="legal-brand" href="${base}">istra instal</a>
    <nav aria-label="Navigacija"><a href="${base}podrucje-rada/">Područje rada</a><a href="${base}">Početna stranica</a></nav>
  </header>`;
const contact = () => html`
  <h2>Kontakt</h2>
  <p>Nazovite za informacije i dogovor:</p>
  <div class="cta">${site.phones.map(phone)}</div>`;

export const servicePage = (s, base = '../../') => html`
  <div class="legal">
    ${header(base)}
    <main>
      <h1>${s.name} u ${list(loc(3))}</h1>
      <p class="lead">${s.lead}</p>
      <h2>Što radimo</h2>
      <ul class="tiles">${s.items.map((i) => html`<li>${i}</li>`)}</ul>
      <h2>Gdje radimo</h2>
      <p>Nalazimo se u Vižinadi, a radimo u ${list(site.areas.map((a) => a.loc))} i okolici Istre.</p>
      <ul class="chips">${site.areas.map((a) => html`<li>${a.name}</li>`)}</ul>
      <h2>Ostale usluge</h2>
      <ul class="pills">${site.services.filter((o) => o.slug !== s.slug).map((o) => html`<li><a href="../${o.slug}/">${o.name}</a></li>`)}</ul>
      ${contact()}
    </main>
  </div>
  ${footer(base)}`;

export const areaPage = (base = '../') => html`
  <div class="legal">
    ${header(base)}
    <main>
      <h1>Područje rada: ${list(nom(3))} i okolica</h1>
      <p class="lead">Istra Instal iz Vižinade radi na području središnje i zapadne Istre. Ispod je pregled usluga po mjestima.</p>
      <div class="area-grid">${site.areas.map((a) => html`
        <section><h2>${a.name}</h2>
        <p>U ${a.loc}: ${sep(site.services.map((s) => html`<a href="${base}usluge/${s.slug}/">${s.name}</a>`))}.</p></section>`)}</div>
      ${contact()}
    </main>
  </div>
  ${footer(base)}`;

// ---------- pravne stranice ----------
const c = site.company;
export const legalTitle = () => 'Podaci o tvrtki | Istra Instal';
export const legalDesc = () => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`;
export const complaintsTitle = () => 'Prigovori potrošača | Istra Instal';
export const complaintsDesc = () => `Kako podnijeti pisani prigovor tvrtki ${c.shortName}: e-poštom ili poštom. Odgovaramo u pisanom obliku u roku od 15 dana.`;

export const legalPage = (base = '../') => html`
  <div class="legal">
    ${header(base)}
    <main>
      <h1>Podaci o tvrtki</h1>
      <dl>
        <dt>Tvrtka</dt><dd>${c.legalName}</dd>
        <dt>Skraćena tvrtka</dt><dd>${c.shortName}</dd>
        <dt>Sjedište</dt><dd>${c.street}, ${c.postalCode} ${c.city}, ${c.country}</dd>
        <dt>OIB</dt><dd>${c.oib}</dd>
        <dt>MBS</dt><dd>${c.mbs}</dd>
        <dt>Nadležni sud</dt><dd>${c.court}</dd>
        <dt>Direktor</dt><dd>${c.director}</dd>
        <dt>Temeljni kapital</dt><dd>${c.capital}</dd>
        <dt>IBAN</dt><dd>${c.iban}</dd>
        <dt>Banka</dt><dd>${c.bank}</dd>
        <dt>E-pošta</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd>
        <dt>Telefon</dt><dd>${sep(site.phones.map((p) => html`<a href="${p.href}">${p.label}</a>`))}</dd>
      </dl>
      <p>Pisani prigovor možete podnijeti prema uputama na stranici <a href="${base}prigovori/">Prigovori</a>. Obavijest o obradi osobnih podataka: <a href="${base}#/privatnost">Privatnost i kolačići</a>.</p>
    </main>
  </div>
  ${footer(base)}`;

export const complaintsPage = (base = '../') => html`
  <div class="legal">
    ${header(base)}
    <main>
      <h1>Prigovori potrošača</h1>
      <p class="lead">Ako ste nezadovoljni našom uslugom, možete nam podnijeti pisani prigovor.</p>
      <h2>Kako podnijeti prigovor</h2>
      <ul>
        <li>E-poštom: <a href="mailto:${c.email}">${c.email}</a></li>
        <li>Poštom: ${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}</li>
        <li>Osobno u našim poslovnim prostorijama, uz prethodnu najavu na telefon ${site.phones[0].label}</li>
      </ul>
      <h2>Što prigovor treba sadržavati</h2>
      <ul>
        <li>Vaše ime i prezime te kontakt (adresa ili e-pošta) za odgovor</li>
        <li>Opis usluge i problema, uz datum i broj računa ili ponude ako ih imate</li>
        <li>Što tražite (npr. ispravak, popravak, povrat novca)</li>
      </ul>
      <h2>Naš postupak</h2>
      <p>Na vaš prigovor odgovorit ćemo u pisanom obliku u roku od 15 dana od dana zaprimanja, uz jasnu izjavu prihvaćamo li njegovu osnovanost. Evidenciju prigovora vodimo i čuvamo u skladu sa Zakonom o zaštiti potrošača.</p>
      <h2>Ako spor ne riješimo</h2>
      <p>Potrošač može pokrenuti postupak pred ovlaštenim tijelom za alternativno rješavanje potrošačkih sporova. Popis tijela objavljuje Europska komisija: <a href="https://consumer-redress.ec.europa.eu/dispute-resolution-bodies" target="_blank" rel="noopener noreferrer">consumer-redress.ec.europa.eu</a>. Više o potrošačkim pravima i rješavanju sporova: <a href="https://gov.hr/hr/rjesavanje-sporova/556" target="_blank" rel="noopener noreferrer">gov.hr</a>.</p>
      <h2>Osobni podaci</h2>
      <p>Podatke iz prigovora obrađujemo isključivo radi rješavanja prigovora i ispunjenja zakonskih obveza. Više u <a href="${base}#/privatnost">obavijesti o privatnosti</a>.</p>
      <p>Podaci o tvrtki: <a href="${base}pravne-informacije/">${c.shortName}</a>.</p>
    </main>
  </div>
  ${footer(base)}`;
