import { html, raw } from '../lib/mini.js';
const ICON = raw('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z"></path></svg>');
export const phone = (T) => ({ label, href }) =>
  html`<a class="phone" href="${href}" aria-label="${T.call(label)}">${ICON}${label}</a>`;
