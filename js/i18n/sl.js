// Slovenščina
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' in ' + a.at(-1));
export default {
  lang: 'sl', htmlLang: 'sl', locale: 'sl_SI', label: 'Slovenščina', short: 'SL',
  paths: { home: 'sl/', area: 'sl/obmocje-dela/', legal: 'sl/pravne-informacije/', complaints: 'sl/pritozbe/', privacy: 'sl/zasebnost/', svc: 'sl/storitve/' },
  list,
  inList: (areas) => 'v ' + list(areas.map((a) => a.loc)),
  names: (areas) => list(areas.map((a) => a.name)),
  brandAria: 'Istra Instal',
  h1: ['VIŠINSKA', 'DELA'],
  heroLead: 'ISTRA INSTAL d.o.o. iz Vižinade — višinska dela z dvižno košaro in inštalacije v Poreču, Novigradu, Umagu, Vižinadi ter po vsej Istri.',
  heroAria: 'Storitve in kontakt Istra Instal',
  contactsAria: 'Pokličite nas',
  call: (l) => `Pokliči ${l}`,
  wa: { aria: 'Pošljite sporočilo na WhatsApp (odpre se v novem zavihku)', title: 'WhatsApp' },
  ig: { aria: 'Istra Instal na Instagramu (odpre se v novem zavihku)', title: 'Istra Instal na Instagramu' },
  fb: { aria: 'Istra Instal na Facebooku (odpre se v novem zavihku)', title: 'Istra Instal na Facebooku' },
  map: { aria: 'Stilizirani oris Istre v barvi logotipa s približno označeno Vižinado', title: 'Istra · Vižinada', desc: 'Oris Istre z označeno lokacijo Vižinade.', label: 'Vižinada' },
  sceneAlt: 'Ilustrativni prikaz delavca v košari dvižne ploščadi Istra Instal pri delu na hiši.',
  nav: { label: 'Navigacija', area: 'Območje dela', home: 'Začetna stran' },
  switcher: 'Jezik',
  footer: { nav: 'Informacije v nogi strani', area: 'Območje dela', company: 'Podatki o podjetju', complaints: 'Pritožbe', privacy: 'Zasebnost in piškotki', cookies: 'Nastavitve piškotkov', madeBy: 'Made by' },
  cookie: {
    title: 'Piškotki',
    text: 'Ta spletna stran trenutno ne uporablja piškotkov za sledenje ali oglaševanje. V brskalniku shranjujemo samo vašo odločitev. Neobvezne piškotke (analitika, trženje) bomo vklopili le z vašo privolitvijo.',
    more: 'Več informacij', no: 'Zavrni neobvezne', yes: 'Sprejmi neobvezne',
  },
  crumbHome: 'Domov',
  svc: {
    what: 'Kaj delamo', where: 'Kje delamo', others: 'Druge storitve', contact: 'Kontakt', callUs: 'Pokličite nas za informacije in dogovor:',
    h1: (name, ins) => `${name} ${ins}`,
    based: (ins) => `Imamo sedež v Vižinadi, delamo pa ${ins} in v okolici Istre.`,
  },
  area: {
    h1: (names) => `Območje dela: ${names} in okolica`,
    lead: 'Istra Instal iz Vižinade deluje v osrednji in zahodni Istri. Spodaj je pregled storitev po krajih.',
    in: (a) => `V ${a.loc}`,
  },
  meta: {
    home: { title: 'Istra Instal — Višinska dela', desc: (p) => `Istra Instal — višinska dela, klimatske naprave, elektroinštalacije, vodovodne inštalacije in talno ogrevanje v Istri. Pokličite ${p[0]} ali ${p[1]}.` },
    svcTitle: (name, names) => `${name} ${names} | Istra Instal`,
    svcDesc: (name, ins, phone) => `${name} ${ins} in okolici. Istra Instal, Vižinada. Pokličite ${phone}.`,
    areaTitle: (names) => `Območje dela: ${names} in okolica | Istra Instal`,
    areaDesc: (ins) => `Istra Instal iz Vižinade deluje ${ins} in okolici: višinska dela, klimatske naprave, elektroinštalacije, vodovodne inštalacije in talno ogrevanje.`,
    legalTitle: 'Podatki o podjetju | Istra Instal',
    legalDesc: (c) => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`,
    complaintsTitle: 'Pritožbe potrošnikov | Istra Instal',
    complaintsDesc: (c) => `Kako vložiti pisno pritožbo pri ${c.shortName}: po e-pošti ali po pošti. Odgovorimo pisno v 15 dneh.`,
    privacyTitle: 'Zasebnost in piškotki | Istra Instal',
  },
  company: { country: 'Hrvaška', court: 'Trgovinsko sodišče v Pazinu', capital: '2.654,46 EUR, vplačan v celoti', formNote: 'd.o.o. je hrvaška oblika družbe z omejeno odgovornostjo (d.o.o.).' },
  legal: {
    h1: 'Podatki o podjetju',
    rows: { name: 'Firma', short: 'Skrajšana firma', seat: 'Sedež', oib: 'OIB (davčna številka)', mbs: 'MBS (matična številka subjekta)', court: 'Registrsko sodišče', director: 'Direktor', capital: 'Osnovni kapital', iban: 'IBAN', bank: 'Banka', email: 'E-pošta', phone: 'Telefon' },
    note: (h) => `Pisno pritožbo lahko vložite po navodilih na strani <a href="${h.complaints}">Pritožbe</a>. Obvestilo o obdelavi osebnih podatkov: <a href="${h.privacy}">Zasebnost in piškotki</a>.`,
  },
  complaints: {
    h1: 'Pritožbe potrošnikov',
    lead: 'Če niste zadovoljni z našo storitvijo, nam lahko pošljete pisno pritožbo.',
    howH: 'Kako vložiti pritožbo',
    byEmail: 'Po e-pošti', byPost: 'Po pošti',
    inPerson: (phone) => `Osebno v naših poslovnih prostorih, po predhodni najavi na telefon ${phone}`,
    contentH: 'Kaj naj pritožba vsebuje',
    contentItems: ['Vaše ime in priimek ter kontakt (naslov ali e-pošta) za odgovor', 'Opis storitve in težave, z datumom in številko računa ali ponudbe, če jih imate', 'Kaj zahtevate (npr. popravek, popravilo, vračilo denarja)'],
    procH: 'Naš postopek',
    procP: 'Na vašo pritožbo bomo odgovorili pisno v 15 dneh od prejema in jasno navedli, ali priznavamo njeno utemeljenost. Evidenco pritožb vodimo in hranimo v skladu s hrvaškim zakonom o varstvu potrošnikov (Zakon o zaštiti potrošača).',
    unH: 'Če spora ne rešimo',
    unP: (ec, gov) => `Potrošnik lahko začne postopek pred pooblaščenim organom za alternativno reševanje potrošniških sporov. Seznam organov objavlja Evropska komisija: ${ec}. Več o pravicah potrošnikov in reševanju sporov (portal hrvaške vlade, v hrvaščini): ${gov}.`,
    dataH: 'Osebni podatki',
    dataP: (priv) => `Podatke iz pritožbe obdelujemo izključno za reševanje pritožbe in izpolnjevanje zakonskih obveznosti. Več v <a href="${priv}">obvestilu o zasebnosti</a>.`,
    companyLine: (a) => `Podatki o podjetju: ${a}.`,
  },
  privacyH1: 'Zasebnost in piškotki',
  privacy: (p) => `
    <p class="date">Zadnja sprememba: 30. november 2026</p>
    <p class="notice"><strong>Opomba.</strong> Ponudnika gostovanja/CDN in obdobje hrambe strežniških dnevnikov je treba potrditi ob objavi spletne strani.</p>
    <h2>1. Kdo je odgovoren za obdelavo?</h2>
    <p>Upravljavec je <strong>${p.legalName}</strong> (${p.shortName}), ${p.street}, ${p.postalCode} ${p.city}, ${p.country}, OIB ${p.oib}. Za vprašanja o zasebnosti in uveljavljanje pravic: <a href="mailto:${p.email}">${p.email}</a> ali po telefonu <a href="${p.phoneHref}">${p.phone}</a>. Vsi podatki o podjetju: <a href="${p.legalHref}">Podatki o podjetju</a>.</p>
    <h2>2. Podatki, ki jih obdelujemo</h2>
    <p>Spletna stran nima vgrajenega kontaktnega obrazca ali novičnika ter ne uporablja analitičnih ali trženjskih kod. Slike in besedilni viri se strežejo lokalno.</p>
    <p>Gumb za klic odpre telefonsko aplikacijo na vaši napravi. Spletna stran sama klica ne snema. Če nas kontaktirate po telefonu, prek Instagrama ali Facebooka, nam lahko posredujete svoje podatke.</p>
    <p>Ko nas pokličete ali pošljete e-pošto, obdelujemo podatke, ki nam jih sami posredujete (ime, kontakt, opis povpraševanja), da odgovorimo na povpraševanje in se dogovorimo o storitvi (člen 6(1)(b) in (f) GDPR). Podatke hranimo, dokler je to potrebno za obravnavo povpraševanja ter za izpolnitev pogodb in zakonskih obveznosti (npr. računovodske in davčne evidence). Podatke iz pisnih pritožb obdelujemo zaradi izpolnitve zakonske obveznosti (člen 6(1)(c) GDPR) in jih hranimo najmanj eno leto. Naš e-poštni predal zagotavlja Google (Gmail), ki v tem primeru deluje kot obdelovalec.</p>
    <h2>3. Strežniški dnevniki in zaščita pred zlorabo</h2>
    <p>Ob vsakem obisku strežnik in/ali ponudnik CDN samodejno beleži tehnične podatke (naslov IP, čas zahteve, zahtevana stran, brskalnik). Namen je varnost spletne strani, zaščita pred napadi (DDoS) in omejevanje čezmernega števila zahtev; pravna podlaga je zakoniti interes (člen 6(1)(f) GDPR). Dnevniki se hranijo največ 30 dni, razen če je za preiskavo varnostnega incidenta potrebno daljše hranjenje. <em>[Potrditi dejanskega ponudnika gostovanja/CDN in obdobje hrambe.]</em></p>
    <h2>4. Piškotki</h2>
    <p>Ta spletna stran ne nastavlja piškotkov za sledenje, analitiko ali oglaševanje. V lokalni pomnilnik brskalnika (localStorage) se zapišeta le vaša odločitev o neobveznih piškotkih in čas odločitve; to je potrebno za pomnjenje vaše izbire in se ne pošilja strežniku. Odločitev lahko kadar koli spremenite prek povezave »Nastavitve piškotkov«. Neobvezne piškotke bomo vklopili izključno z vašo predhodno privolitvijo.</p>
    <h2>5. Instagram in Facebook</h2>
    <p>Gumba za Instagram (<a href="${p.ig}" target="_blank" rel="noopener noreferrer">@istra_instal</a>) in Facebook (<a href="${p.fb}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) sta navadni povezavi; ne nalagata skript ali vtičnikov teh storitev. Šele s klikom odprete zunanjo storitev (Meta), za katero veljajo njena pravila o zasebnosti.</p>
    <h2>6. Vaše pravice</h2>
    <p>Glede na vrsto in pravno podlago obdelave imate lahko pravico do dostopa, popravka, izbrisa, omejitve obdelave, ugovora in prenosljivosti podatkov.</p>
    <p>Zahteve pošljite na <a href="mailto:${p.email}">${p.email}</a>; odgovorimo brez nepotrebnega odlašanja, najpozneje v enem mesecu. Če obdelava temelji na vaši privolitvi (neobvezni piškotki), jo lahko kadar koli prekličete prek »Nastavitve piškotkov«.</p>
    <p>Imate pravico do pritožbe pri hrvaški Agenciji za varstvo osebnih podatkov (<a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">AZOP</a>) ali pri nadzornem organu v državi članici vašega običajnega prebivališča, kraja dela ali kraja domnevne kršitve.</p>`,
  services: {
    'visinski-radovi': { slug: 'visinska-dela', name: 'Višinska dela',
      lead: 'Delamo na višini s košaro dvižne ploščadi, na mestih, do katerih z lestvijo ni mogoče varno priti.',
      items: ['Dela na fasadah in zunanjih stenah', 'Dela na strehah in napuščih', 'Montaža zunanjih enot in inštalacij na višini', 'Dostop do težko dostopnih mest'] },
    'klima-uredaji': { slug: 'klimatske-naprave', name: 'Klimatske naprave',
      lead: 'Vgradnja in montaža klimatskih naprav za hiše, stanovanja in poslovne prostore, vključno z zunanjimi enotami na višini.',
      items: ['Vgradnja klimatskih naprav', 'Montaža zunanje enote na fasadi ali strehi', 'Zamenjava obstoječih naprav'] },
    'elektroinstalacije': { slug: 'elektroinstalacije', name: 'Elektroinštalacije',
      lead: 'Izvedba in predelava elektroinštalacij v hišah, stanovanjih in poslovnih prostorih.',
      items: ['Nove elektroinštalacije', 'Predelava in dograditev obstoječih inštalacij', 'Priklop naprav in razsvetljave'] },
    'vodoinstalacije': { slug: 'vodovodne-instalacije', name: 'Vodovodne inštalacije',
      lead: 'Izvedba in predelava vodovodnih inštalacij v hišah, stanovanjih in poslovnih prostorih.',
      items: ['Nove vodovodne inštalacije', 'Predelava in popravila obstoječih inštalacij', 'Priklop sanitarne opreme in naprav'] },
    'podno-grijanje': { slug: 'talno-ogrevanje', name: 'Talno ogrevanje',
      lead: 'Vgradnja talnega ogrevanja v novogradnjah in pri adaptacijah.',
      items: ['Vgradnja sistemov talnega ogrevanja', 'Talno ogrevanje v novogradnjah in pri adaptacijah', 'Priklop na obstoječi ogrevalni sistem'] },
  },
  // name = imenovalnik, loc = mestnik (za "v ...")
  areas: [
    { name: 'Poreč', loc: 'Poreču' }, { name: 'Novigrad', loc: 'Novigradu' }, { name: 'Vižinada', loc: 'Vižinadi' },
    { name: 'Vrsar', loc: 'Vrsarju' }, { name: 'Tar-Vabriga', loc: 'Taru-Vabrigi' }, { name: 'Višnjan', loc: 'Višnjanu' },
    { name: 'Motovun', loc: 'Motovunu' }, { name: 'Buje', loc: 'Bujah' }, { name: 'Umag', loc: 'Umagu' },
  ],
};
