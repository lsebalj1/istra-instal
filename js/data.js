// Svi sadržaji na jednom mjestu — mijenja se ovdje, ne u predlošcima.
// Nakon izmjene pokrenuti: node tools/build-seo.mjs (osvježava početnu, stranice usluga, sitemap, llms.txt).
export const site = {
  name: 'istra instal',
  // home:true = prikazuje se na početnoj stranici. Tekstovi lead/items su NACRT — vlasnik treba potvrditi.
  services: [
    { slug: 'visinski-radovi', name: 'Visinski radovi', home: false,
      lead: 'Radimo na visini uz pomoć košare autodizalice, na mjestima do kojih se ljestvama ne može sigurno doći.',
      items: ['Radovi na fasadama i vanjskim zidovima', 'Radovi na krovovima i strehama', 'Montaža vanjskih jedinica i instalacija na visini', 'Pristup mjestima koja su teško dostupna'] },
    { slug: 'klima-uredaji', name: 'Klima uređaji', home: true,
      lead: 'Ugradnja i montaža klima uređaja za kuće, stanove i poslovne prostore, uključujući vanjske jedinice na visini.',
      items: ['Ugradnja klima uređaja', 'Montaža vanjske jedinice na fasadi ili krovu', 'Zamjena postojećih uređaja'] },
    { slug: 'elektroinstalacije', name: 'Elektroinstalacije', home: true,
      lead: 'Izvedba i preinake elektroinstalacija u kućama, stanovima i poslovnim prostorima.',
      items: ['Izvedba novih elektroinstalacija', 'Preinake i dogradnja postojećih instalacija', 'Spajanje uređaja i rasvjete'] },
    { slug: 'vodoinstalacije', name: 'Vodoinstalacije', home: true,
      lead: 'Izvedba i preinake vodovodnih instalacija u kućama, stanovima i poslovnim prostorima.',
      items: ['Izvedba vodovodnih instalacija', 'Preinake i popravci postojećih instalacija', 'Priključak sanitarija i uređaja'] },
    { slug: 'podno-grijanje', name: 'Podno grijanje', home: true,
      lead: 'Ugradnja podnog grijanja u novogradnji i pri adaptacijama.',
      items: ['Ugradnja sustava podnog grijanja', 'Podno grijanje u novogradnji i pri adaptaciji', 'Priključak na postojeći sustav grijanja'] },
  ],
  // Područje rada: name = nominativ (za pretragu), loc = lokativ (za rečenice). Vlasnik treba potvrditi stvarni doseg.
  areas: [
    { name: 'Poreč', loc: 'Poreču' }, { name: 'Novigrad', loc: 'Novigradu' }, { name: 'Vižinada', loc: 'Vižinadi' },
    { name: 'Vrsar', loc: 'Vrsaru' }, { name: 'Tar-Vabriga', loc: 'Taru-Vabrigi' }, { name: 'Višnjan', loc: 'Višnjanu' },
    { name: 'Motovun', loc: 'Motovunu' }, { name: 'Buje', loc: 'Bujama' }, { name: 'Umag', loc: 'Umagu' },
  ],
  phones: [
    { label: '091 506 7912', href: 'tel:+385915067912' },
    { label: '091 541 5530', href: 'tel:+385915415530' },
  ],
  company: {
    legalName: 'ISTRA INSTAL društvo s ograničenom odgovornošću za instalacijske radove',
    shortName: 'ISTRA INSTAL d.o.o.',
    street: 'Grubići 5', postalCode: '52440', city: 'Vižinada', country: 'Hrvatska',
    oib: '46963968303', mbs: '130098345', court: 'Trgovački sud u Pazinu', director: 'Manuel Mačinić',
    capital: '2.654,46 EUR, uplaćen u cijelosti',
    iban: 'HR9523600001102824252', bank: 'Zagrebačka banka d.d., Zagreb',
    email: 'istraads@gmail.com',
  },
  instagram: 'https://www.instagram.com/istra_instal/',
  facebook: 'https://www.facebook.com/profile.php?id=61597077838680',
  credit: { name: 'IstraAds', href: 'https://istraads.com/' },
  year: 2026,
  // --- SEO/GEO ---
  url: 'https://TODO-DOMENA.hr',          // ZAMIJENITI pravom domenom, pa pokrenuti: node tools/build-seo.mjs
  locale: 'hr_HR',
  geo: { locality: 'Vižinada', region: 'Istarska županija', regionCode: 'HR-18', country: 'HR', lat: 45.33, lon: 13.76 }, // okvirna točka naselja
  areaServed: 'Istra',
};
