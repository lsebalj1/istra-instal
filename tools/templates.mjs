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
      <p>${s.lead}</p>
      <h2>Što radimo</h2>
      <ul>${s.items.map((i) => html`<li>${i}</li>`)}</ul>
      <h2>Gdje radimo</h2>
      <p>Nalazimo se u Vižinadi, a radimo u ${list(site.areas.map((a) => a.loc))} i okolici Istre.</p>
      <ul class="chips">${site.areas.map((a) => html`<li>${a.name}</li>`)}</ul>
      <h2>Ostale usluge</h2>
      <ul>${site.services.filter((o) => o.slug !== s.slug).map((o) => html`<li><a href="../${o.slug}/">${o.name}</a></li>`)}</ul>
      ${contact()}
    </main>
  </div>
  ${footer(base)}`;

export const areaPage = (base = '../') => html`
  <div class="legal">
    ${header(base)}
    <main>
      <h1>Područje rada: ${list(nom(3))} i okolica</h1>
      <p>Istra Instal iz Vižinade radi na području središnje i zapadne Istre. Ispod je pregled usluga po mjestima.</p>
      ${site.areas.map((a) => html`
        <h2>${a.name}</h2>
        <p>U ${a.loc}: ${sep(site.services.map((s) => html`<a href="${base}usluge/${s.slug}/">${s.name}</a>`))}.</p>`)}
      ${contact()}
    </main>
  </div>
  ${footer(base)}`;
