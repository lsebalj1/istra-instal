import { html, raw } from '../lib/mini.js';
import { site } from '../data.js';
import { phone } from '../components/phone.js';
import { instagramButton } from '../components/instagram.js';
import { facebookButton } from '../components/facebook.js';
import { whatsappButton } from '../components/whatsapp.js';
import { istriaMap } from '../components/istria-map.js';
import { footer, langSwitch } from '../components/footer.js';
import { makeCtx } from '../i18n/index.js';

const SVC_ICONS = {
  'klima-uredaji': raw('<svg class="svc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M4.9 6l14.2 12M19.1 6 4.9 18M9 4l3 3 3-3M9 20l3-3 3 3"></path></svg>'),
  'elektroinstalacije': raw('<svg class="svc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"></path></svg>'),
  'vodoinstalacije': raw('<svg class="svc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C12 2.5 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.5-6-11.5Z"></path></svg>'),
  'podno-grijanje': raw('<svg class="svc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19h18M7 15c0-2 2-2 2-4s-2-2-2-4M12 15c0-2 2-2 2-4s-2-2-2-4M17 15c0-2 2-2 2-4s-2-2-2-4"></path></svg>'),
};

export default (arg) => { const ctx = arg?.T ? arg : makeCtx('hr', 'home'), { T } = ctx; return html`
  <main class="hero">
    ${langSwitch(ctx)}
    <section class="content" aria-label="${T.heroAria}">
      <p class="brand" aria-label="${T.brandAria}"><span class="brand-mark" aria-hidden="true"></span>${site.name}</p>
      <h1><a href="${ctx.link('svc', 'visinski-radovi')}" data-svc="visinski-radovi" data-hint="${T.services['visinski-radovi'].lead}"><span>${T.h1[0]}</span>${T.h1[1] ? html` <span>${T.h1[1]}</span>` : ''}</a></h1>
      <p class="hero-lead">${T.heroLead}</p>
      <ul class="services">${site.services.filter((s) => s.home).map((s) => html`<li><a href="${ctx.link('svc', s.slug)}" data-svc="${s.slug}" data-hint="${T.services[s.slug].lead}">${SVC_ICONS[s.slug] || ''}${T.services[s.slug].name}</a></li>`)}</ul>
      <div class="contacts" aria-label="${T.contactsAria}">
        ${site.phones.map(phone(T))}
        <div class="socials">${whatsappButton(T, site.whatsapp)}${instagramButton(T, site.instagram)}${facebookButton(T, site.facebook)}</div>
      </div>
    </section>
    ${istriaMap(T, ctx.link('area'))}
    <img class="scene" src="${ctx.base || './'}assets/istra-instal.webp" alt="${T.sceneAlt}" fetchpriority="high" width="1677" height="938">
  </main>
  ${footer(ctx)}`; };
