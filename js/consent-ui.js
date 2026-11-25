import { getConsent, setConsent } from './lib/consent.js';
import { cookieBanner } from './components/cookie-banner.js';

// Banner s pristankom: prikazuje se dok nema odluke; "Odbij" i "Prihvati" su jednako istaknuti.
export function initConsent() {
  const el = document.getElementById('consent');
  const base = document.documentElement.dataset.base || '';
  const show = () => { el.innerHTML = String(cookieBanner(base)); el.querySelector('button').focus(); };
  if (!getConsent()) show();
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent],[data-action="cookie-settings"]');
    if (!t) return;
    if (t.dataset.action) return show();
    setConsent(t.dataset.consent === 'yes');
    el.innerHTML = '';
  });
}
