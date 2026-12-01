// Predlošci statičkih stranica po jezicima. Koristi isti html helper i komponente kao SPA.
import { html, raw } from '../js/lib/mini.js';
import { site } from '../js/data.js';
import { footer } from '../js/components/footer.js';
import { phone } from '../js/components/phone.js';
import { legalHeader } from '../js/views/privacy.js';

const sep = (nodes) => nodes.flatMap((n, i) => (i ? [', ', n] : [n]));
const A = (ctx) => ctx.T.areas;
export const nom = (ctx, n) => A(ctx).slice(0, n);
const svcs = (ctx) => site.services.map((s) => ({ ...s, ...ctx.T.services[s.slug], key: s.slug }));
export const servicesOf = svcs;
const contact = (ctx) => html`
  <h2>${ctx.T.svc.contact}</h2>
  <p>${ctx.T.svc.callUs}</p>
  <div class="cta">${site.phones.map(phone(ctx.T))}</div>`;
const shell = (ctx, main) => html`
  <div class="legal">
    ${legalHeader(ctx)}
    <main>${main}</main>
  </div>
  ${footer(ctx)}`;

// ---- meta ----
export const meta = (ctx) => {
  const { T } = ctx, M = T.meta, c = site.company, ph = site.phones[0].label;
  const s = ctx.svc && T.services[ctx.svc];
  return {
    home: { t: M.home.title, d: M.home.desc(site.phones.map((p) => p.label)) },
    svc: s && { t: M.svcTitle(s.name, T.names(nom(ctx, 3))), d: M.svcDesc(s.name, T.inList(A(ctx).slice(0, 4)), ph) },
    area: { t: M.areaTitle(T.names(nom(ctx, 5))), d: M.areaDesc(T.inList(A(ctx).slice(0, 5))) },
    legal: { t: M.legalTitle, d: M.legalDesc({ ...c, court: T.company.court }) },
    complaints: { t: M.complaintsTitle, d: M.complaintsDesc(c) },
    privacy: { t: M.privacyTitle, d: T.privacyH1 },
  }[ctx.key];
};

export const servicePage = (ctx) => {
  const { T } = ctx, s = svcs(ctx).find((x) => x.key === ctx.svc);
  return shell(ctx, html`
      <h1>${T.svc.h1(s.name, T.inList(A(ctx).slice(0, 3)))}</h1>
      <p class="lead">${s.lead}</p>
      <h2>${T.svc.what}</h2>
      <ul class="tiles">${s.items.map((i) => html`<li>${i}</li>`)}</ul>
      <h2>${T.svc.where}</h2>
      <p>${T.svc.based(T.inList(A(ctx)))}</p>
      <ul class="chips">${A(ctx).map((a) => html`<li>${a.label || a.name}</li>`)}</ul>
      <h2>${T.svc.others}</h2>
      <ul class="pills">${svcs(ctx).filter((o) => o.key !== s.key).map((o) => html`<li><a href="${ctx.link('svc', o.key)}">${o.name}</a></li>`)}</ul>
      ${contact(ctx)}`);
};

export const areaPage = (ctx) => {
  const { T } = ctx;
  return shell(ctx, html`
      <h1>${T.area.h1(T.names(nom(ctx, 3)))}</h1>
      <p class="lead">${T.area.lead}</p>
      <div class="area-grid">${A(ctx).map((a) => html`
        <section><h2>${a.label || a.name}</h2>
        <p>${T.area.in(a)}: ${sep(svcs(ctx).map((s) => html`<a href="${ctx.link('svc', s.key)}">${s.name}</a>`))}.</p></section>`)}</div>
      ${contact(ctx)}`);
};

export const legalPage = (ctx) => {
  const { T } = ctx, c = site.company, R = T.legal.rows;
  return shell(ctx, html`
      <h1>${T.legal.h1}</h1>
      <dl>
        <dt>${R.name}</dt><dd>${c.legalName}</dd>
        <dt>${R.short}</dt><dd>${c.shortName}</dd>
        <dt>${R.seat}</dt><dd>${c.street}, ${c.postalCode} ${c.city}, ${T.company.country}</dd>
        <dt>${R.oib}</dt><dd>${c.oib}</dd>
        <dt>${R.mbs}</dt><dd>${c.mbs}</dd>
        <dt>${R.court}</dt><dd>${T.company.court}</dd>
        <dt>${R.director}</dt><dd>${c.director}</dd>
        <dt>${R.capital}</dt><dd>${T.company.capital}</dd>
        <dt>${R.iban}</dt><dd>${c.iban}</dd>
        <dt>${R.bank}</dt><dd>${c.bank}</dd>
        <dt>${R.email}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd>
        <dt>${R.phone}</dt><dd>${sep(site.phones.map((p) => html`<a href="${p.href}">${p.label}</a>`))}</dd>
      </dl>
      ${T.company.formNote ? html`<p>${T.company.formNote}</p>` : ''}
      <p>${raw(T.legal.note({ complaints: ctx.link('complaints'), privacy: ctx.link('privacy') }))}</p>`);
};

export const complaintsPage = (ctx) => {
  const { T } = ctx, c = site.company, K = T.complaints;
  const ec = '<a href="https://consumer-redress.ec.europa.eu/dispute-resolution-bodies" target="_blank" rel="noopener noreferrer">consumer-redress.ec.europa.eu</a>';
  const gov = '<a href="https://gov.hr/hr/rjesavanje-sporova/556" target="_blank" rel="noopener noreferrer">gov.hr</a>';
  return shell(ctx, html`
      <h1>${K.h1}</h1>
      <p class="lead">${K.lead}</p>
      <h2>${K.howH}</h2>
      <ul>
        <li>${K.byEmail}: <a href="mailto:${c.email}">${c.email}</a></li>
        <li>${K.byPost}: ${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}</li>
        <li>${K.inPerson(site.phones[0].label)}</li>
      </ul>
      <h2>${K.contentH}</h2>
      <ul>${K.contentItems.map((i) => html`<li>${i}</li>`)}</ul>
      <h2>${K.procH}</h2>
      <p>${K.procP}</p>
      <h2>${K.unH}</h2>
      <p>${raw(K.unP(ec, gov))}</p>
      <h2>${K.dataH}</h2>
      <p>${raw(K.dataP(ctx.link('privacy')))}</p>
      <p>${raw(K.companyLine(`<a href="${ctx.link('legal')}">${c.shortName}</a>`))}</p>`);
};
