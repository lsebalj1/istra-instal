import { html } from '../lib/mini.js';
import { site } from '../data.js';
import { langs, L } from '../i18n/index.js';
// ctx = makeCtx(...) iz i18n/index.js
export const langSwitch = (ctx) => html`<nav class="lang-switch" aria-label="${ctx.T.switcher}">${langs.map((l) => html`<a href="${ctx.href(l, ctx.key, ctx.svc)}" lang="${l}" hreflang="${l}" ${l === ctx.lang ? 'aria-current="true"' : ''}>${L[l].short}</a>`)}</nav>`;
export const footer = (ctx) => {
  const { T } = ctx, F = T.footer;
  return html`
  <footer class="site-footer">
    <span>© ${site.year} ${site.company.shortName}</span>
    <span class="footer-credit">${F.madeBy} <a href="${site.credit.href}" target="_blank" rel="noopener noreferrer">${site.credit.name}</a></span>
    <nav class="footer-links" aria-label="${F.nav}"><a href="${ctx.link('area')}">${F.area}</a><a href="${ctx.link('legal')}">${F.company}</a><a href="${ctx.link('complaints')}">${F.complaints}</a><a href="${ctx.link('privacy')}">${F.privacy}</a><button type="button" class="linklike" data-action="cookie-settings">${F.cookies}</button><a href="${site.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${site.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a></nav>
  </footer>`;
};
