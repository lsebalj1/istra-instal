// Italiano
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a.at(-1));
export default {
  lang: 'it', htmlLang: 'it', locale: 'it_IT', label: 'Italiano', short: 'IT',
  paths: { home: 'it/', area: 'it/zona-di-lavoro/', legal: 'it/note-legali/', complaints: 'it/reclami/', privacy: 'it/privacy/', svc: 'it/servizi/' },
  list,
  inList: (areas) => 'a ' + list(areas.map((a) => a.name)),
  names: (areas) => list(areas.map((a) => a.name)),
  brandAria: 'Istra Instal',
  h1: ['LAVORI', 'IN QUOTA'],
  heroLead: 'ISTRA INSTAL d.o.o. di Visinada — lavori in quota con piattaforma aerea e impianti a Parenzo (Poreč), Cittanova (Novigrad), Umago, Visinada e in tutta l’Istria.',
  heroAria: 'Servizi e contatti Istra Instal',
  contactsAria: 'Chiamateci',
  call: (l) => `Chiama ${l}`,
  wa: { aria: 'Scrivici su WhatsApp (si apre in una nuova scheda)', title: 'WhatsApp' },
  ig: { aria: 'Istra Instal su Instagram (si apre in una nuova scheda)', title: 'Istra Instal su Instagram' },
  fb: { aria: 'Istra Instal su Facebook (si apre in una nuova scheda)', title: 'Istra Instal su Facebook' },
  map: { aria: 'Contorno stilizzato dell’Istria nel colore del logo, con Visinada indicata in modo approssimativo', title: 'Istria · Visinada', desc: 'Contorno dell’Istria con la posizione di Visinada.', label: 'Visinada' },
  sceneAlt: 'Immagine illustrativa di un operaio nel cestello di una piattaforma aerea Istra Instal al lavoro su una casa.',
  nav: { label: 'Navigazione', area: 'Zona di lavoro', home: 'Pagina iniziale' },
  switcher: 'Lingua',
  footer: { nav: 'Informazioni a piè di pagina', area: 'Zona di lavoro', company: 'Dati societari', complaints: 'Reclami', privacy: 'Privacy e cookie', cookies: 'Impostazioni cookie', madeBy: 'Made by' },
  cookie: {
    title: 'Cookie',
    text: 'Questo sito attualmente non utilizza cookie di tracciamento né pubblicitari. Memorizziamo soltanto la vostra scelta nel browser. Attiveremo i cookie facoltativi (analisi, marketing) solo con il vostro consenso.',
    more: 'Maggiori informazioni', no: 'Rifiuta i facoltativi', yes: 'Accetta i facoltativi',
  },
  crumbHome: 'Home',
  svc: {
    what: 'Cosa facciamo', where: 'Dove lavoriamo', others: 'Altri servizi', contact: 'Contatti', callUs: 'Chiamateci per informazioni e accordi:',
    h1: (name, ins) => `${name} ${ins}`,
    based: (ins) => `Abbiamo sede a Visinada e lavoriamo ${ins} e dintorni, in Istria.`,
  },
  area: {
    h1: (names) => `Zona di lavoro: ${names} e dintorni`,
    lead: 'Istra Instal, con sede a Visinada, opera nell’Istria centrale e occidentale. Di seguito una panoramica dei servizi per località.',
    in: (a) => `A ${a.name}`,
  },
  meta: {
    home: { title: 'Istra Instal — Lavori in quota', desc: (p) => `Istra Instal — lavori in quota, climatizzatori, impianti elettrici, impianti idraulici e riscaldamento a pavimento in Istria. Telefono: ${p[0]} o ${p[1]}.` },
    svcTitle: (name, names) => `${name} ${names} | Istra Instal`,
    svcDesc: (name, ins, phone) => `${name} ${ins} e dintorni. Istra Instal, Visinada. Telefono: ${phone}.`,
    areaTitle: (names) => `Zona di lavoro: ${names} e dintorni | Istra Instal`,
    areaDesc: (ins) => `Istra Instal, con sede a Visinada, opera ${ins} e dintorni: lavori in quota, climatizzatori, impianti elettrici, impianti idraulici e riscaldamento a pavimento.`,
    legalTitle: 'Dati societari | Istra Instal',
    legalDesc: (c) => `${c.shortName}, ${c.street}, ${c.postalCode} ${c.city}. OIB ${c.oib}, MBS ${c.mbs}, ${c.court}.`,
    complaintsTitle: 'Reclami dei consumatori | Istra Instal',
    complaintsDesc: (c) => `Come presentare un reclamo scritto a ${c.shortName}: via e-mail o per posta. Rispondiamo per iscritto entro 15 giorni.`,
    privacyTitle: 'Privacy e cookie | Istra Instal',
  },
  company: { country: 'Croazia', court: 'Tribunale commerciale di Pisino (Pazin)', capital: '2.654,46 EUR, interamente versato', formNote: 'd.o.o. è la forma giuridica croata della società a responsabilità limitata (S.r.l.).' },
  legal: {
    h1: 'Dati societari',
    rows: { name: 'Ragione sociale', short: 'Denominazione abbreviata', seat: 'Sede legale', oib: 'OIB (numero di identificazione fiscale)', mbs: 'MBS (numero di registro del tribunale)', court: 'Tribunale di registrazione', director: 'Direttore', capital: 'Capitale sociale', iban: 'IBAN', bank: 'Banca', email: 'E-mail', phone: 'Telefono' },
    note: (h) => `Potete presentare un reclamo scritto seguendo le istruzioni nella pagina <a href="${h.complaints}">Reclami</a>. Informativa sul trattamento dei dati personali: <a href="${h.privacy}">Privacy e cookie</a>.`,
  },
  complaints: {
    h1: 'Reclami dei consumatori',
    lead: 'Se non siete soddisfatti del nostro servizio, potete presentarci un reclamo scritto.',
    howH: 'Come presentare un reclamo',
    byEmail: 'Via e-mail', byPost: 'Per posta',
    inPerson: (phone) => `Di persona presso i nostri locali commerciali, previo appuntamento telefonico al ${phone}`,
    contentH: 'Cosa deve contenere il reclamo',
    contentItems: ['Nome e cognome e recapito (indirizzo o e-mail) per la risposta', 'Descrizione del servizio e del problema, con data e numero di fattura o di preventivo, se disponibili', 'Cosa richiedete (ad es. rettifica, riparazione, rimborso)'],
    procH: 'La nostra procedura',
    procP: 'Risponderemo al vostro reclamo per iscritto entro 15 giorni dal ricevimento, dichiarando chiaramente se ne riconosciamo la fondatezza. Teniamo un registro dei reclami in conformità alla legge croata sulla tutela dei consumatori (Zakon o zaštiti potrošača).',
    unH: 'Se non risolviamo la controversia',
    unP: (ec, gov) => `Il consumatore può avviare un procedimento dinanzi a un organismo autorizzato di risoluzione alternativa delle controversie (ADR). L’elenco degli organismi è pubblicato dalla Commissione europea: ${ec}. Maggiori informazioni sui diritti dei consumatori e sulla risoluzione delle controversie (portale del governo croato, in croato): ${gov}.`,
    dataH: 'Dati personali',
    dataP: (priv) => `Trattiamo i dati contenuti nel reclamo esclusivamente per gestirlo e per adempiere a obblighi di legge. Maggiori informazioni nell’<a href="${priv}">informativa sulla privacy</a>.`,
    companyLine: (a) => `Dati societari: ${a}.`,
  },
  privacyH1: 'Privacy e cookie',
  privacy: (p) => `
    <p class="date">Ultimo aggiornamento: 30 novembre 2026</p>
    <p class="notice"><strong>Nota.</strong> Il fornitore di hosting/CDN e il periodo di conservazione dei log del server devono essere confermati al momento della pubblicazione del sito.</p>
    <h2>1. Chi è il titolare del trattamento?</h2>
    <p>Il titolare del trattamento è <strong>${p.legalName}</strong> (${p.shortName}), ${p.street}, ${p.postalCode} ${p.city}, ${p.country}, OIB ${p.oib}. Per domande sulla privacy e per esercitare i vostri diritti: <a href="mailto:${p.email}">${p.email}</a> o per telefono <a href="${p.phoneHref}">${p.phone}</a>. Tutti i dati societari: <a href="${p.legalHref}">Dati societari</a>.</p>
    <h2>2. Dati che trattiamo</h2>
    <p>Questo sito non dispone di un modulo di contatto integrato né di newsletter e non utilizza codici di analisi o di marketing. Le immagini e le risorse testuali sono fornite localmente.</p>
    <p>Il pulsante di chiamata apre l’app telefono sul vostro dispositivo. Il sito stesso non registra la chiamata. Se ci contattate per telefono, tramite Instagram o Facebook, potreste comunicarci i vostri dati.</p>
    <p>Quando ci telefonate o ci inviate un’e-mail, trattiamo i dati che ci fornite voi stessi (nome, recapiti, descrizione della richiesta) per rispondere alla richiesta e concordare il servizio (art. 6, par. 1, lett. b) e f) GDPR). Conserviamo i dati per il tempo necessario a gestire la richiesta e ad adempiere a contratti e obblighi di legge (ad es. scritture contabili e fiscali). Trattiamo i dati dei reclami scritti per adempiere a un obbligo legale (art. 6, par. 1, lett. c) GDPR) e li conserviamo per almeno un anno. La nostra casella di posta elettronica è fornita da Google (Gmail), che in questo caso agisce in qualità di responsabile del trattamento.</p>
    <h2>3. Log del server e protezione da abusi</h2>
    <p>A ogni visita il server e/o il fornitore di CDN registra automaticamente dati tecnici (indirizzo IP, ora della richiesta, pagina richiesta, browser). La finalità è la sicurezza del sito, la protezione da attacchi (DDoS) e la limitazione di un numero eccessivo di richieste; la base giuridica è il legittimo interesse (art. 6, par. 1, lett. f) GDPR). I log sono conservati per un massimo di 30 giorni, salvo che sia necessaria una conservazione più lunga per indagare su un incidente di sicurezza. <em>[Da confermare: effettivo fornitore di hosting/CDN e periodo di conservazione.]</em></p>
    <h2>4. Cookie</h2>
    <p>Questo sito non imposta cookie di tracciamento, analisi o pubblicità. Nella memoria locale del browser (localStorage) vengono salvati soltanto la vostra scelta sui cookie facoltativi e l’ora della scelta; ciò è necessario per ricordare la vostra decisione e non viene inviato al server. Potete modificare la scelta in qualsiasi momento tramite il link «Impostazioni cookie». Attiveremo i cookie facoltativi esclusivamente con il vostro consenso preventivo.</p>
    <h2>5. Instagram e Facebook</h2>
    <p>I pulsanti per Instagram (<a href="${p.ig}" target="_blank" rel="noopener noreferrer">@istra_instal</a>) e Facebook (<a href="${p.fb}" target="_blank" rel="noopener noreferrer">Istra Instal</a>) sono semplici link; non caricano script né plug-in di tali servizi. Solo cliccando aprite un servizio esterno (Meta), al quale si applica la relativa informativa sulla privacy.</p>
    <h2>6. I vostri diritti</h2>
    <p>A seconda del tipo di trattamento e della sua base giuridica, potreste avere il diritto di accesso, rettifica, cancellazione, limitazione del trattamento, opposizione e portabilità dei dati.</p>
    <p>Inviate le richieste a <a href="mailto:${p.email}">${p.email}</a>; rispondiamo senza ingiustificato ritardo e al più tardi entro un mese. Se il trattamento si basa sul vostro consenso (cookie facoltativi), potete revocarlo in qualsiasi momento tramite «Impostazioni cookie».</p>
    <p>Avete il diritto di proporre reclamo all’Agenzia croata per la protezione dei dati personali (<a href="https://azop.hr/" target="_blank" rel="noopener noreferrer">AZOP</a>) o all’autorità di controllo dello Stato membro in cui risiedete abitualmente, in cui lavorate o in cui si è verificata la presunta violazione.</p>`,
  services: {
    'visinski-radovi': { slug: 'lavori-in-quota', name: 'Lavori in quota',
      lead: 'Lavoriamo in quota con il cestello di una piattaforma aerea, in punti che non si possono raggiungere in sicurezza con una scala.',
      items: ['Lavori su facciate e pareti esterne', 'Lavori su tetti e gronde', 'Montaggio di unità esterne e impianti in quota', 'Accesso a punti difficili da raggiungere'] },
    'klima-uredaji': { slug: 'climatizzatori', name: 'Climatizzatori',
      lead: 'Installazione e montaggio di climatizzatori per case, appartamenti e locali commerciali, comprese le unità esterne in quota.',
      items: ['Installazione di climatizzatori', 'Montaggio dell’unità esterna su facciata o tetto', 'Sostituzione di apparecchi esistenti'] },
    'elektroinstalacije': { slug: 'impianti-elettrici', name: 'Impianti elettrici',
      lead: 'Realizzazione e modifica di impianti elettrici in case, appartamenti e locali commerciali.',
      items: ['Nuovi impianti elettrici', 'Modifica e ampliamento di impianti esistenti', 'Collegamento di apparecchi e illuminazione'] },
    'vodoinstalacije': { slug: 'impianti-idraulici', name: 'Impianti idraulici',
      lead: 'Realizzazione e modifica di impianti idraulici in case, appartamenti e locali commerciali.',
      items: ['Nuovi impianti idraulici', 'Modifica e riparazione di impianti esistenti', 'Allacciamento di sanitari e apparecchi'] },
    'podno-grijanje': { slug: 'riscaldamento-a-pavimento', name: 'Riscaldamento a pavimento',
      lead: 'Installazione di riscaldamento a pavimento in nuove costruzioni e ristrutturazioni.',
      items: ['Installazione di sistemi di riscaldamento a pavimento', 'Riscaldamento a pavimento in nuove costruzioni e ristrutturazioni', 'Collegamento a un impianto di riscaldamento esistente'] },
  },
  // name = nome italiano (bilingue in Istria); label prikazuje i hrvatski naziv
  areas: [
    { name: 'Parenzo', label: 'Parenzo (Poreč)' }, { name: 'Cittanova', label: 'Cittanova (Novigrad)' }, { name: 'Visinada', label: 'Visinada (Vižinada)' },
    { name: 'Orsera', label: 'Orsera (Vrsar)' }, { name: 'Torre-Abrega', label: 'Torre-Abrega (Tar-Vabriga)' }, { name: 'Visignano', label: 'Visignano (Višnjan)' },
    { name: 'Montona', label: 'Montona (Motovun)' }, { name: 'Buie', label: 'Buie (Buje)' }, { name: 'Umago', label: 'Umago (Umag)' },
  ],
};
