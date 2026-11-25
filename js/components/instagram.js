import { html, raw } from '../lib/mini.js';
const ICON = raw('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"></circle></svg>');
export const instagramButton = (href) =>
  html`<a class="instagram-quick" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Istra Instal na Instagramu (otvara novu karticu)" title="Istra Instal na Instagramu">${ICON}</a>`;
