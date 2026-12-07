import { html } from '../lib/mini.js';
import { site } from '../data.js';
import { phone } from '../components/phone.js';
import { instagramButton } from '../components/instagram.js';
import { facebookButton } from '../components/facebook.js';
import { whatsappButton } from '../components/whatsapp.js';
import { istriaMap } from '../components/istria-map.js';
import { footer, langSwitch } from '../components/footer.js';
import { makeCtx } from '../i18n/index.js';

export default (arg) => { const ctx = arg?.T ? arg : makeCtx('hr', 'home'), { T } = ctx; return html`
  <main class="hero">
    ${langSwitch(ctx)}
    <section class="content" aria-label="${T.heroAria}">
      <p class="brand" aria-label="${T.brandAria}"><span class="brand-mark" aria-hidden="true"></span>${site.name}</p>
      <h1><a href="${ctx.link('svc', 'visinski-radovi')}"><span>${T.h1[0]}</span>${T.h1[1] ? html` <span>${T.h1[1]}</span>` : ''}</a></h1>
      <p class="hero-lead">${T.heroLead}</p>
      <ul class="services">${site.services.filter((s) => s.home).map((s) => html`<li><a href="${ctx.link('svc', s.slug)}">${T.services[s.slug].name}</a></li>`)}</ul>
      <div class="contacts" aria-label="${T.contactsAria}">
        ${site.phones.map(phone(T))}
        <div class="socials">${whatsappButton(T, site.whatsapp)}${instagramButton(T, site.instagram)}${facebookButton(T, site.facebook)}</div>
      </div>
    </section>
    ${istriaMap(T)}
    <img class="scene" src="${ctx.base || './'}assets/istra-instal.webp" alt="${T.sceneAlt}" fetchpriority="high" width="1677" height="938">
  </main>
  ${footer(ctx)}`; };
