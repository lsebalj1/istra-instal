import { html, raw } from '../lib/mini.js';
import { site } from '../data.js';

export default () => html`
  <div class="legal">
    <header>
      <a class="legal-brand" href="#/">istra instal</a>
      <a href="#/">Početna stranica</a>
    </header>
    <main>${raw(`
    <h1>Privatnost i kolačići</h1>
    <p class="date">Radna verzija · 23. studenoga 2026.</p>
    <p class="notice"><strong>Obavijest za privatni pregled.</strong> Ovaj tekst opisuje trenutačnu izvedbu stranice. Prije javne objave potrebno je potvrditi podatke o voditelju obrade i hostingu.</p>
    <h2>1. Tko je odgovoran za obradu?</h2>
    <p>Stranica predstavlja usluge pod nazivom Istra Instal. Puni registrirani naziv pružatelja usluge, adresa sjedišta i kontakt za pitanja o privatnosti još trebaju biti potvrđeni. Za kontakt o uslugama dostupni su brojevi <a href="tel:+385915067912">091 506 7912</a> i <a href="tel:+385915415530">091 541 5530</a>.</p>
    <h2>2. Podaci na ovoj stranici</h2>
    <p>Stranica nema ugrađeni kontaktni obrazac, newsletter, analitiku ni marketinške kodove. Slika i tekstualni resursi poslužuju se lokalno.</p>
    <p>Gumb za poziv otvara telefonsku aplikaciju na vašem uređaju. Sama stranica ne snima poziv. Ako se javite putem telefona ili Instagrama, možete podijeliti svoje podatke.</p>
    <h2>3. Zapisi poslužitelja i zaštita od zlouporabe</h2>
    <p>Pri svakom posjetu poslužitelj i/ili CDN davatelj automatski bilježi tehničke podatke (IP adresa, vrijeme zahtjeva, tražena stranica, preglednik). Svrha je sigurnost stranice, zaštita od napada (DDoS) i ograničavanje prekomjernog broja zahtjeva, a pravna osnova je legitimni interes (čl. 6. st. 1. t. f GDPR-a). Zapisi se čuvaju najviše 30 dana, osim ako je potrebno dulje zbog istrage sigurnosnog incidenta. <em>[Potvrditi stvarnog hosting/CDN davatelja i razdoblje čuvanja.]</em></p>
    <h2 id="kolacici">4. Kolačići</h2>
    <p>Ova stranica ne postavlja kolačiće za praćenje, analitiku ni oglašavanje. U lokalnu pohranu preglednika (localStorage) zapisuje se samo vaša odluka o neobveznim kolačićima i vrijeme odluke; to je nužno za pamćenje vašeg izbora i ne šalje se poslužitelju. Odluku možete promijeniti u bilo kojem trenutku preko poveznice „Postavke kolačića“. Neobavezne kolačiće uključit ćemo isključivo uz vaš prethodni pristanak.</p>
    <h2>5. Instagram</h2>
    <p>Instagram gumb je poveznica na <a href="https://www.instagram.com/istra_instal/" target="_blank" rel="noopener noreferrer">@istra_instal</a>. Klikom otvarate vanjski servis na kojem vrijede njegova pravila privatnosti.</p>
    <h2>6. Vaša prava</h2>
    <p>Ovisno o vrsti i pravnoj osnovi obrade, možete imati pravo na pristup, ispravak, brisanje, ograničenje obrade, prigovor i prenosivost podataka.</p>
    <p>Imate pravo podnijeti pritužbu <a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">Agenciji za zaštitu osobnih podataka (AZOP)</a>.</p>
  `)}</main>
    <footer>© ${site.year} Istra Instal · <a href="#/">Početna stranica</a> · <a href="#/privatnost">Privatnost i kolačići</a> · <button type="button" class="linklike" data-action="cookie-settings">Postavke kolačića</button> · Made by <a href="${site.credit.href}" target="_blank" rel="noopener noreferrer">${site.credit.name}</a></footer>
  </div>`;
