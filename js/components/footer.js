import { html } from '../lib/mini.js';
import { site } from '../data.js';
// base = relativna putanja do korijena (''. na početnoj, '../../' na stranicama usluga)
export const footer = (base = '') => html`
  <footer class="site-footer">
    <span>© ${site.year} ${site.company.shortName}</span>
    <span class="footer-credit">Made by <a href="${site.credit.href}" target="_blank" rel="noopener noreferrer">${site.credit.name}</a></span>
    <nav class="footer-links" aria-label="Informacije u podnožju"><a href="${base}podrucje-rada/">Područje rada</a><a href="${base}pravne-informacije/">Podaci o tvrtki</a><a href="${base}prigovori/">Prigovori</a><a href="${base}#/privatnost">Privatnost i kolačići</a><button type="button" class="linklike" data-action="cookie-settings">Postavke kolačića</button><a href="${site.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${site.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a></nav>
  </footer>`;
