import { html } from '../lib/mini.js';
export const cookieBanner = (base = '') => html`
  <section class="cookie-banner" role="dialog" aria-labelledby="cb-title" aria-describedby="cb-text">
    <h2 id="cb-title">Kolačići</h2>
    <p id="cb-text">Ova stranica trenutno ne koristi kolačiće za praćenje ni oglašavanje. Pohranjujemo samo vašu odluku u pregledniku. Neobavezne kolačiće (analitika, marketing) uključit ćemo samo uz vaš pristanak. <a href="${base}#/privatnost">Saznajte više</a></p>
    <div class="cookie-actions">
      <button type="button" data-consent="no">Odbij neobavezne</button>
      <button type="button" data-consent="yes">Prihvati neobavezne</button>
    </div>
  </section>`;
