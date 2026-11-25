// mini.js — minimalni framework: sigurni HTML predlošci + hash router s lazy učitavanjem pogleda.
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

class SafeHtml { constructor(s) { this.s = s; } toString() { return this.s; } }
const part = (v) =>
  v instanceof SafeHtml ? v.s :
  Array.isArray(v) ? v.map(part).join('') :
  v == null || v === false ? '' : esc(v);

/** Predložak: interpolirane vrijednosti se automatski escapeaju (XSS zaštita). */
export const html = (strings, ...vals) =>
  new SafeHtml(strings.reduce((a, s, i) => a + s + (i < vals.length ? part(vals[i]) : ''), ''));
/** Za pouzdani, statični HTML (npr. SVG). */
export const raw = (s) => new SafeHtml(s);

/**
 * Hash router (radi na bilo kojem statičkom hostingu, bez server rewrite pravila).
 * routes: { '/': { title, page, load: () => import('./views/x.js') } }
 */
export function createRouter({ routes, outlet, notFound, ctx = {} }) {
  let token = 0;
  async function render() {
    const my = ++token;
    const path = location.hash.replace(/^#/, '') || '/';
    const route = Object.hasOwn(routes, path) ? routes[path] : notFound; // bez nasljeđenih ključeva (__proto__, constructor)
    try {
      const mod = await route.load();
      if (my !== token) return; // zastarjela navigacija
      outlet.innerHTML = String(mod.default({ ...ctx, path }));
      document.title = route.title;
      document.body.dataset.page = route.page || '';
      window.scrollTo(0, 0);
      outlet.focus({ preventScroll: true });
    } catch (e) {
      outlet.textContent = 'Stranicu trenutno nije moguće učitati. Osvježite stranicu.';
    }
  }
  addEventListener('hashchange', render);
  return { start: render };
}
