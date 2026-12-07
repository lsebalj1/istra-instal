// English
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
export default {
  lang: 'en', htmlLang: 'en', locale: 'en_GB', label: 'English', short: 'EN',
  paths: { home: 'en/', area: 'en/service-area/', legal: 'en/legal-notice/', complaints: 'en/complaints/', privacy: 'en/privacy/', svc: 'en/services/' },
  list,
  inList: (areas) => 'in ' + list(areas.map((a) => a.name)),
  names: (areas) => list(areas.map((a) => a.name)),
  brandAria: 'Istra Instal',
  h1: ['WORK', 'AT HEIGHT'],
  heroLead: 'ISTRA INSTAL d.o.o. from Vižinada — aerial lift work at height and installations in Poreč, Novigrad, Umag, Vižinada and across Istria.',
  heroAria: 'Istra Instal services and contact',
  contactsAria: 'Call us',
  call: (l) => `Call ${l}`,
  wa: { aria: 'Message us on WhatsApp (opens in a new tab)', title: 'WhatsApp' },
  ig: { aria: 'Istra Instal on Instagram (opens in a new tab)', title: 'Istra Instal on Instagram' },
  fb: { aria: 'Istra Instal on Facebook (opens in a new tab)', title: 'Istra Instal on Facebook' },
  map: { aria: 'Stylised outline of Istria in the logo colour, with Vižinada approximately marked', title: 'Istria · Vižinada', desc: 'Outline of Istria with the location of Vižinada marked.', label: 'Vižinada' },
  sceneAlt: 'Illustration of a worker in the basket of an Istra Instal aerial lift working on a house.',
  nav: { label: 'Navigation', area: 'Service area', home: 'Home' },
  switcher: 'Language',
  footer: { nav: 'Footer information', area: 'Service area', company: 'Company details', complaints: 'Complaints', privacy: 'Privacy and cookies', cookies: 'Cookie settings', madeBy: 'Made by' },
  cookie: {
    title: 'Cookies',
    text: 'This website currently does not use cookies for tracking or advertising. We only store your choice in your browser. We will enable optional cookies (analytics, marketing) only with your consent.',
    more: 'Learn more', no: 'Reject optional', yes: 'Accept optional',
  },
  crumbHome: 'Home',
  svc: {
    what: 'What we do', where: 'Where we work', others: 'Other services', contact: 'Contact', callUs: 'Call us for information and to discuss your job:',
    h1: (name, ins) => `${name} ${ins}`,
    based: (ins) => `We are based in Vižinada and work ${ins} and the surrounding area of Istria.`,
  },
  area: {
    h1: (names) => `Service area: ${names} and surroundings`,
    lead: 'Istra Instal, based in Vižinada, works in central and western Istria. Below is an overview of our services by location.',
    in: (a) => `In ${a.name}`,
  },
  meta: {
    home: { title: 'Istra Instal — Work at height', desc: (p) => `Istra Instal — work at height, air conditioning, electrical installations, plumbing and underfloor heating in Istria. Call ${p[0]} or ${p[1]}.` },
    svcTitle: (name, names) => `${name} ${names} | Istra Instal`,
    svcDesc: (name, ins, phone) => `${name} ${ins} and the wider area. Istra Instal, Vižinada. Call ${phone}.`,
    areaTitle: (names) => `Service area: ${names} and surroundings | Istra Instal`,
    areaDesc: (ins) => `Istra Instal, based in Vižinada, works ${ins} and the surrounding area: work at height, air conditioning, electrical installations, plumbing and underfloor heating.`,
    legalTitle: 'Company details | Istra Instal',
    legalDesc: (c) => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`,
    complaintsTitle: 'Consumer complaints | Istra Instal',
    complaintsDesc: (c) => `How to submit a written complaint to ${c.shortName}: by e-mail or post. We reply in writing within 15 days.`,
    privacyTitle: 'Privacy and cookies | Istra Instal',
  },
  company: { country: 'Croatia', court: 'Commercial Court in Pazin', capital: 'EUR 2,654.46, fully paid up', formNote: 'd.o.o. is the Croatian form of a limited liability company.' },
  legal: {
    h1: 'Company details',
    rows: { name: 'Company name', short: 'Short name', seat: 'Registered office', oib: 'OIB (tax number)', mbs: 'MBS (court register number)', court: 'Court of registration', director: 'Director', capital: 'Share capital', iban: 'IBAN', bank: 'Bank', email: 'E-mail', phone: 'Phone' },
    note: (h) => `You can submit a written complaint as described on the <a href="${h.complaints}">Complaints</a> page. Information on the processing of personal data: <a href="${h.privacy}">Privacy and cookies</a>.`,
  },
  complaints: {
    h1: 'Consumer complaints',
    lead: 'If you are dissatisfied with our service, you can submit a written complaint to us.',
    howH: 'How to submit a complaint',
    byEmail: 'By e-mail', byPost: 'By post',
    inPerson: (phone) => `In person at our business premises, by prior arrangement by phone on ${phone}`,
    contentH: 'What your complaint should contain',
    contentItems: ['Your full name and contact details (address or e-mail) for our reply', 'A description of the service and the problem, with the date and the invoice or quotation number if you have them', 'What you are asking for (e.g. correction, repair, refund)'],
    procH: 'Our procedure',
    procP: 'We will reply to your complaint in writing within 15 days of receiving it, stating clearly whether we accept that it is justified. We keep a record of complaints in accordance with the Croatian Consumer Protection Act (Zakon o zaštiti potrošača).',
    unH: 'If we cannot resolve the dispute',
    unP: (ec, gov) => `A consumer may initiate proceedings before an authorised alternative dispute resolution (ADR) body. The list of bodies is published by the European Commission: ${ec}. More on consumer rights and dispute resolution (Croatian government portal, in Croatian): ${gov}.`,
    dataH: 'Personal data',
    dataP: (priv) => `We process the data from your complaint solely to resolve it and to meet legal obligations. More in our <a href="${priv}">privacy notice</a>.`,
    companyLine: (a) => `Company details: ${a}.`,
  },
  privacyH1: 'Privacy and cookies',
  privacy: (p) => `
    <p class="date">Last updated: 30 November 2026</p>
    <p class="notice"><strong>Note.</strong> The hosting/CDN provider and the retention period for server logs must be confirmed when the website is published.</p>
    <h2>1. Who is responsible for the processing?</h2>
    <p>The controller is <strong>${p.legalName}</strong> (${p.shortName}), ${p.street}, ${p.postalCode} ${p.city}, ${p.country}, OIB ${p.oib}. For questions about privacy and to exercise your rights: <a href="mailto:${p.email}">${p.email}</a> or by phone <a href="${p.phoneHref}">${p.phone}</a>. All company details: <a href="${p.legalHref}">Company details</a>.</p>
    <h2>2. Data we process</h2>
    <p>This website has no built-in contact form, newsletter, analytics or marketing code. Images and text resources are served locally.</p>
    <p>The call button opens the phone app on your device. The website itself does not record the call. If you contact us by phone, Instagram or Facebook, you may share your data with us.</p>
    <p>When you call us or send an e-mail, we process the data you provide yourself (name, contact details, description of your enquiry) in order to answer your enquiry and agree on the service (Art. 6(1)(b) and (f) GDPR). We keep the data for as long as necessary to handle the enquiry and to fulfil contracts and legal obligations (e.g. accounting and tax records). We process data from written complaints to comply with a legal obligation (Art. 6(1)(c) GDPR) and keep them for at least one year. Our e-mail mailbox is provided by Google (Gmail), which acts as a processor in this case.</p>
    <h2>3. Server logs and protection against abuse</h2>
    <p>On every visit, the server and/or CDN provider automatically records technical data (IP address, time of request, requested page, browser). The purpose is the security of the website, protection against attacks (DDoS) and limiting excessive numbers of requests; the legal basis is legitimate interest (Art. 6(1)(f) GDPR). Logs are kept for a maximum of 30 days, unless longer retention is needed to investigate a security incident. <em>[To be confirmed: actual hosting/CDN provider and retention period.]</em></p>
    <h2>4. Cookies</h2>
    <p>This website does not set cookies for tracking, analytics or advertising. Only your decision on optional cookies and the time of the decision are stored in the browser’s local storage (localStorage); this is necessary to remember your choice and is not sent to the server. You can change your decision at any time via the “Cookie settings” link. We will enable optional cookies only with your prior consent.</p>
    <h2>5. Instagram and Facebook</h2>
    <p>The Instagram (<a href="${p.ig}" target="_blank" rel="noopener noreferrer">@istra_instal</a>) and Facebook (<a href="${p.fb}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) buttons are ordinary links; they do not load those services’ scripts or plug-ins. Only when you click do you open an external service (Meta), to which its own privacy policy applies.</p>
    <h2>6. Your rights</h2>
    <p>Depending on the type of processing and its legal basis, you may have the right of access, rectification, erasure, restriction of processing, objection and data portability.</p>
    <p>Send requests to <a href="mailto:${p.email}">${p.email}</a>; we respond without undue delay and at the latest within one month. If the processing depends on your consent (optional cookies), you can withdraw your consent at any time via “Cookie settings”.</p>
    <p>You have the right to lodge a complaint with the Croatian Personal Data Protection Agency (<a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">AZOP</a>) or with the supervisory authority in the Member State of your habitual residence, place of work or place of the alleged infringement.</p>`,
  services: {
    'visinski-radovi': { slug: 'work-at-height', name: 'Work at height',
      lead: 'We work at height from the basket of an aerial work platform, in places that cannot be reached safely with a ladder.',
      items: ['Work on facades and exterior walls', 'Work on roofs and eaves', 'Installation of outdoor units and fixtures at height', 'Access to hard-to-reach places'] },
    'klima-uredaji': { slug: 'air-conditioning', name: 'Air conditioning',
      lead: 'Installation of air conditioning units for houses, apartments and business premises, including outdoor units at height.',
      items: ['Installation of air conditioners', 'Mounting the outdoor unit on a facade or roof', 'Replacement of existing units'] },
    'elektroinstalacije': { slug: 'electrical-installations', name: 'Electrical installations',
      lead: 'Execution and modification of electrical installations in houses, apartments and business premises.',
      items: ['New electrical installations', 'Modification and extension of existing installations', 'Connecting appliances and lighting'] },
    'vodoinstalacije': { slug: 'plumbing', name: 'Plumbing',
      lead: 'Execution and modification of water supply installations in houses, apartments and business premises.',
      items: ['New water supply installations', 'Modification and repair of existing installations', 'Connecting sanitary fixtures and appliances'] },
    'podno-grijanje': { slug: 'underfloor-heating', name: 'Underfloor heating',
      lead: 'Installation of underfloor heating in new builds and renovations.',
      items: ['Installation of underfloor heating systems', 'Underfloor heating in new builds and renovations', 'Connection to an existing heating system'] },
  },
  areas: [
    { name: 'Poreč' }, { name: 'Novigrad' }, { name: 'Vižinada' }, { name: 'Vrsar' }, { name: 'Tar-Vabriga' },
    { name: 'Višnjan' }, { name: 'Motovun' }, { name: 'Buje' }, { name: 'Umag' },
  ],
};
