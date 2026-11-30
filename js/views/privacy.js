import { html, raw } from '../lib/mini.js';
import { site } from '../data.js';
import { footer } from '../components/footer.js';

export default () => html`
  <div class="legal">
    <header>
      <a class="legal-brand" href="#/">istra instal</a>
      <nav aria-label="Navigacija"><a href="./podrucje-rada/">Područje rada</a><a href="#/">Početna stranica</a></nav>
    </header>
    <main>${raw(`
    <h1>Privatnost i kolačići</h1>
    <p class="date">Zadnja izmjena: 30. studenoga 2026.</p>
    <p class="notice"><strong>Napomena.</strong> Podatke o hosting/CDN davatelju i roku čuvanja zapisa poslužitelja potrebno je potvrditi pri objavi stranice.</p>
    <h2>1. Tko je odgovoran za obradu?</h2>
    <p>Voditelj obrade je <strong>${site.company.legalName}</strong> (${site.company.shortName}), ${site.company.street}, ${site.company.postalCode} ${site.company.city}, ${site.company.country}, OIB ${site.company.oib}. Za pitanja o privatnosti i ostvarivanje prava: <a href="mailto:${site.company.email}">${site.company.email}</a> ili telefonom <a href="tel:+385915067912">091 506 7912</a>. Svi podaci o tvrtki: <a href="./pravne-informacije/">Podaci o tvrtki</a>.</p>
    <h2>2. Podaci koje obrađujemo</h2>
    <p>Stranica nema ugrađeni kontaktni obrazac, newsletter, analitiku ni marketinške kodove. Slika i tekstualni resursi poslužuju se lokalno.</p>
    <p>Gumb za poziv otvara telefonsku aplikaciju na vašem uređaju. Sama stranica ne snima poziv. Ako se javite putem telefona ili Instagrama, možete podijeliti svoje podatke.</p>
    <p>Kada nas nazovete ili pošaljete e-poštu, obrađujemo podatke koje nam sami dostavite (ime, kontakt, opis upita) radi odgovora na upit i dogovora o usluzi (čl. 6. st. 1. t. b i f GDPR-a). Podatke čuvamo koliko je potrebno za rješavanje upita te za ispunjenje ugovora i zakonskih obveza (npr. računovodstvene i porezne evidencije). Podatke iz pisanih prigovora obrađujemo radi ispunjenja zakonske obveze (čl. 6. st. 1. t. c) i čuvamo najmanje godinu dana. Naš sandučić e-pošte pruža Google (Gmail), koji u tom slučaju djeluje kao izvršitelj obrade.</p>
    <h2>3. Zapisi poslužitelja i zaštita od zlouporabe</h2>
    <p>Pri svakom posjetu poslužitelj i/ili CDN davatelj automatski bilježi tehničke podatke (IP adresa, vrijeme zahtjeva, tražena stranica, preglednik). Svrha je sigurnost stranice, zaštita od napada (DDoS) i ograničavanje prekomjernog broja zahtjeva, a pravna osnova je legitimni interes (čl. 6. st. 1. t. f GDPR-a). Zapisi se čuvaju najviše 30 dana, osim ako je potrebno dulje zbog istrage sigurnosnog incidenta. <em>[Potvrditi stvarnog hosting/CDN davatelja i razdoblje čuvanja.]</em></p>
    <h2 id="kolacici">4. Kolačići</h2>
    <p>Ova stranica ne postavlja kolačiće za praćenje, analitiku ni oglašavanje. U lokalnu pohranu preglednika (localStorage) zapisuje se samo vaša odluka o neobveznim kolačićima i vrijeme odluke; to je nužno za pamćenje vašeg izbora i ne šalje se poslužitelju. Odluku možete promijeniti u bilo kojem trenutku preko poveznice „Postavke kolačića“. Neobavezne kolačiće uključit ćemo isključivo uz vaš prethodni pristanak.</p>
    <h2>5. Instagram i Facebook</h2>
    <p>Gumbi za Instagram (<a href="https://www.instagram.com/istra_instal/" target="_blank" rel="noopener noreferrer">@istra_instal</a>) i Facebook (<a href="${site.facebook}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) su obične poveznice; ne učitavaju njihove skripte ni dodatke. Tek klikom otvarate vanjski servis (Meta) na kojem vrijede njegova pravila privatnosti.</p>
    <h2>6. Vaša prava</h2>
    <p>Ovisno o vrsti i pravnoj osnovi obrade, možete imati pravo na pristup, ispravak, brisanje, ograničenje obrade, prigovor i prenosivost podataka.</p>
    <p>Zahtjeve šaljite na <a href="mailto:${site.company.email}">${site.company.email}</a>; odgovaramo bez nepotrebnog odgađanja, a najkasnije u roku od mjesec dana. Ako obrada ovisi o vašem pristanku (neobavezni kolačići), pristanak možete povući u bilo kojem trenutku preko „Postavke kolačića“.</p>
    <p>Imate pravo podnijeti pritužbu <a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">Agenciji za zaštitu osobnih podataka (AZOP)</a>.</p>
  `)}</main>
  </div>
  ${footer()}`;
