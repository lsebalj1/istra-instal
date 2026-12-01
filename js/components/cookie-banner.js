import { html } from '../lib/mini.js';
import { L } from '../i18n/index.js';
export const cookieBanner = (lang = 'hr', base = '') => { const C = L[lang].cookie;
  return html`
  <section class="cookie-banner" role="dialog" aria-labelledby="cb-title" aria-describedby="cb-text">
    <h2 id="cb-title">${C.title}</h2>
    <p id="cb-text">${C.text} <a href="${base + L[lang].paths.privacy}">${C.more}</a></p>
    <div class="cookie-actions">
      <button type="button" data-consent="no">${C.no}</button>
      <button type="button" data-consent="yes">${C.yes}</button>
    </div>
  </section>`; };
