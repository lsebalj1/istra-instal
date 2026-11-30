import { html, raw } from '../lib/mini.js';
import { site } from '../data.js';
import { phone } from '../components/phone.js';
import { instagramButton } from '../components/instagram.js';
import { facebookButton } from '../components/facebook.js';
import { istriaMap } from '../components/istria-map.js';
import { footer } from '../components/footer.js';

export default () => html`
  <main class="hero">
    <section class="content" aria-label="Istra Instal usluge i kontakt">
      <p class="brand" aria-label="Istra Instal"><span class="brand-mark" aria-hidden="true"></span>${site.name}</p>
      <h1><span>VISINSKI</span> <span>RADOVI</span></h1>
      <ul class="services">${site.services.filter((s) => s.home).map((s) => html`<li><a href="./usluge/${s.slug}/">${s.name}</a></li>`)}</ul>
      <div class="contacts" aria-label="Nazovite nas">
        ${site.phones.map(phone)}
        <div class="socials">${instagramButton(site.instagram)}${facebookButton(site.facebook)}</div>
      </div>
    </section>
    ${istriaMap()}
    <img class="scene" src="./assets/istra-instal.webp" alt="Ilustrativni prikaz radnika u košari autodizalice Istra Instal pri radu na kući." fetchpriority="high" width="1677" height="938">
  </main>
  ${footer()}`;
