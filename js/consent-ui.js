import { getConsent, setConsent } from './lib/consent.js';
import { cookieBanner } from './components/cookie-banner.js';

// Banner s pristankom: prikazuje se dok nema odluke; "Odbij" i "Prihvati" su jednako istaknuti.
export function initConsent() {
  const el = document.getElementById('consent');
  const base = document.documentElement.dataset.base || '';
  const lang = document.documentElement.lang || 'hr';
  const show = (focus) => { el.innerHTML = String(cookieBanner(lang, base)); if (focus) el.querySelector('button').focus(); };
  if (!getConsent()) show(false);
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent],[data-action="cookie-settings"]');
    if (!t) return;
    if (t.dataset.action) return show(true);
    setConsent(t.dataset.consent === 'yes');
    el.innerHTML = '';
  });
}
