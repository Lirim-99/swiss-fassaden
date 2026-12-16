// All site content, in Serbian (sr, default) and German (de).
// Edit texts here, then run:  node website-src/build.js
// Anything in [square brackets] is a placeholder that still needs the real value.

exports.company = {
  name: 'Swiss Fassaden Systeme GmbH',
  short: 'Swiss Fassaden',
  phone: '+41 79 512 19 84',
  phoneHref: '+41795121984',
  wa: '41795121984',
  email: 'info@swiss-fassaden.ch',
  domain: 'https://www.swiss-fassaden.ch',
  address: '[Strasse Nr., PLZ Ort]',
  uid: 'CHE-[xxx.xxx.xxx]',
  manager: '[Vorname Nachname]',
};

// Serbian company (APR registration of 25.09.2026)
exports.companyRS = {
  name: 'SWISS FASSADE GIPSARSKI I MOLERSKI RADOVI DOO BEOGRAD-STARI GRAD',
  short: 'Swiss Fassade d.o.o. Beograd',
  street: 'Dunavski kej 48', zip: '11000', city: 'Beograd (Stari grad)',
  mb: '22335235', pib: '115979138',
  director: 'Midhad Muhović',
  activity: { sr: '4331, malterisanje', de: '4331, Verputzarbeiten' },
  founded: '2026',
};

// URL of every page in each language. Serbian lives at the site root (default language).
exports.routes = {
  home:     { sr: '/',          de: '/de/' },
  services: { sr: '/usluge/',   de: '/de/leistungen/' },
  refs:     { sr: '/reference/', de: '/de/referenzen/' },
  about:    { sr: '/o-nama/',   de: '/de/ueber-uns/' },
  contact:  { sr: '/kontakt/',  de: '/de/kontakt/' },
  legal:    { sr: '/impresum/', de: '/de/impressum/' },
};
exports.refRoute = (slug, lang) => (lang === 'sr' ? '/reference/' : '/de/referenzen/') + slug + '/';

exports.ui = {
  sr: {
    htmlLang: 'sr-Latn', nav: { home: 'Početna', services: 'Usluge', refs: 'Reference', about: 'O nama', contact: 'Kontakt' },
    quote: 'Zatražite ponudu', area: 'Švajcarska i Srbija', tagline: 'FASADE · MALTER · IZOLACIJA',
    footerAbout: 'Specijalizovana firma za fasade, termoizolaciju i malterske radove. Radimo u Švajcarskoj, a od 2026. primamo projekte i u Srbiji, sa kancelarijom u Beogradu.',
    fServices: 'Usluge', fCompany: 'Firma', fContact: 'Kontakt', legal: 'Impresum i privatnost', rights: 'Sva prava zadržana.',
    menu: 'Meni', all: 'Sve', back: '← Sve reference', prev: '← Prethodni', next: 'Sledeći →',
    place: 'Lokacija', country: 'Zemlja', type: 'Vrsta objekta', work: 'Izvedeni radovi', photos: 'fotografija', viewRef: 'Pogledaj projekat',
    seeAll: 'Sve reference →', call: 'Pozovite', write: 'Pišite nam', waMsg: 'Zdravo, zanima me ponuda za fasadu.',
    cats: { new: 'Novogradnja', reno: 'Renoviranje', public: 'Javni objekti', mixed: 'Razno' },
  },
  de: {
    htmlLang: 'de-CH', nav: { home: 'Start', services: 'Leistungen', refs: 'Referenzen', about: 'Über uns', contact: 'Kontakt' },
    quote: 'Offerte anfragen', area: 'Schweiz und Serbien', tagline: 'FASSADEN · PUTZ · DÄMMUNG',
    footerAbout: 'Ihr Fachbetrieb für Fassaden, Aussenwärmedämmung und Verputzarbeiten. Tätig in der Schweiz, seit 2026 auch mit Büro in Belgrad für Aufträge in Serbien.',
    fServices: 'Leistungen', fCompany: 'Firma', fContact: 'Kontakt', legal: 'Impressum & Datenschutz', rights: 'Alle Rechte vorbehalten.',
    menu: 'Menü', all: 'Alle', back: '← Alle Referenzen', prev: '← Vorheriges', next: 'Nächstes →',
    place: 'Ort', country: 'Land', type: 'Objekt', work: 'Ausgeführte Arbeiten', photos: 'Fotos', viewRef: 'Projekt ansehen',
    seeAll: 'Alle Referenzen →', call: 'Anrufen', write: 'Schreiben Sie uns', waMsg: 'Grüezi, ich interessiere mich für eine Offerte für meine Fassade.',
    cats: { new: 'Neubau', reno: 'Umbau & Sanierung', public: 'Öffentliche Bauten', mixed: 'Diverse' },
  },
};

// Reference projects. imgs = photo numbers in website/img/<slug>/ (screenshots and selfies left out).
exports.projects = [
  { slug: 'buelach', dir: 'bulach', cat: 'new', year: '2026', imgs: [1,2,3,4,5,6,7,8], cover: 1,
    title: { sr: 'Novogradnja u Bülachu', de: 'Neubau in Bülach' }, place: 'Bülach ZH',
    type: { sr: 'Stambeni objekat', de: 'Wohnbau' },
    work: { sr: 'Termoizolacija fasade (kompakt fasada), armirajući sloj i završni malter', de: 'Aussenwärmedämmung (Kompaktfassade), Armierung und Deckputz' },
    text: { sr: 'Kompletna fasada za novi stambeni objekat u Bülachu: od postavljanja izolacionih ploča, preko armirajućeg sloja, do završnog malternog sloja. Fotografije prikazuju objekat tokom izvođenja i izolacioni materijal koji smo ugradili.',
            de: 'Komplette Fassade für einen neuen Wohnbau in Bülach: vom Verlegen der Dämmplatten über die Armierungsschicht bis zum Deckputz. Die Bilder zeigen das Objekt während der Ausführung sowie das verbaute Dämmmaterial.' } },
  { slug: 'rapperswil-jona', dir: 'rapperswil-jona', cat: 'new', imgs: [3,2,4,6,7,8,9], cover: 3,
    title: { sr: 'Novogradnja u Rapperswil-Joni', de: 'Neubau in Rapperswil-Jona' }, place: 'Rapperswil-Jona SG',
    type: { sr: 'Višeporodična stambena zgrada', de: 'Mehrfamilienhaus' },
    work: { sr: 'Fasadni radovi na novogradnji', de: 'Fassadenarbeiten im Neubau' },
    text: { sr: 'Višespratna stambena zgrada u kantonu St. Gallen. Izveli smo fasadne radove na celom objektu: čiste linije, ravne površine i precizni detalji oko prozora i balkona.',
            de: 'Mehrgeschossiges Wohngebäude im Kanton St. Gallen. Wir haben die Fassadenarbeiten am ganzen Objekt ausgeführt: klare Linien, ebene Flächen und saubere Details an Fenstern und Balkonen.' } },
  { slug: 'herrliberg', dir: 'herrliberg', cat: 'public', imgs: [1,2,3], cover: 1,
    title: { sr: 'Škola u Herrlibergu', de: 'Schulhaus Herrliberg' }, place: 'Herrliberg ZH',
    type: { sr: 'Školska zgrada', de: 'Schulhaus' },
    work: { sr: 'Fasadni radovi na javnom objektu', de: 'Fassadenarbeiten an einem öffentlichen Bau' },
    text: { sr: 'Fasada školske zgrade u Herrlibergu. Kod javnih objekata posebno pazimo na bezbednost, red na gradilištu i poštovanje rokova.',
            de: 'Fassade eines Schulhauses in Herrliberg. Bei öffentlichen Bauten achten wir besonders auf Sicherheit, Ordnung auf der Baustelle und die Einhaltung der Termine.' } },
  { slug: 'duebendorf', dir: 'duebendorf', cat: 'reno', imgs: [1,2,3,4,5], cover: 2,
    title: { sr: 'Renoviranje u Dübendorfu', de: 'Umbau in Dübendorf' }, place: 'Dübendorf ZH',
    type: { sr: 'Stambena zgrada', de: 'Wohngebäude' },
    work: { sr: 'Sanacija i obnova fasade', de: 'Fassadensanierung im Umbau' },
    text: { sr: 'Renoviranje postojećeg objekta u Dübendorfu. Stara fasada je pripremljena, sanirana i dobila novi završni sloj. Objekat izgleda kao nov i bolje je zaštićen od vremenskih uslova.',
            de: 'Umbau eines bestehenden Gebäudes in Dübendorf. Die alte Fassade wurde vorbereitet, saniert und neu verputzt. Das Objekt wirkt wie neu und ist besser vor der Witterung geschützt.' } },
  { slug: 'birmensdorf', dir: 'birmensdorf', cat: 'new', imgs: [4,1,3,5], cover: 4,
    title: { sr: 'Novogradnja u Birmensdorfu', de: 'Neubau in Birmensdorf' }, place: 'Birmensdorf ZH',
    type: { sr: 'Višeporodična stambena zgrada', de: 'Mehrfamilienhaus' },
    work: { sr: 'Fasadni radovi na novogradnji', de: 'Fassadenarbeiten im Neubau' },
    text: { sr: 'Moderna stambena zgrada sa svetlom fasadom i tamnim potkrovljem. Radovi su izvedeni paralelno sa ostalim zanatima, uz dobru koordinaciju na gradilištu.',
            de: 'Modernes Mehrfamilienhaus mit heller Fassade und dunklem Attikageschoss. Die Arbeiten erfolgten parallel zu den übrigen Gewerken, mit guter Koordination auf der Baustelle.' } },
  { slug: 'rueti', dir: 'rueti', cat: 'new', imgs: [3,1,2,4,5,6,7], cover: 3,
    title: { sr: 'Stambena zgrada u Rütiju', de: 'Mehrfamilienhaus in Rüti' }, place: 'Rüti ZH',
    type: { sr: 'Višeporodična stambena zgrada', de: 'Mehrfamilienhaus' },
    work: { sr: 'Kompletna fasada', de: 'Komplette Fassade' },
    text: { sr: 'Završena fasada višeporodične zgrade u Rütiju: ujednačena bela površina, oštre ivice i čisti spojevi sa balkonima i limarijom.',
            de: 'Fertige Fassade eines Mehrfamilienhauses in Rüti: gleichmässige weisse Fläche, scharfe Kanten und saubere Anschlüsse an Balkone und Spenglerarbeiten.' } },
  { slug: 'einfamilienhaus', dir: 'neubau-1', cat: 'new', imgs: [5,6,7,8,9,1,2,3,4], cover: 5,
    title: { sr: 'Porodična kuća, novogradnja', de: 'Neubau Einfamilienhaus' }, place: '[Ort]',
    type: { sr: 'Porodična kuća', de: 'Einfamilienhaus' },
    work: { sr: 'Fasada od izolacije do završnog sloja', de: 'Fassade von der Dämmung bis zum Deckputz' },
    text: { sr: 'Porodična kuća sa toplim, peščanim tonom fasade. Fotografije prate radove od skele i izolacije do gotove fasade.',
            de: 'Einfamilienhaus mit warmem, sandfarbenem Fassadenton. Die Bilder begleiten die Arbeiten vom Gerüst und der Dämmung bis zur fertigen Fassade.' } },
  { slug: 'neubau-wohnhaus', dir: 'neubau-2', cat: 'new', imgs: [1,2,3,4,5,6,7], cover: 1,
    title: { sr: 'Stambena kuća, novogradnja', de: 'Neubau Wohnhaus' }, place: '[Ort]',
    type: { sr: 'Stambena kuća', de: 'Wohnhaus' },
    work: { sr: 'Fasadni radovi na novogradnji', de: 'Fassadenarbeiten im Neubau' },
    text: { sr: 'Moderna kuća kubične forme. Fasada je izvedena u fazama, uz skelu oko celog objekta, do potpuno gotove bele površine.',
            de: 'Modernes Wohnhaus in kubischer Form. Die Fassade wurde in Etappen am eingerüsteten Objekt ausgeführt, bis zur fertigen, weissen Fläche.' } },
  { slug: 'weitere-objekte', dir: 'objekte', cat: 'mixed', imgs: [4,1,2,3,5,6,7,8,9,10], cover: 4,
    title: { sr: 'Ostali objekti', de: 'Weitere Objekte' }, place: { sr: 'Razne lokacije', de: 'Diverse Orte' },
    type: { sr: 'Stambeni i poslovni objekti', de: 'Wohn- und Geschäftsbauten' },
    work: { sr: 'Fasade, izolacija i malterski radovi', de: 'Fassaden, Dämmung und Verputzarbeiten' },
    text: { sr: 'Izbor drugih objekata na kojima smo radili, od porodičnih kuća do većih stambenih zgrada.',
            de: 'Eine Auswahl weiterer Objekte, an denen wir gearbeitet haben, vom Einfamilienhaus bis zum grösseren Wohnbau.' } },
];

exports.services = [
  { id: 'kompakt', img: 'buelach/6', title: { sr: 'Kompakt fasada i termoizolacija', de: 'Kompaktfassade & Aussenwärmedämmung' },
    short: { sr: 'Izolacioni sistemi (ETICS) koji smanjuju troškove grejanja i štite zid.', de: 'Wärmedämm-Verbundsysteme, die Heizkosten senken und das Mauerwerk schützen.' },
    long: { sr: 'Kompakt fasada je najčešći izolacioni sistem u Švajcarskoj: izolacione ploče se lepe i tiple na zid, preko njih ide armirajući sloj sa mrežicom i na kraju završni malter. Rezultat je toplija kuća zimi, prijatnija leti i fasada koja dugo traje.',
            de: 'Die Kompaktfassade ist das gängigste Dämmsystem in der Schweiz: Dämmplatten werden verklebt und verdübelt, darauf folgen Armierungsschicht mit Gewebe und der Deckputz. Das Ergebnis: ein wärmeres Haus im Winter, ein angenehmeres im Sommer und eine langlebige Fassade.' },
    items: { sr: ['EPS, mineralna vuna i drvena vlakna', 'Lepljenje i tiplovanje ploča', 'Armirajući sloj sa mrežicom', 'Detalji oko prozora i vrata', 'Sokl i zaštita od prskanja', 'Završni malter po izboru'],
             de: ['EPS, Mineralwolle und Holzfaser', 'Verkleben und Verdübeln', 'Armierung mit Gewebe', 'Anschlüsse an Fenster und Türen', 'Sockel und Spritzwasserbereich', 'Deckputz nach Wahl'] } },
  { id: 'putz', img: 'einfamilienhaus/5', title: { sr: 'Fasadni malteri', de: 'Fassadenputz' },
    short: { sr: 'Grundputz i završni malteri: mineralni, silikatni i silikonski.', de: 'Grund- und Deckputze: mineralisch, Silikat und Silikon.' },
    long: { sr: 'Završni sloj određuje izgled i otpornost fasade. Savetujemo vas oko strukture, zrna i boje, i nanosimo malter ravnomerno, bez tragova nastavaka.',
            de: 'Der Deckputz bestimmt Aussehen und Widerstandsfähigkeit der Fassade. Wir beraten Sie zu Struktur, Korn und Farbe und tragen den Putz gleichmässig und ansatzfrei auf.' },
    items: { sr: ['Grundputz', 'Abrieb i Kratzputz', 'Mineralni malter', 'Silikatni malter', 'Silikonski malter', 'Dekorativne strukture'],
             de: ['Grundputz', 'Abrieb und Kratzputz', 'Mineralputz', 'Silikatputz', 'Silikonharzputz', 'Strukturputze'] } },
  { id: 'sanierung', img: 'duebendorf/2', title: { sr: 'Sanacija i renoviranje fasada', de: 'Fassadensanierung & Umbau' },
    short: { sr: 'Pukotine, vlaga i dotrajali malter? Fasadu vraćamo u odlično stanje.', de: 'Risse, Feuchtigkeit und alter Putz? Wir bringen Ihre Fassade wieder in Bestform.' },
    long: { sr: 'Pre svakog renoviranja pregledamo postojeću fasadu i predložimo rešenje: od popravke pukotina i novog završnog sloja do naknadne termoizolacije celog objekta.',
            de: 'Vor jeder Sanierung prüfen wir die bestehende Fassade und schlagen eine passende Lösung vor: von der Rissanierung und dem Neuanstrich bis zur nachträglichen Dämmung des ganzen Gebäudes.' },
    items: { sr: ['Pregled i procena stanja', 'Sanacija pukotina', 'Uklanjanje starog maltera', 'Naknadna izolacija', 'Novi završni sloj', 'Rad na naseljenim objektima'],
             de: ['Zustandsanalyse', 'Rissanierung', 'Entfernen von altem Putz', 'Nachträgliche Dämmung', 'Neuer Deckputz', 'Arbeiten an bewohnten Objekten'] } },
  { id: 'neubau', img: 'rapperswil-jona/4', title: { sr: 'Fasade za novogradnju', de: 'Fassaden im Neubau' },
    short: { sr: 'Pouzdan partner za investitore, arhitekte i generalne izvođače.', de: 'Zuverlässiger Partner für Bauherren, Architekten und Generalunternehmer.' },
    long: { sr: 'Na novogradnjama radimo po planu i u dogovoru sa ostalim zanatima. Od porodičnih kuća do višeporodičnih zgrada i javnih objekata.',
            de: 'Im Neubau arbeiten wir nach Terminplan und in Abstimmung mit den übrigen Gewerken. Vom Einfamilienhaus über das Mehrfamilienhaus bis zum öffentlichen Bau.' },
    items: { sr: ['Porodične kuće', 'Višeporodične zgrade', 'Javni objekti i škole', 'Poslovni objekti', 'Koordinacija sa ostalim zanatima', 'Poštovanje rokova'],
             de: ['Einfamilienhäuser', 'Mehrfamilienhäuser', 'Schulhäuser und öffentliche Bauten', 'Gewerbebauten', 'Koordination mit anderen Gewerken', 'Termintreue'] } },
  { id: 'gipser', img: 'weitere-objekte/5', title: { sr: 'Gipsarski i unutrašnji radovi', de: 'Gipser- & Innenputzarbeiten' },
    short: { sr: 'Unutrašnji malteri i glatke površine spremne za krečenje.', de: 'Innenputze und glatte Oberflächen, bereit für den Maler.' },
    long: { sr: 'Pored fasada izvodimo i unutrašnje malterske i gipsarske radove, za glatke, ravne zidove i plafone.',
            de: 'Neben Fassaden führen wir auch Innenputz- und Gipserarbeiten aus, für glatte, ebene Wände und Decken.' },
    items: { sr: ['Unutrašnji malter', 'Gletovanje', 'Ugaone lajsne i ivice', 'Popravke posle instalacija'],
             de: ['Innenputz', 'Glätten und Spachteln', 'Kantenschutz und Ecken', 'Ausbesserungen nach Installationen'] } },
  { id: 'farbe', img: 'weitere-objekte/3', title: { sr: 'Boja i farbanje fasade', de: 'Farbgestaltung & Anstrich' },
    short: { sr: 'Pravi ton i kvalitetna fasadna boja za dugotrajan izgled.', de: 'Der richtige Farbton und hochwertige Fassadenfarbe für ein langlebiges Erscheinungsbild.' },
    long: { sr: 'Pomažemo vam da izaberete boju koja odgovara objektu i okolini, i fasadu farbamo kvalitetnim, paropropusnim bojama.',
            de: 'Wir helfen Ihnen, einen Farbton zu wählen, der zum Gebäude und zur Umgebung passt, und streichen mit hochwertigen, diffusionsoffenen Fassadenfarben.' },
    items: { sr: ['Savet za izbor boje', 'Priprema podloge', 'Fasadne boje', 'Zaštitni premazi'],
             de: ['Farbberatung', 'Untergrundvorbereitung', 'Fassadenfarben', 'Schutzanstriche'] } },
];

exports.steps = {
  sr: [['Poziv ili poruka', 'Javite nam se telefonom, WhatsApp-om ili e-mailom. Fotografije objekta su dobrodošle.'],
       ['Pregled na licu mesta', 'Dolazimo na objekat, merimo i razgovaramo o vašim željama.'],
       ['Jasna ponuda', 'Dobijate preglednu ponudu sa opisom radova, materijalom i rokom.'],
       ['Izvođenje i predaja', 'Radimo čisto i uredno, a na kraju zajedno pregledamo gotovu fasadu.']],
  de: [['Anruf oder Nachricht', 'Melden Sie sich per Telefon, WhatsApp oder E-Mail. Fotos des Objekts sind willkommen.'],
       ['Besichtigung vor Ort', 'Wir kommen vorbei, nehmen Mass und besprechen Ihre Wünsche.'],
       ['Klare Offerte', 'Sie erhalten eine übersichtliche Offerte mit Leistungsbeschrieb, Material und Termin.'],
       ['Ausführung & Abnahme', 'Wir arbeiten sauber und ordentlich und nehmen die fertige Fassade gemeinsam ab.']],
};

exports.faq = {
  sr: [['Zašto su sve reference iz Švajcarske?', 'Zato što smo ove objekte izveli u Švajcarskoj, gde Swiss Fassaden Systeme GmbH radi, u kantonima Zürich i St. Gallen. U Srbiji smo tek počeli: firmu Swiss Fassade d.o.o. Beograd osnovali smo 2026. i sada primamo prve projekte. Isti tim i iste standarde nudimo klijentima u Srbiji.'],
       ['Gde radite?', 'Do sada u Švajcarskoj, pre svega u kantonima Zürich i St. Gallen. Od 2026. imamo kancelariju u Beogradu i primamo projekte u Srbiji. Za konkretnu lokaciju nas slobodno pitajte.'],
       ['Da li su pregled i ponuda besplatni?', 'Da. Dolazimo na objekat, procenjujemo radove i šaljemo vam ponudu bez ikakve obaveze.'],
       ['Šta je kompakt fasada?', 'To je sistem termoizolacije kod kojeg se izolacione ploče lepe na zid, prekrivaju armirajućim slojem sa mrežicom i završnim malterom. Smanjuje gubitak toplote i štiti zid od vremenskih uslova.'],
       ['Koliko traju radovi na fasadi?', 'Zavisi od veličine objekta, sistema i vremena. Kod porodične kuće to su obično nekoliko nedelja, a tačan rok upisujemo u ponudu.'],
       ['Da li radite i na starim kućama?', 'Da. Saniramo pukotine, menjamo dotrajali malter i radimo naknadnu termoizolaciju postojećih objekata.'],
       ['Kako najbrže dobijam ponudu?', 'Pošaljite nam nekoliko fotografija fasade i približnu veličinu objekta preko WhatsApp-a ili e-maila, ili popunite formular na stranici Kontakt.']],
  de: [['In welchen Regionen sind Sie tätig?', 'Vor allem in den Kantonen Zürich und St. Gallen, zum Beispiel in Bülach, Dübendorf, Birmensdorf, Rüti, Herrliberg und Rapperswil-Jona. Seit 2026 nehmen wir über die Swiss Fassade d.o.o. mit Sitz in Belgrad auch die ersten Aufträge in Serbien an.'],
       ['Sind Besichtigung und Offerte kostenlos?', 'Ja. Wir besichtigen Ihr Objekt, schätzen den Aufwand ein und senden Ihnen eine unverbindliche Offerte.'],
       ['Was ist eine Kompaktfassade?', 'Ein Wärmedämm-Verbundsystem: Dämmplatten werden auf das Mauerwerk geklebt, mit einer Armierung aus Gewebe und einem Deckputz versehen. Es reduziert Wärmeverluste und schützt die Wand vor der Witterung.'],
       ['Wie lange dauern Fassadenarbeiten?', 'Das hängt von Grösse, System und Wetter ab. Bei einem Einfamilienhaus sind es meist einige Wochen. Den genauen Termin halten wir in der Offerte fest.'],
       ['Arbeiten Sie auch an Altbauten?', 'Ja. Wir sanieren Risse, ersetzen alten Putz und dämmen bestehende Gebäude nachträglich.'],
       ['Wie erhalte ich am schnellsten eine Offerte?', 'Senden Sie uns ein paar Fotos der Fassade und die ungefähre Grösse des Gebäudes per WhatsApp oder E-Mail, oder nutzen Sie das Formular auf der Kontaktseite.']],
};

// Founder story (About page "Naša priča" + teaser on the home page)
exports.story = {
  founder: 'Midhad Muhović',
  title: { sr: 'Od Makedonije do Švajcarske, <em>i sada Beograd.</em>', de: 'Von Mazedonien in die Schweiz, <em>und jetzt Belgrad.</em>' },
  role: { sr: 'osnivač i direktor', de: 'Gründer und Geschäftsführer' },
  paras: {
    sr: [
      'Rođen sam u Makedoniji. Sa 16 godina otišao sam u Švajcarsku, sa željom da tamo izgradim svoju budućnost.',
      'Sa 20 godina počeo sam da radim fasade. Brzo sam shvatio da je to posao u kojem se svaka greška vidi, ali i svaki dobro urađen detalj. Švajcarska me je naučila preciznosti, tačnosti i poštovanju dogovora. To su pravila po kojima radim i danas.',
      'Već 19 godina vodim sopstvenu firmu u Švajcarskoj. Za to vreme izveli smo fasade na porodičnim kućama, stambenim zgradama i školama, od Bülacha i Dübendorfa do Rapperswil-Jone.',
      'Sada otvaram firmu i u Beogradu. Želim da isti kvalitet, isti sistemi i isti način rada koje su moji klijenti u Švajcarskoj upoznali budu dostupni i ljudima u Srbiji.',
    ],
    de: [
      'Ich bin in Mazedonien geboren. Mit 16 Jahren bin ich in die Schweiz gekommen, mit dem Wunsch, mir dort eine Zukunft aufzubauen.',
      'Mit 20 habe ich angefangen, Fassaden zu machen. Schnell habe ich gemerkt: In diesem Beruf sieht man jeden Fehler, aber auch jedes gut gemachte Detail. Die Schweiz hat mich Präzision, Pünktlichkeit und Verlässlichkeit gelehrt, und nach diesen Regeln arbeite ich bis heute.',
      'Seit 19 Jahren führe ich meine eigene Firma in der Schweiz. In dieser Zeit haben wir Fassaden an Einfamilienhäusern, Mehrfamilienhäusern und Schulhäusern realisiert, von Bülach und Dübendorf bis Rapperswil-Jona.',
      'Jetzt eröffne ich auch in Belgrad. Ich möchte, dass dieselbe Qualität, dieselben Systeme und dieselbe Arbeitsweise, die meine Kunden in der Schweiz kennen, auch den Menschen in Serbien zur Verfügung stehen.',
    ],
  },
  quote: { sr: '„Fasada je prvi utisak o objektu. Kvalitet je utisak koji ostaje zauvek.“', de: '«Die Fassade ist der erste Eindruck eines Gebäudes. Qualität ist der Eindruck, der für immer bleibt.»' },
  timeline: {
    sr: [['Makedonija', 'Rođen i odrastao u Makedoniji'], ['16 godina', 'Odlazak u Švajcarsku'], ['20 godina', 'Prve fasade'], ['19 godina', 'Sopstvena firma u Švajcarskoj'], ['2026', 'Swiss Fassade d.o.o. u Beogradu']],
    de: [['Mazedonien', 'Geboren und aufgewachsen in Mazedonien'], ['16 Jahre', 'Umzug in die Schweiz'], ['20 Jahre', 'Die ersten Fassaden'], ['19 Jahre', 'Eigene Firma in der Schweiz'], ['2026', 'Swiss Fassade d.o.o. in Belgrad']],
  },
};

// Before / after pairs: photo numbers of the same project (website/img/<dir>/<n>.jpg)
exports.beforeAfter = [
  { slug: 'neubau-wohnhaus', before: 6, after: 1 },
  { slug: 'einfamilienhaus', before: 4, after: 9 },
  { slug: 'buelach', before: 6, after: 3 },
];

// Layers of a compact facade (ETICS), from the wall outwards. Used by the 3D scroll animation.
exports.layers = [
  { id: 'zid', name: { sr: 'Zid', de: 'Mauerwerk' },
    text: { sr: 'Nosivi zid objekta. Prvo proveravamo i čistimo podlogu.', de: 'Das tragende Mauerwerk. Zuerst prüfen und reinigen wir den Untergrund.' } },
  { id: 'lepak', name: { sr: 'Lepak', de: 'Klebemörtel' },
    text: { sr: 'Lepak za izolacione ploče, nanet po obodu i u tačkama ili po celoj površini.', de: 'Klebemörtel für die Dämmplatten, im Wulst-Punkt-Verfahren oder vollflächig.' } },
  { id: 'izolacija', name: { sr: 'Izolacija i tiple', de: 'Dämmplatte und Dübel' },
    text: { sr: 'EPS, mineralna vuna ili drvena vlakna. Ploče se dodatno pričvršćuju tiplovima.', de: 'EPS, Mineralwolle oder Holzfaser. Die Platten werden zusätzlich verdübelt.' } },
  { id: 'armatura', name: { sr: 'Armirajući malter', de: 'Armierungsmörtel' },
    text: { sr: 'Prvi sloj maltera preko izolacije, u koji se utiskuje mrežica.', de: 'Die erste Mörtelschicht auf der Dämmung, in die das Gewebe eingebettet wird.' } },
  { id: 'mrezica', name: { sr: 'Armirajuća mrežica', de: 'Armierungsgewebe' },
    text: { sr: 'Staklena mrežica sprečava pukotine i daje fasadi čvrstinu.', de: 'Das Glasfasergewebe verhindert Risse und gibt der Fassade Festigkeit.' } },
  { id: 'zavrsni', name: { sr: 'Završni malter i boja', de: 'Deckputz und Farbe' },
    text: { sr: 'Vidljivi sloj: struktura, boja i zaštita od kiše i sunca.', de: 'Die sichtbare Schicht: Struktur, Farbe und Schutz vor Regen und Sonne.' } },
];

// Switch the special effects on (true) or off (false), then rebuild.
exports.features = {
  layers: true,          // 3D anatomy of a compact facade (home + services)
  cinematicHero: false,  // photo inside the headline + full-screen photo with "19"
  beforeAfter: false,    // before / after slider (home + 3 project pages)
  reveal: false,         // cards fade in while scrolling
  buildHero: true,       // home opening: the house gets its facade while scrolling
  thermal: true,         // thermal camera (services)
  picker: true,          // plaster structure and colour picker (services)
  route: true,           // Zurich to Belgrade map (about)
};
