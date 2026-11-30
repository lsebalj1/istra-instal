import { html, raw } from '../lib/mini.js';
const ICON = raw('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 21v-8h2.9l.6-3.5H14V7.6c0-1 .4-1.6 1.8-1.6h1.8V3.1C17.2 3 16.2 3 15.1 3 12.6 3 11 4.5 11 7.2v2.3H8V13h3v8z"></path></svg>');
export const facebookButton = (href) =>
  html`<a class="instagram-quick" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Istra Instal na Facebooku (otvara novu karticu)" title="Istra Instal na Facebooku">${ICON}</a>`;
