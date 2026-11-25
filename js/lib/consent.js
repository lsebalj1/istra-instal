// Pohrana odluke o kolačićima. Bez odluke = sve neobavezno ISKLJUČENO (GDPR: nema unaprijed označenog pristanka).
const KEY = 'ii_consent_v1';
export function getConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    return c && typeof c.optional === 'boolean' ? c : null;
  } catch { return null; }
}
export function setConsent(optional) {
  try { localStorage.setItem(KEY, JSON.stringify({ optional, ts: new Date().toISOString() })); } catch {}
  dispatchEvent(new CustomEvent('consentchange', { detail: { optional } }));
}
/** Za budući kod: učitavaj analitiku/marketing samo ako je ovo true. */
export const allowOptional = () => getConsent()?.optional === true;
