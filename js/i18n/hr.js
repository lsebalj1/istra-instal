// Hrvatski (izvorni jezik). Ostali jezici slijede istu strukturu.
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' i ' + a.at(-1));
export default {
  lang: 'hr', htmlLang: 'hr', locale: 'hr_HR', label: 'Hrvatski', short: 'HR',
  paths: { home: '', area: 'podrucje-rada/', legal: 'pravne-informacije/', complaints: 'prigovori/', privacy: '#/privatnost', svc: 'usluge/' },
  list,
  inList: (areas) => 'u ' + list(areas.map((a) => a.loc)),
  names: (areas) => list(areas.map((a) => a.name)),
  brandAria: 'Istra Instal',
  h1: ['VISINSKI', 'RADOVI'],
  heroLead: 'ISTRA INSTAL d.o.o. iz Vižinade — radovi na visini košarom autodizalice i sve instalacije u Poreču, Novigradu, Umagu, Vižinadi i diljem Istre.',
  heroAria: 'Istra Instal usluge i kontakt',
  contactsAria: 'Nazovite nas',
  call: (l) => `Nazovite ${l}`,
  wa: { aria: 'Pošaljite poruku na WhatsApp (otvara novu karticu)', title: 'WhatsApp poruka' },
  ig: { aria: 'Istra Instal na Instagramu (otvara novu karticu)', title: 'Istra Instal na Instagramu' },
  fb: { aria: 'Istra Instal na Facebooku (otvara novu karticu)', title: 'Istra Instal na Facebooku' },
  map: { aria: 'Stilizirani obris Istre u boji logotipa s približno označenom Vižinadom', title: 'Istra · Vižinada', desc: 'Obris Istre s označenom lokacijom Vižinade.', label: 'Vižinada' },
  sceneAlt: 'Ilustrativni prikaz radnika u košari autodizalice Istra Instal pri radu na kući.',
  nav: { label: 'Navigacija', area: 'Područje rada', home: 'Početna stranica' },
  switcher: 'Jezik',
  footer: { nav: 'Informacije u podnožju', area: 'Područje rada', company: 'Podaci o tvrtki', complaints: 'Prigovori', privacy: 'Privatnost i kolačići', cookies: 'Postavke kolačića', madeBy: 'Made by' },
  cookie: {
    title: 'Kolačići',
    text: 'Ova stranica trenutno ne koristi kolačiće za praćenje ni oglašavanje. Pohranjujemo samo vašu odluku u pregledniku. Neobavezne kolačiće (analitika, marketing) uključit ćemo samo uz vaš pristanak.',
    more: 'Saznajte više', no: 'Odbij neobavezne', yes: 'Prihvati neobavezne',
  },
  crumbHome: 'Početna',
  svc: {
    what: 'Što radimo', where: 'Gdje radimo', others: 'Ostale usluge', contact: 'Kontakt', callUs: 'Nazovite za informacije i dogovor:',
    h1: (name, ins) => `${name} ${ins}`,
    based: (ins) => `Nalazimo se u Vižinadi, a radimo ${ins} i okolici Istre.`,
  },
  area: {
    h1: (names) => `Područje rada: ${names} i okolica`,
    lead: 'Istra Instal iz Vižinade radi na području središnje i zapadne Istre. Ispod je pregled usluga po mjestima.',
    in: (a) => `U ${a.loc}`,
  },
  meta: {
    home: { title: 'Istra Instal — Visinski radovi', desc: (p) => `Istra Instal — visinski radovi, klima uređaji, elektroinstalacije, vodoinstalacije i podno grijanje. Nazovite ${p[0]} ili ${p[1]}.` },
    svcTitle: (name, names) => `${name} ${names} | Istra Instal`,
    svcDesc: (name, ins, phone) => `${name} ${ins} te u široj okolici. Istra Instal, Vižinada. Nazovite ${phone}.`,
    areaTitle: (names) => `Područje rada: ${names} i okolica | Istra Instal`,
    areaDesc: (ins) => `Istra Instal iz Vižinade radi ${ins} i okolici: visinski radovi, klima uređaji, elektroinstalacije, vodoinstalacije i podno grijanje.`,
    legalTitle: 'Podaci o tvrtki | Istra Instal',
    legalDesc: (c) => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`,
    complaintsTitle: 'Prigovori potrošača | Istra Instal',
    complaintsDesc: (c) => `Kako podnijeti pisani prigovor tvrtki ${c.shortName}: e-poštom ili poštom. Odgovaramo u pisanom obliku u roku od 15 dana.`,
    privacyTitle: 'Privatnost i kolačići | Istra Instal',
  },
  company: { country: 'Hrvatska', court: 'Trgovački sud u Pazinu', capital: '2.654,46 EUR, uplaćen u cijelosti', formNote: '' },
  legal: {
    h1: 'Podaci o tvrtki',
    rows: { name: 'Tvrtka', short: 'Skraćena tvrtka', seat: 'Sjedište', oib: 'OIB', mbs: 'MBS', court: 'Nadležni sud', director: 'Direktor', capital: 'Temeljni kapital', iban: 'IBAN', bank: 'Banka', email: 'E-pošta', phone: 'Telefon' },
    note: (h) => `Pisani prigovor možete podnijeti prema uputama na stranici <a href="${h.complaints}">Prigovori</a>. Obavijest o obradi osobnih podataka: <a href="${h.privacy}">Privatnost i kolačići</a>.`,
  },
  complaints: {
    h1: 'Prigovori potrošača',
    lead: 'Ako ste nezadovoljni našom uslugom, možete nam podnijeti pisani prigovor.',
    howH: 'Kako podnijeti prigovor',
    byEmail: 'E-poštom', byPost: 'Poštom',
    inPerson: (phone) => `Osobno u našim poslovnim prostorijama, uz prethodnu najavu na telefon ${phone}`,
    contentH: 'Što prigovor treba sadržavati',
    contentItems: ['Vaše ime i prezime te kontakt (adresa ili e-pošta) za odgovor', 'Opis usluge i problema, uz datum i broj računa ili ponude ako ih imate', 'Što tražite (npr. ispravak, popravak, povrat novca)'],
    procH: 'Naš postupak',
    procP: 'Na vaš prigovor odgovorit ćemo u pisanom obliku u roku od 15 dana od dana zaprimanja, uz jasnu izjavu prihvaćamo li njegovu osnovanost. Evidenciju prigovora vodimo i čuvamo u skladu sa Zakonom o zaštiti potrošača.',
    unH: 'Ako spor ne riješimo',
    unP: (ec, gov) => `Potrošač može pokrenuti postupak pred ovlaštenim tijelom za alternativno rješavanje potrošačkih sporova. Popis tijela objavljuje Europska komisija: ${ec}. Više o potrošačkim pravima i rješavanju sporova: ${gov}.`,
    dataH: 'Osobni podaci',
    dataP: (priv) => `Podatke iz prigovora obrađujemo isključivo radi rješavanja prigovora i ispunjenja zakonskih obveza. Više u <a href="${priv}">obavijesti o privatnosti</a>.`,
    companyLine: (a) => `Podaci o tvrtki: ${a}.`,
  },
  privacyH1: 'Privatnost i kolačići',
  privacy: (p) => `
    <p class="date">Zadnja izmjena: 30. studenoga 2026.</p>
    <p class="notice"><strong>Napomena.</strong> Podatke o hosting/CDN davatelju i roku čuvanja zapisa poslužitelja potrebno je potvrditi pri objavi stranice.</p>
    <h2>1. Tko je odgovoran za obradu?</h2>
    <p>Voditelj obrade je <strong>${p.legalName}</strong> (${p.shortName}), ${p.street}, ${p.postalCode} ${p.city}, ${p.country}, OIB ${p.oib}. Za pitanja o privatnosti i ostvarivanje prava: <a href="mailto:${p.email}">${p.email}</a> ili telefonom <a href="${p.phoneHref}">${p.phone}</a>. Svi podaci o tvrtki: <a href="${p.legalHref}">Podaci o tvrtki</a>.</p>
    <h2>2. Podaci koje obrađujemo</h2>
    <p>Stranica nema ugrađeni kontaktni obrazac, newsletter, analitiku ni marketinške kodove. Slika i tekstualni resursi poslužuju se lokalno.</p>
    <p>Gumb za poziv otvara telefonsku aplikaciju na vašem uređaju. Sama stranica ne snima poziv. Ako se javite putem telefona, Instagrama ili Facebooka, možete podijeliti svoje podatke.</p>
    <p>Kada nas nazovete ili pošaljete e-poštu, obrađujemo podatke koje nam sami dostavite (ime, kontakt, opis upita) radi odgovora na upit i dogovora o usluzi (čl. 6. st. 1. t. b i f GDPR-a). Podatke čuvamo koliko je potrebno za rješavanje upita te za ispunjenje ugovora i zakonskih obveza (npr. računovodstvene i porezne evidencije). Podatke iz pisanih prigovora obrađujemo radi ispunjenja zakonske obveze (čl. 6. st. 1. t. c) i čuvamo najmanje godinu dana. Naš sandučić e-pošte pruža Google (Gmail), koji u tom slučaju djeluje kao izvršitelj obrade.</p>
    <h2>3. Zapisi poslužitelja i zaštita od zlouporabe</h2>
    <p>Pri svakom posjetu poslužitelj i/ili CDN davatelj automatski bilježi tehničke podatke (IP adresa, vrijeme zahtjeva, tražena stranica, preglednik). Svrha je sigurnost stranice, zaštita od napada (DDoS) i ograničavanje prekomjernog broja zahtjeva, a pravna osnova je legitimni interes (čl. 6. st. 1. t. f GDPR-a). Zapisi se čuvaju najviše 30 dana, osim ako je potrebno dulje zbog istrage sigurnosnog incidenta. <em>[Potvrditi stvarnog hosting/CDN davatelja i razdoblje čuvanja.]</em></p>
    <h2>4. Kolačići</h2>
    <p>Ova stranica ne postavlja kolačiće za praćenje, analitiku ni oglašavanje. U lokalnu pohranu preglednika (localStorage) zapisuje se samo vaša odluka o neobveznim kolačićima i vrijeme odluke; to je nužno za pamćenje vašeg izbora i ne šalje se poslužitelju. Odluku možete promijeniti u bilo kojem trenutku preko poveznice „Postavke kolačića“. Neobavezne kolačiće uključit ćemo isključivo uz vaš prethodni pristanak.</p>
    <h2>5. Instagram i Facebook</h2>
    <p>Gumbi za Instagram (<a href="${p.ig}" target="_blank" rel="noopener noreferrer">@istra_instal</a>) i Facebook (<a href="${p.fb}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) su obične poveznice; ne učitavaju njihove skripte ni dodatke. Tek klikom otvarate vanjski servis (Meta) na kojem vrijede njegova pravila privatnosti.</p>
    <h2>6. Vaša prava</h2>
    <p>Ovisno o vrsti i pravnoj osnovi obrade, možete imati pravo na pristup, ispravak, brisanje, ograničenje obrade, prigovor i prenosivost podataka.</p>
    <p>Zahtjeve šaljite na <a href="mailto:${p.email}">${p.email}</a>; odgovaramo bez nepotrebnog odgađanja, a najkasnije u roku od mjesec dana. Ako obrada ovisi o vašem pristanku (neobavezni kolačići), pristanak možete povući u bilo kojem trenutku preko „Postavke kolačića“.</p>
    <p>Imate pravo podnijeti pritužbu <a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">Agenciji za zaštitu osobnih podataka (AZOP)</a> ili nadzornom tijelu u državi članici vašeg uobičajenog boravišta, radnog mjesta ili mjesta navodne povrede.</p>`,
  services: {
    'visinski-radovi': { slug: 'visinski-radovi', name: 'Visinski radovi',
      lead: 'Radimo na visini uz pomoć košare autodizalice, na mjestima do kojih se ljestvama ne može sigurno doći.',
      items: ['Radovi na fasadama i vanjskim zidovima', 'Radovi na krovovima i strehama', 'Montaža vanjskih jedinica i instalacija na visini', 'Pristup mjestima koja su teško dostupna'] },
    'klima-uredaji': { slug: 'klima-uredaji', name: 'Klima uređaji',
      lead: 'Ugradnja i montaža klima uređaja za kuće, stanove i poslovne prostore, uključujući vanjske jedinice na visini.',
      items: ['Ugradnja klima uređaja', 'Montaža vanjske jedinice na fasadi ili krovu', 'Zamjena postojećih uređaja'] },
    'elektroinstalacije': { slug: 'elektroinstalacije', name: 'Elektroinstalacije',
      lead: 'Izvedba i preinake elektroinstalacija u kućama, stanovima i poslovnim prostorima.',
      items: ['Izvedba novih elektroinstalacija', 'Preinake i dogradnja postojećih instalacija', 'Spajanje uređaja i rasvjete'] },
    'vodoinstalacije': { slug: 'vodoinstalacije', name: 'Vodoinstalacije',
      lead: 'Izvedba i preinake vodovodnih instalacija u kućama, stanovima i poslovnim prostorima.',
      items: ['Izvedba vodovodnih instalacija', 'Preinake i popravci postojećih instalacija', 'Priključak sanitarija i uređaja'] },
    'podno-grijanje': { slug: 'podno-grijanje', name: 'Podno grijanje',
      lead: 'Ugradnja podnog grijanja u novogradnji i pri adaptacijama.',
      items: ['Ugradnja sustava podnog grijanja', 'Podno grijanje u novogradnji i pri adaptaciji', 'Priključak na postojeći sustav grijanja'] },
  },
  areas: [
    { name: 'Poreč', loc: 'Poreču' }, { name: 'Novigrad', loc: 'Novigradu' }, { name: 'Vižinada', loc: 'Vižinadi' },
    { name: 'Vrsar', loc: 'Vrsaru' }, { name: 'Tar-Vabriga', loc: 'Taru-Vabrigi' }, { name: 'Višnjan', loc: 'Višnjanu' },
    { name: 'Motovun', loc: 'Motovunu' }, { name: 'Buje', loc: 'Bujama' }, { name: 'Umag', loc: 'Umagu' },
  ],
};
