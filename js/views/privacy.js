import { html, raw } from '../lib/mini.js';
import { site } from '../data.js';
import { footer, langSwitch } from '../components/footer.js';
import { makeCtx } from '../i18n/index.js';

export const legalHeader = (ctx) => html`
    ${langSwitch(ctx)}
    <header>
      <a class="legal-brand" href="${ctx.link('home')}">istra instal</a>
      <nav aria-label="${ctx.T.nav.label}"><a href="${ctx.link('area')}">${ctx.T.nav.area}</a><a href="${ctx.link('home')}">${ctx.T.nav.home}</a></nav>
    </header>`;

export default (arg) => { const ctx = arg?.T ? arg : makeCtx('hr', 'privacy'), { T } = ctx, c = site.company; return html`
  <div class="legal">
    ${legalHeader(ctx)}
    <main><h1>${T.privacyH1}</h1>${raw(T.privacy({
      ...c, country: T.company.country, phone: site.phones[0].label, phoneHref: site.phones[0].href,
      legalHref: ctx.link('legal'), ig: site.instagram, fb: site.facebook,
    }))}</main>
  </div>
  ${footer(ctx)}`; };
