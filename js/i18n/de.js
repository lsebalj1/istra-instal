// Deutsch
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a.at(-1));
export default {
  lang: 'de', htmlLang: 'de', locale: 'de_DE', label: 'Deutsch', short: 'DE',
  paths: { home: 'de/', area: 'de/einsatzgebiet/', legal: 'de/impressum/', complaints: 'de/beschwerden/', privacy: 'de/datenschutz/', svc: 'de/leistungen/' },
  list,
  inList: (areas) => 'in ' + list(areas.map((a) => a.name)),
  names: (areas) => list(areas.map((a) => a.name)),
  brandAria: 'Istra Instal',
  h1: ['HÖHEN­ARBEITEN', ''],
  heroLead: 'ISTRA INSTAL d.o.o. aus Vižinada — Höhenarbeiten per Hubarbeitsbühne und Installationen in Poreč, Novigrad, Umag, Vižinada und ganz Istrien.',
  heroAria: 'Istra Instal Leistungen und Kontakt',
  contactsAria: 'Rufen Sie uns an',
  call: (l) => `Anrufen: ${l}`,
  wa: { aria: 'Nachricht per WhatsApp senden (öffnet in neuem Tab)', title: 'WhatsApp' },
  ig: { aria: 'Istra Instal auf Instagram (öffnet in neuem Tab)', title: 'Istra Instal auf Instagram' },
  fb: { aria: 'Istra Instal auf Facebook (öffnet in neuem Tab)', title: 'Istra Instal auf Facebook' },
  map: { aria: 'Stilisierte Umrisse Istriens in der Logofarbe, mit ungefähr markiertem Vižinada', title: 'Istrien · Vižinada', desc: 'Umriss Istriens mit der markierten Lage von Vižinada.', label: 'Vižinada' },
  sceneAlt: 'Illustrative Darstellung eines Arbeiters im Korb einer Hubarbeitsbühne von Istra Instal bei Arbeiten an einem Haus.',
  nav: { label: 'Navigation', area: 'Einsatzgebiet', home: 'Startseite' },
  switcher: 'Sprache',
  footer: { nav: 'Informationen im Fußbereich', area: 'Einsatzgebiet', company: 'Impressum', complaints: 'Beschwerden', privacy: 'Datenschutz und Cookies', cookies: 'Cookie-Einstellungen', madeBy: 'Made by' },
  cookie: {
    title: 'Cookies',
    text: 'Diese Website verwendet derzeit keine Cookies zu Tracking- oder Werbezwecken. Wir speichern lediglich Ihre Entscheidung in Ihrem Browser. Optionale Cookies (Analyse, Marketing) aktivieren wir nur mit Ihrer Einwilligung.',
    more: 'Mehr erfahren', no: 'Optionale ablehnen', yes: 'Optionale akzeptieren',
  },
  crumbHome: 'Startseite',
  svc: {
    what: 'Unsere Leistungen', where: 'Wo wir arbeiten', others: 'Weitere Leistungen', contact: 'Kontakt', callUs: 'Rufen Sie uns an für Informationen und Absprachen:',
    h1: (name, ins) => `${name} ${ins}`,
    based: (ins) => `Wir haben unseren Sitz in Vižinada und arbeiten ${ins} sowie in der Umgebung in Istrien.`,
  },
  area: {
    h1: (names) => `Einsatzgebiet: ${names} und Umgebung`,
    lead: 'Istra Instal mit Sitz in Vižinada ist in Zentral- und Westistrien tätig. Unten finden Sie eine Übersicht der Leistungen nach Orten.',
    in: (a) => `In ${a.name}`,
  },
  meta: {
    home: { title: 'Istra Instal — Höhenarbeiten', desc: (p) => `Istra Instal — Höhenarbeiten, Klimaanlagen, Elektroinstallationen, Wasserinstallationen und Fußbodenheizung in Istrien. Rufen Sie an: ${p[0]} oder ${p[1]}.` },
    svcTitle: (name, names) => `${name} ${names} | Istra Instal`,
    svcDesc: (name, ins, phone) => `${name} ${ins} und Umgebung. Istra Instal, Vižinada. Telefon: ${phone}.`,
    areaTitle: (names) => `Einsatzgebiet: ${names} und Umgebung | Istra Instal`,
    areaDesc: (ins) => `Istra Instal aus Vižinada arbeitet ${ins} und Umgebung: Höhenarbeiten, Klimaanlagen, Elektroinstallationen, Wasserinstallationen und Fußbodenheizung.`,
    legalTitle: 'Impressum | Istra Instal',
    legalDesc: (c) => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`,
    complaintsTitle: 'Verbraucherbeschwerden | Istra Instal',
    complaintsDesc: (c) => `So reichen Sie eine schriftliche Beschwerde bei ${c.shortName} ein: per E-Mail oder Post. Wir antworten schriftlich innerhalb von 15 Tagen.`,
    privacyTitle: 'Datenschutz und Cookies | Istra Instal',
  },
  company: { country: 'Kroatien', court: 'Handelsgericht Pazin', capital: '2.654,46 EUR, voll eingezahlt', formNote: 'd.o.o. ist die kroatische Rechtsform einer Gesellschaft mit beschränkter Haftung (GmbH).' },
  legal: {
    h1: 'Impressum',
    rows: { name: 'Firma', short: 'Kurzbezeichnung', seat: 'Sitz', oib: 'OIB (Steuernummer)', mbs: 'MBS (Gerichtsregisternummer)', court: 'Registergericht', director: 'Geschäftsführer', capital: 'Stammkapital', iban: 'IBAN', bank: 'Bank', email: 'E-Mail', phone: 'Telefon' },
    note: (h) => `Eine schriftliche Beschwerde können Sie gemäß den Hinweisen auf der Seite <a href="${h.complaints}">Beschwerden</a> einreichen. Informationen zur Verarbeitung personenbezogener Daten: <a href="${h.privacy}">Datenschutz und Cookies</a>.`,
  },
  complaints: {
    h1: 'Verbraucherbeschwerden',
    lead: 'Wenn Sie mit unserer Leistung nicht zufrieden sind, können Sie bei uns eine schriftliche Beschwerde einreichen.',
    howH: 'So reichen Sie eine Beschwerde ein',
    byEmail: 'Per E-Mail', byPost: 'Per Post',
    inPerson: (phone) => `Persönlich in unseren Geschäftsräumen, nach vorheriger Anmeldung unter der Telefonnummer ${phone}`,
    contentH: 'Was Ihre Beschwerde enthalten sollte',
    contentItems: ['Ihr vollständiger Name und Ihre Kontaktdaten (Adresse oder E-Mail) für unsere Antwort', 'Eine Beschreibung der Leistung und des Problems, mit Datum und Rechnungs- oder Angebotsnummer, falls vorhanden', 'Was Sie verlangen (z. B. Berichtigung, Reparatur, Rückerstattung)'],
    procH: 'Unser Verfahren',
    procP: 'Wir beantworten Ihre Beschwerde schriftlich innerhalb von 15 Tagen nach Eingang und erklären darin klar, ob wir sie als begründet anerkennen. Beschwerden dokumentieren und bewahren wir gemäß dem kroatischen Verbraucherschutzgesetz (Zakon o zaštiti potrošača) auf.',
    unH: 'Wenn wir die Streitigkeit nicht lösen',
    unP: (ec, gov) => `Verbraucher können ein Verfahren vor einer zugelassenen Stelle für alternative Streitbeilegung (AS-Stelle) einleiten. Die Liste der Stellen wird von der Europäischen Kommission veröffentlicht: ${ec}. Mehr zu Verbraucherrechten und Streitbeilegung (kroatisches Regierungsportal, auf Kroatisch): ${gov}.`,
    dataH: 'Personenbezogene Daten',
    dataP: (priv) => `Die Daten aus Ihrer Beschwerde verarbeiten wir ausschließlich zur Bearbeitung der Beschwerde und zur Erfüllung gesetzlicher Pflichten. Mehr in unserer <a href="${priv}">Datenschutzerklärung</a>.`,
    companyLine: (a) => `Unternehmensangaben: ${a}.`,
  },
  privacyH1: 'Datenschutz und Cookies',
  privacy: (p) => `
    <p class="date">Zuletzt geändert: 30. November 2026</p>
    <p class="notice"><strong>Hinweis.</strong> Der Hosting-/CDN-Anbieter und die Aufbewahrungsdauer der Server-Protokolle müssen bei der Veröffentlichung der Website bestätigt werden.</p>
    <h2>1. Wer ist für die Verarbeitung verantwortlich?</h2>
    <p>Verantwortlicher ist <strong>${p.legalName}</strong> (${p.shortName}), ${p.street}, ${p.postalCode} ${p.city}, ${p.country}, OIB ${p.oib}. Bei Fragen zum Datenschutz und zur Ausübung Ihrer Rechte: <a href="mailto:${p.email}">${p.email}</a> oder telefonisch <a href="${p.phoneHref}">${p.phone}</a>. Alle Unternehmensangaben: <a href="${p.legalHref}">Impressum</a>.</p>
    <h2>2. Daten, die wir verarbeiten</h2>
    <p>Diese Website hat kein integriertes Kontaktformular und keinen Newsletter und verwendet weder Analyse- noch Marketing-Code. Bilder und Textressourcen werden lokal ausgeliefert.</p>
    <p>Die Schaltfläche zum Anrufen öffnet die Telefon-App auf Ihrem Gerät. Die Website selbst zeichnet den Anruf nicht auf. Wenn Sie uns telefonisch, über Instagram oder Facebook kontaktieren, teilen Sie uns möglicherweise Ihre Daten mit.</p>
    <p>Wenn Sie uns anrufen oder eine E-Mail senden, verarbeiten wir die Daten, die Sie uns selbst mitteilen (Name, Kontaktdaten, Beschreibung Ihrer Anfrage), um Ihre Anfrage zu beantworten und die Leistung zu vereinbaren (Art. 6 Abs. 1 lit. b und f DSGVO). Wir speichern die Daten so lange, wie es zur Bearbeitung der Anfrage sowie zur Erfüllung von Verträgen und gesetzlichen Pflichten erforderlich ist (z. B. Buchhaltungs- und Steuerunterlagen). Daten aus schriftlichen Beschwerden verarbeiten wir zur Erfüllung einer rechtlichen Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO) und bewahren sie mindestens ein Jahr auf. Unser E-Mail-Postfach wird von Google (Gmail) bereitgestellt, das in diesem Fall als Auftragsverarbeiter tätig ist.</p>
    <h2>3. Server-Protokolle und Schutz vor Missbrauch</h2>
    <p>Bei jedem Besuch erfasst der Server bzw. der CDN-Anbieter automatisch technische Daten (IP-Adresse, Zeitpunkt der Anfrage, aufgerufene Seite, Browser). Zweck sind die Sicherheit der Website, der Schutz vor Angriffen (DDoS) und die Begrenzung übermäßig vieler Anfragen; Rechtsgrundlage ist das berechtigte Interesse (Art. 6 Abs. 1 lit. f DSGVO). Die Protokolle werden höchstens 30 Tage aufbewahrt, es sei denn, eine längere Aufbewahrung ist zur Untersuchung eines Sicherheitsvorfalls erforderlich. <em>[Tatsächlichen Hosting-/CDN-Anbieter und Aufbewahrungsdauer bestätigen.]</em></p>
    <h2>4. Cookies</h2>
    <p>Diese Website setzt keine Cookies für Tracking, Analyse oder Werbung. Im lokalen Speicher des Browsers (localStorage) werden nur Ihre Entscheidung zu optionalen Cookies und der Zeitpunkt der Entscheidung gespeichert; dies ist erforderlich, um Ihre Wahl zu merken, und wird nicht an den Server übermittelt. Sie können Ihre Entscheidung jederzeit über den Link „Cookie-Einstellungen“ ändern. Optionale Cookies aktivieren wir ausschließlich mit Ihrer vorherigen Einwilligung.</p>
    <h2>5. Instagram und Facebook</h2>
    <p>Die Schaltflächen für Instagram (<a href="${p.ig}" target="_blank" rel="noopener noreferrer">@istra_instal</a>) und Facebook (<a href="${p.fb}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) sind einfache Links; sie laden weder Skripte noch Plug-ins dieser Dienste. Erst mit einem Klick öffnen Sie einen externen Dienst (Meta), für den dessen eigene Datenschutzbestimmungen gelten.</p>
    <h2>6. Ihre Rechte</h2>
    <p>Je nach Art und Rechtsgrundlage der Verarbeitung haben Sie möglicherweise das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch und Datenübertragbarkeit.</p>
    <p>Richten Sie Anfragen an <a href="mailto:${p.email}">${p.email}</a>; wir antworten unverzüglich, spätestens innerhalb eines Monats. Beruht die Verarbeitung auf Ihrer Einwilligung (optionale Cookies), können Sie diese jederzeit über „Cookie-Einstellungen“ widerrufen.</p>
    <p>Sie haben das Recht, Beschwerde bei der kroatischen Datenschutzbehörde (<a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">AZOP</a>) oder bei der Aufsichtsbehörde in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes einzulegen.</p>`,
  services: {
    'visinski-radovi': { slug: 'arbeiten-in-der-hoehe', name: 'Höhenarbeiten',
      lead: 'Wir arbeiten in der Höhe mit dem Korb einer Hubarbeitsbühne, an Stellen, die mit einer Leiter nicht sicher erreichbar sind.',
      items: ['Arbeiten an Fassaden und Außenwänden', 'Arbeiten an Dächern und Traufen', 'Montage von Außengeräten und Installationen in der Höhe', 'Zugang zu schwer erreichbaren Stellen'] },
    'klima-uredaji': { slug: 'klimaanlagen', name: 'Klimaanlagen',
      lead: 'Einbau und Montage von Klimaanlagen für Häuser, Wohnungen und Geschäftsräume, einschließlich Außengeräten in der Höhe.',
      items: ['Einbau von Klimaanlagen', 'Montage des Außengeräts an Fassade oder Dach', 'Austausch bestehender Geräte'] },
    'elektroinstalacije': { slug: 'elektroinstallationen', name: 'Elektroinstallationen',
      lead: 'Ausführung und Umbau von Elektroinstallationen in Häusern, Wohnungen und Geschäftsräumen.',
      items: ['Neue Elektroinstallationen', 'Umbau und Erweiterung bestehender Installationen', 'Anschluss von Geräten und Beleuchtung'] },
    'vodoinstalacije': { slug: 'wasserinstallationen', name: 'Wasserinstallationen',
      lead: 'Ausführung und Umbau von Wasserinstallationen in Häusern, Wohnungen und Geschäftsräumen.',
      items: ['Neue Wasserinstallationen', 'Umbau und Reparatur bestehender Installationen', 'Anschluss von Sanitärobjekten und Geräten'] },
    'podno-grijanje': { slug: 'fussbodenheizung', name: 'Fußbodenheizung',
      lead: 'Einbau von Fußbodenheizungen im Neubau und bei Umbauten.',
      items: ['Einbau von Fußbodenheizungssystemen', 'Fußbodenheizung im Neubau und bei Umbauten', 'Anschluss an ein bestehendes Heizsystem'] },
  },
  areas: [
    { name: 'Poreč' }, { name: 'Novigrad' }, { name: 'Vižinada' }, { name: 'Vrsar' }, { name: 'Tar-Vabriga' },
    { name: 'Višnjan' }, { name: 'Motovun' }, { name: 'Buje' }, { name: 'Umag' },
  ],
};
