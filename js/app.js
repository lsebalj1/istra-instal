import { createRouter } from './lib/mini.js';
import { initConsent } from './consent-ui.js';
import { initHeroFx } from './hero-fx.js';

const routes = {
  '/':          { title: 'Istra Instal — Visinski radovi', page: 'home',       load: () => import('./views/home.js') },
  '/privatnost': { title: 'Privatnost i kolačići — Istra Instal', page: 'privatnost', load: () => import('./views/privacy.js') },
};
const notFound = { title: 'Nije pronađeno — Istra Instal', page: 'privatnost', load: () => import('./views/not-found.js') };

createRouter({ routes, notFound, outlet: document.getElementById('app') }).start();
initConsent();
initHeroFx();
