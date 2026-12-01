import hr from './hr.js';
import en from './en.js';
import de from './de.js';
import it from './it.js';
import sl from './sl.js';

export const langs = ['hr', 'en', 'de', 'it', 'sl'];
export const defaultLang = 'hr';
export const L = { hr, en, de, it, sl };
export const serviceKeys = ['visinski-radovi', 'klima-uredaji', 'elektroinstalacije', 'vodoinstalacije', 'podno-grijanje'];

const depth = (p) => p.replace(/#.*$/, '').split('/').filter(Boolean).length;
export const baseOf = (from) => '../'.repeat(depth(from));
export const pagePath = (lang, key, svc) => {
  const T = L[lang];
  return key === 'svc' ? T.paths.svc + T.services[svc].slug + '/' : T.paths[key];
};
/** Kontekst stranice: jezik, rječnik, relativne poveznice na druge stranice/jezike. */
export const makeCtx = (lang, key, svc) => {
  const from = pagePath(lang, key, svc);
  const base = baseOf(from);
  const to = (l, k, s) => (base + pagePath(l, k, s)) || './';
  return { lang, T: L[lang], key, svc, from, base, href: to, link: (k, s) => to(lang, k, s) };
};
