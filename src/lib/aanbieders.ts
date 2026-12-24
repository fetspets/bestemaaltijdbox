import { hfData } from './hellofreshCampagne';

export interface KortingsCode {
  code: string | null;
  /** Loopt in een zin mee, bv. `Activeer ${bedrag} →`. */
  bedrag: string;
  /** Compacte weergave voor de badge op /kortingscodes, bv. 'tot €60'. */
  bedragKort: string;
  /** Eenregelige samenvatting van de aanbieding. */
  deal: string;
  /** Kleine lettertjes: geldigheid en beperkingen. */
  voorwaarden: string;
  beschrijving: string;
  /**
   * Zet op true als we niet kunnen garanderen dat de welkomstkorting via onze
   * link toegepast wordt (bv. Marley Spoon: de Adtraction-link geeft een
   * foutmelding over de code). Dan tonen we geen 'automatisch via onze link'.
   */
  nietGegarandeerd?: boolean;
}

export interface Aanbieder {
  slug: string;
  naam: string;
  logo: string;
  /** Merkkleur voor accenten en CTA-knoppen. */
  merkKleur: string;
  tagline: string;
  beschrijving: string;
  uitgebreideReview: {
    intro: string;
    testervaring: string;
    voorWie: string;
    hoeWerktHet: string;
    vergelijking: string;
    eindoordeel: string;
    prijsTabel?: { box: string; normaal: string; korting: string; betaal: string; besparing: string }[];
    /** Overschrijft de standaardzin boven de prijstabel. */
    prijsTabelIntro?: string;
    prijsUitleg?: string;
    nietGeschiktVoor?: string[];
    faq?: { vraag: string; antwoord: string }[];
  };
  ranking: number;
  /** Beschikbaarheid van de box. Alleen 'active' verschijnt in ranglijsten, tabellen en tellingen. */
  status: 'active' | 'discontinued' | 'temporarily_unavailable';
  /** Optionele toelichting bij een niet-actieve status (bv. stopgezet-melding). */
  statusNotitie?: string;
  score: {
    /**
     * Redactioneel eindoordeel — bewust GEEN gemiddelde van de subscores
     * hieronder. Niet "corrigeren" door te middelen; dit cijfer gaat als
     * ratingValue mee in de Review-markup en is een eigen beoordeling.
     */
    totaal: number;
    smaak: number;
    prijsKwaliteit: number;
    flexibiliteit: number;
    duurzaamheid: number;
    gemak: number;
  };
  prijsPerPortie: number;
  prijsPerPortieLabel?: string;
  /** Als een deel van het menu bio is: vervangt "Nee" in de feitentabel. `bio` blijft enkel true bij 100% bio. */
  bioLabel?: string;
  prijsPopulaireBox: number;
  receptenPerWeek: number;
  gratisBezorging: boolean;
  bezorgkosten?: number;
  minPersonen: number;
  maxPersonen: number;
  opzegTermijn: string;
  /**
   * Waar de aanbieder daadwerkelijk levert. Feitelijk gegeven, geen tekst —
   * en doorslaggevend voor de Franstalige site: drie aanbieders leveren niet
   * in Wallonië, waardoor de nuttige ranglijst daar korter is.
   */
  levergebied: 'heel-belgie' | 'vlaanderen-brussel' | 'gedeeltelijk';
  belgisch: boolean;
  vegetarisch: boolean;
  bio: boolean;
  affiliateUrl: string;
  /**
   * Alternatieve affiliate-links voor losse campagnes van dezelfde partner.
   * Aanroepbaar via `/ga/<slug>?c=<sleutel>`; zonder `c` geldt affiliateUrl.
   */
  affiliateCampagnes?: Record<string, string>;
  ctaUrl?: string;
  kortingsCode?: KortingsCode;
  ctaSubtekst?: string;
  ctaTekst?: string;
  ctaTekst2?: string;
  kenmerken: string[];
  pros: string[];
  cons: string[];
  geschiktVoor: string[];
  losBestellenMogelijk: boolean;
  leverdag: boolean;
  tijdstip: boolean;
  besteVoor: string;
  minMaaltijdenPerWeek: number;
  badge?: { label: string; bg: string; color: string };
  seoTitle?: string;
  seoDescription?: string;
}

export const aanbieders: Aanbieder[] = [
  {
    slug: 'hellofresh',
    naam: 'HelloFresh',
    logo: '/logos/hellofresh.png',
    merkKleur: '#1B4332',
    tagline: 'Marktleider in België — sterkste prijs-kwaliteitverhouding',
    beschrijving: 'HelloFresh is een van de populairste maaltijdboxen in België en wereldwijd. Met meer dan 80 recepten per week, levering in heel België en een flexibel abonnement biedt het een uitstekende balans tussen prijs, keuze en gemak.',
    uitgebreideReview: {
      intro: 'HelloFresh is een van de populairste maaltijdboxen in België en dat is niet zonder reden. Uit ons uitgebreid onderzoek en brede gebruikerservaringen blijkt dat weinig andere boxen dezelfde balans bieden tussen prijs, variatie en gebruiksgemak. Of je nu kookt voor 2 of voor een heel gezin — HelloFresh past zich aan.',
      testervaring: 'Op basis van uitgebreide gebruikerservaringen scoort HelloFresh consistent goed op bezorging: gekoeld, goed verpakt en op tijd. De receptkaarten zijn helder met stap-voor-stap instructies en foto\'s. Bereidingstijd ligt tussen 25 en 40 minuten. Gebruikers benadrukken de variatie als grote troef: van Thaise curry tot Belgische waterzooi, van pasta tot wokgerechten — het aanbod is breed en gevarieerd. Klantenservice wordt positief beoordeeld: problemen worden snel opgelost. Terugkerend punt in reviews: er zit wat meer plasticverpakking in dan bij lokale alternatieven.',
      voorWie: 'HelloFresh is een sterke keuze voor koppels, gezinnen en singles die weinig tijd hebben maar toch gevarieerd willen eten. Dankzij de grote receptvariatie (80+) vinden ook kieskeurige eters altijd iets naar hun smaak. Minder geschikt voor wie bewust lokaal of biologisch wil kopen.',
      hoeWerktHet: 'Je stelt je box samen op hellofresh.be: kies het aantal personen (1-6) en het aantal maaltijden per week (2-5; voor 1 persoon minstens 3). Je kiest dan elke week zelf welke recepten je wil uit het aanbod van meer dan 50 recepten, met varianten erbij. Je eerste levering is gratis, daarna betaal je €5,99 bezorgkosten per box. Je kan kiezen uit meerdere bezorgdagen. Pauzeren of opzeggen kan tot de deadline, 3 tot 6 dagen voor je volgende levering.',
      vergelijking: 'Ten opzichte van Foodbag is HelloFresh voordeliger maar gebruikt het minder lokale Belgische ingrediënten. Marley Spoon is vergelijkbaar in prijs maar biedt meer chef-recepten. Voor pure budgetvriendelijkheid wint HelloFresh met korting altijd.',
      eindoordeel: 'HelloFresh verdient zijn #1 positie. De combinatie van prijs, variatie en gemak is moeilijk te evenaren in België. Zeker met de regelmatige welkomstaanbiedingen voor nieuwe klanten is het zeker de moeite waard om te proberen.',
    },
    ranking: 1,
    status: 'active',
    score: { totaal: 8.4, smaak: 8.2, prijsKwaliteit: 8.5, flexibiliteit: 9.0, duurzaamheid: 6.8, gemak: 9.0 },
    prijsPerPortie: 7.92,
    prijsPopulaireBox: 47.50,
    receptenPerWeek: 80,
    gratisBezorging: false,
    bezorgkosten: 5.99,
    minPersonen: 1,
    maxPersonen: 6,
    opzegTermijn: '5 dagen op voorhand',
    levergebied: 'heel-belgie',
    belgisch: false,
    vegetarisch: true,
    bio: false,
    affiliateUrl: 'https://hellofreshfr.sjv.io/c/3156055/3896977/45302',
    kortingsCode: {
      code: null,
      bedrag: 'tot €70 korting',
      bedragKort: 'tot €70',
      deal: 'tot €70 korting op je eerste 3 boxen',
      voorwaarden: 'Nieuwe klanten (of opgezegd > 1 jaar geleden) · €45 + €15 + €10 op je eerste 3 boxen · eerste levering gratis · korting vervalt 56 dagen na je 1e box · wekelijks opzegbaar',
      beschrijving: 'Nieuwe klanten krijgen tot €70 korting op hun eerste 3 boxen: €45 op box 1, €15 op box 2 en €10 op box 3. Korting wordt automatisch toegepast via onze link — geen code nodig.',
    },
    ctaSubtekst: 'tot €70 korting op je eerste 3 boxen — automatisch via onze link',
    kenmerken: ['✓ 1e levering gratis', '✓ Direct opzegbaar', '✓ 80+ recepten/week', '✓ Tot €70 welkomstkorting'],
    pros: ['Ruime receptvariatie (80+ per week)', 'Levert in heel België, ook in Wallonië', 'Flexibel pauzeren en opzeggen', 'Gebruiksvriendelijke app', 'Sterke welkomstdeal: tot €70 korting voor nieuwe klanten'],
    cons: ['Niet 100% Belgische ingrediënten', 'Meer plasticverpakking dan lokale alternatieven', 'Standaardprijs hoger na korting', '€5,99 bezorgkosten per box na je eerste levering, met een toeslag voor sommige tijdsloten en regio\'s'],
    geschiktVoor: ['koppel', 'gezin', 'vegetarisch', 'singles', 'budget'],
    losBestellenMogelijk: false,
    leverdag: true,
    tijdstip: true,
    besteVoor: 'Variatie & prijs',
    minMaaltijdenPerWeek: 2,
    badge: { label: '⭐ Beste keuze', bg: '#E8F5EE', color: '#1B4332' },
  },
  {
    slug: 'foodbag',
    naam: 'Foodbag',
    logo: '/logos/foodbag.png',
    merkKleur: '#1E40AF',
    tagline: 'Belgische maaltijdbox met lokale, seizoensgebonden ingrediënten',
    beschrijving: 'Foodbag is een Belgische maaltijdbox die zoveel mogelijk met lokale en seizoensgebonden ingrediënten werkt. Je kiest elke week uit 40 gerechten in twee kookstijlen, Quick & Easy en Original, of kant-en-klaar, en stelt je box zelf samen voor 1 tot 6 personen, met of zonder abonnement. Bezorging is gratis in heel België, of je haalt je box af bij Collect&Go. Eigendom van Colruyt Group.',
    uitgebreideReview: {
      intro: 'Foodbag is het paradepaardje van de Belgische maaltijdboxmarkt. Inmiddels onderdeel van de Colruyt Group, heeft Foodbag zich gepositioneerd als de premium Belgische keuze. De ingrediënten zijn merkbaar verser en lokaler dan bij internationale concurrenten.',
      testervaring: 'Gebruikerservaringen bevestigen wat publieke data al toont: de Foodbag-ingrediënten zijn merkbaar verser dan bij internationale concurrenten. Sinds januari 2027 werkt Foodbag met twee kookstijlen: Quick & Easy staat binnen 30 minuten op tafel, Original is er voor wie inspiratie zoekt. Vegetarische gerechten zitten in beide stijlen, en met de kant-en-klare gerechten hoef je helemaal niet te koken. Klantenservice wordt positief beoordeeld: problemen worden doorgaans zonder discussie opgelost. De hogere prijs per portie is het meest genoemde nadeel in gebruikersreviews.',
      voorWie: 'Foodbag is ideaal voor wie bewust lokaal en Belgisch wil consumeren en daar iets meer voor over heeft. Met Quick & Easy, Original en kant-en-klaar vind je ook iets als niet iedereen thuis hetzelfde wil. Minder geschikt als budget de hoofdprioriteit is.',
      hoeWerktHet: 'Je bestelt op foodbag.be of in de Foodbag-app (iOS en Android), met of zonder abonnement. Je stelt je box volledig zelf samen uit 40 gerechten per week en kiest per gerecht voor 1 tot 6 personen. Bezorging is gratis in heel België, inclusief Wallonië, van vrijdag tot en met dinsdag afhankelijk van je regio. Je kan je box ook afhalen bij een Collect&Go-afhaalpunt, en betalen met maaltijdcheques van Pluxee, Monizze of Edenred.',
      vergelijking: 'Foodbag kost meer dan HelloFresh maar levert aantoonbaar betere lokale ingrediënten. Wie bewust Belgisch wil eten en bereid is daarvoor meer te betalen, zit bij Foodbag goed.',
      eindoordeel: 'Foodbag verdient zijn #2 positie als beste Belgische alternatief. De kwaliteit van de ingrediënten en de klantenservice zijn uitstekend. De hogere prijs is het voornaamste struikelblok.',
      prijsTabel: [
        { box: 'Box 1', normaal: '€62,27', korting: '€20', betaal: '€42,27', besparing: '€20,00' },
        { box: 'Box 2', normaal: '€62,27', korting: '€20', betaal: '€42,27', besparing: '€20,00' },
        { box: 'Box 3', normaal: '€62,27', korting: '€20', betaal: '€42,27', besparing: '€20,00' },
        { box: 'Box 4', normaal: '€62,27', korting: '—', betaal: '€62,27', besparing: '—' },
        { box: 'Totaal', normaal: '€249,08', korting: '—', betaal: '€189,08', besparing: '€60,00' },
      ],
      prijsUitleg: 'Per persoon komt dat neer op €7,05 per maaltijd in je eerste drie boxen, en daarna €10,38. Na de welkomstperiode betaal je als 2 personen met 3 gerechten per week €62,27 per box, of zo\'n €249 per maand. Bezorging is altijd gratis, dus daar komt niets bij, en je zit aan geen abonnement vast. Hoe meer porties je bestelt, hoe lager de prijs per portie: met 4 personen of meer gerechten zakt de prijs per portie onder de €10,38. De vanafprijs van €50,60 geldt voor 3 gerechten voor 1 persoon. Je exacte prijs zie je in je winkelmandje op foodbag.be, zonder te bestellen.',
    },
    ranking: 2,
    status: 'active',
    score: { totaal: 8.1, smaak: 8.6, prijsKwaliteit: 7.2, flexibiliteit: 8.0, duurzaamheid: 8.5, gemak: 8.0 },
    prijsPerPortie: 10.38,
    prijsPopulaireBox: 62.27,
    receptenPerWeek: 40,
    gratisBezorging: true,
    minPersonen: 1,
    maxPersonen: 6,
    opzegTermijn: 'Wekelijks opzegbaar',
    levergebied: 'heel-belgie',
    belgisch: true,
    vegetarisch: true,
    bio: false,
    affiliateUrl: 'https://www.foodbag.be/foodbox/?tt=19934_2485209_507243_&r=',
    kortingsCode: {
      code: 'FOODBAGX60',
      bedrag: '€60 korting',
      bedragKort: '€60 totaal',
      deal: '3x €20 korting op je eerste 3 bestellingen',
      voorwaarden: 'Geldig voor nieuwe klanten · Met onze kortingscode · Geldig t.e.m. 31/12/2027 · 3x €20 op de eerste 3 bestellingen',
      beschrijving: 'Krijg 3× €20 korting verspreid over je eerste 3 Foodbag-bestellingen. Totale besparing: €60. Gebruik onze kortingscode bij het afrekenen.',
    },
    ctaSubtekst: '3× €20 korting · met onze kortingscode',
    kenmerken: ['🇧🇪 Lokaal & seizoensgebonden', '✓ Gratis bezorging', '✓ 40 gerechten/week', '✓ Met of zonder abonnement'],
    pros: ['Lokale en seizoensgebonden ingrediënten', 'Uitstekende smaakscores', 'Gratis bezorging in heel België of afhalen bij Collect&Go', 'Voor 1 tot 6 personen, ook kant-en-klaar', 'Geen verplicht abonnement, betalen met maaltijdcheques kan'],
    cons: ['Hogere prijs dan internationale alternatieven', 'Beperktere bezorgdagen dan HelloFresh', 'Minder geschikt voor strikte budgetkijkers'],
    geschiktVoor: ['koppel', 'gezin', 'vegetarisch', 'bio'],
    losBestellenMogelijk: true,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Belgische kwaliteit',
    minMaaltijdenPerWeek: 3,
    badge: { label: '🇧🇪 Belgische keuze', bg: '#DBEAFE', color: '#1E40AF' },
    seoTitle: 'Foodbag prijs en review: hoeveel betaal je echt per persoon?',
    seoDescription: 'Wat kost Foodbag per persoon, mét en zonder welkomstkorting? Onze rekensom, wat er na de eerste boxen verandert, en voor wie het de moeite loont.',
  },
  {
    slug: 'marley-spoon',
    naam: 'Marley Spoon',
    logo: '/logos/marley-spoon.png',
    merkKleur: '#7C3AED',
    tagline: 'Creatieve chef-recepten voor kookliefhebbers',
    beschrijving: 'Marley Spoon biedt gevarieerde recepten met vaak iets uitgebreidere bereidingen dan andere maaltijdboxen. Met meer dan 80 recepten per week en een prijs vanaf €7,79 per portie is het een goede keuze voor wie graag kookt. Bezorgt in Vlaanderen en Brussel.',
    uitgebreideReview: {
      intro: 'Ben jij iemand die koken niet als een plicht ziet, maar als een moment voor jezelf? Marley Spoon scoort 8,6 op 10 voor smaak — de hoogste score in onze test — en biedt elke week meer dan 80 recepten die verder gaan dan het doorsnee weekmenu. Dat kwaliteit een prijs heeft, is eerlijk: Marley Spoon is niet de goedkoopste keuze. Maar voor wie écht geniet van koken, is het verschil te proeven.',
      testervaring: 'Gebruikerservaringen benadrukken dat de Marley Spoon-recepten uitgebreider zijn dan bij HelloFresh of Foodbag — meer stappen, meer technieken, gemiddeld 45-60 minuten bereidingstijd. Dat is een bewuste keuze: Marley Spoon mikt op mensen die van koken genieten. De kwaliteit van de kruidenmixen en sauzen wordt consistent positief beoordeeld. Terugkerend minpunt in reviews: Marley Spoon bezorgt enkel in Vlaanderen en Brussel — wie in Wallonië woont kan er niet terecht.',
      voorWie: 'Marley Spoon is een goede keuze voor wie koken als ontspanning ziet en er 45-60 minuten voor wil nemen. Ook interessant voor koppels en gezinnen die elke week iets nieuws op tafel willen zetten zonder de winkel in te moeten.',
      hoeWerktHet: 'Bestellen via marleyspoon.be of de app. Box voor 1 persoon, of 2, 3, 4 of 6 porties per maaltijd. Bezorging in Vlaanderen en Brussel. Wekelijks pauzeren of opzeggen mogelijk via je account.',
      vergelijking: 'Marley Spoon zit qua prijs in dezelfde categorie als Foodbag maar biedt meer receptkeuze (80+ per week). Ten opzichte van HelloFresh zijn de recepten creatiever en uitgebreider qua bereiding, maar ook tijdsintensiever. Wie snel wil koken kiest beter voor HelloFresh.',
      eindoordeel: 'Marley Spoon verdient zijn #3 positie als beste keuze voor kookliefhebbers. De hoge smaakscore (8,6/10) en het brede receptaanbod maken het verschil. Enkel de beperkte bezorging (geen Wallonië) en de hogere prijs zijn minpunten.',
      prijsTabelIntro: 'Normale prijs voor 2 personen / 3 maaltijden per week. Nieuwe klanten krijgen volgens Marley Spoon tot €100 korting, verdeeld over de eerste 12 boxen; per box ligt de korting dus lager.',
      prijsTabel: [
        { box: 'Week 1', normaal: '€46,74 + €6,99 bezorging', korting: '—', betaal: '€53,73', besparing: '—' },
        { box: 'Week 2', normaal: '€46,74 + €6,99 bezorging', korting: '—', betaal: '€53,73', besparing: '—' },
        { box: 'Week 3', normaal: '€46,74 + €6,99 bezorging', korting: '—', betaal: '€53,73', besparing: '—' },
        { box: 'Week 4', normaal: '€46,74 + €6,99 bezorging', korting: '—', betaal: '€53,73', besparing: '—' },
        { box: 'Totaal', normaal: '€214,92', korting: '—', betaal: '€214,92', besparing: '—' },
      ],
      prijsUitleg: 'Aan de normale prijs betaal je als 2 personen met 3 maaltijden/week €46,74 per box plus €6,99 bezorging, samen €214,92 per maand (4 × €53,73). Is dat duur vergeleken met zelf boodschappen doen? Ja. Maar Marley Spoon-gebruikers noemen telkens dezelfde redenen: geen voedselverspilling, geen dagelijks nadenken over wat je kookt, en de tijdsbesparing van niet elke avond naar de winkel te rijden.',
      nietGeschiktVoor: [
        'Je woont in Wallonië of buiten Vlaanderen/Brussel — Marley Spoon bezorgt daar niet.',
        'Je hebt weinig tijd om te koken — reken op 45 tot 60 minuten per bereiding.',
        'Je zoekt de grootste welkomstkorting op je eerste boxen: aan de normale prijs betaal je ongeveer evenveel als bij HelloFresh, maar hier is de korting over 12 boxen gespreid.',
        'Je kookt voor jonge kinderen met eenvoudige smaakvoorkeuren — de recepten zijn soms complex of pittiger van smaak.',
        'Je wil à la carte ingrediënten kiezen — je kiest uit een menu, zelf bepalen wat je ontvangt is niet mogelijk.',
      ],
      faq: [
        {
          vraag: 'Kan ik Marley Spoon opzeggen na de eerste box?',
          antwoord: 'Ja, Marley Spoon is wekelijks opzegbaar en heeft geen minimumperiode of opzegkosten. Je stopt of pauzeert je abonnement via je account — zolang je dit doet vóór de wekelijkse besteldeadline, wordt er geen nieuwe box aangemaakt.',
        },
        {
          vraag: 'Bezorgt Marley Spoon ook in mijn gemeente?',
          antwoord: 'Marley Spoon levert in Vlaanderen en het Brussels Hoofdstedelijk Gewest. Wallonië en andere regio\'s buiten dit gebied worden momenteel niet bediend. Twijfel je of jouw postcode in het leveringsgebied valt? Vul je postcode in op de website van Marley Spoon — je ziet meteen of bezorging mogelijk is.',
        },
      ],
    },
    ranking: 3,
    status: 'active',
    score: { totaal: 7.9, smaak: 8.6, prijsKwaliteit: 7.2, flexibiliteit: 8.0, duurzaamheid: 7.5, gemak: 7.2 },
    prijsPerPortie: 7.79,
    prijsPopulaireBox: 46.74,
    receptenPerWeek: 80,
    gratisBezorging: false,
    bezorgkosten: 6.99,
    minPersonen: 1,
    maxPersonen: 6,
    opzegTermijn: 'Wekelijks opzegbaar',
    levergebied: 'vlaanderen-brussel',
    belgisch: false,
    vegetarisch: true,
    bio: false,
    // Adtraction-programma stopt op 31/12/2026 (mail 16/12): rechtstreekse link, geen commissie meer.
    affiliateUrl: 'https://marleyspoon.be/',
    kortingsCode: {
      code: null,
      bedrag: 'tot €100',
      bedragKort: 'tot €100',
      deal: 'Tot €100 korting op je eerste 12 boxen',
      nietGegarandeerd: true,
      voorwaarden: 'Aanbod van Marley Spoon zelf (geen code van ons) · enkel nieuwe klanten · verdeeld over 12 boxen · wekelijks opzegbaar · bezorgkost €6,99/levering · stand 2 december 2026',
      beschrijving: 'Marley Spoon geeft nieuwe klanten zelf tot €100 korting, verdeeld over de eerste 12 boxen. Dat is geen exclusieve code van ons: je ziet het aanbod bovenaan marleyspoon.be. Controleer bij het afrekenen of de korting in je mandje staat. Bezorging kost €6,99 per levering.',
    },
    ctaSubtekst: 'Tot €100 korting op je eerste 12 boxen',
    ctaTekst: 'Bekijk Marley Spoon',
    ctaTekst2: 'Bekijk het welkomstaanbod',
    kenmerken: ['✓ 80+ recepten/week', '✓ Chef-kwaliteit', '📦 €6,99 bezorging', '🌱 Vegan opties'],
    pros: [
      'Ruim receptaanbod: 80+ recepten per week',
      'Hoogste smaakscore in onze test (8,6/10) — ingrediënten en afwerking overtuigen',
      'Recepten van chefs met aandacht voor techniek, smaak en zelfgemaakte sauzen',
      'Elke week meer dan 80 recepten om uit te kiezen',
      'Wekelijks opzegbaar, geen abonnement of minimumperiode',
      'Ruim aanbod vegetarische en flexitarische opties',
    ],
    cons: [
      'Enkel leverbaar in Vlaanderen en Brussel — Wallonië wordt niet bediend',
      '€6,99 bezorgkosten per box',
      'Bereidingstijd van 45–60 minuten is langer dan bij HelloFresh of Foodbag',
      'Je kiest uit een vast menu — zelf ingrediënten samenstellen is niet mogelijk',
    ],
    geschiktVoor: ['koppel', 'vegetarisch', 'budget'],
    losBestellenMogelijk: false,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Fijnproevers',
    minMaaltijdenPerWeek: 2,
    badge: { label: '👨‍🍳 Beste voor kookliefhebbers', bg: '#F3E8FF', color: '#7C3AED' },
    seoTitle: 'Marley Spoon België 2026: 7.9/10 — voor wie is het écht geschikt?',
    seoDescription: 'Marley Spoon getest in België: toprecepten, maar wat betaal je écht per week? Wij vergeleken prijs, smaak en flexibiliteit — inclusief de minpunten. Score: 7.9/10.',
  },
  {
    slug: 'foodprepper',
    seoTitle: 'Foodprepper review 2026: klaar in 15 min · 7.8/10 · €45 korting',
    seoDescription: 'Foodprepper: Belgische maaltijdbox klaar in 15 minuten. Score 7.8/10, gratis bezorging en geen verplicht abonnement. Nu tot €45 korting.',
    naam: 'Foodprepper',
    logo: '/logos/foodprepper.png',
    merkKleur: '#2D6A4F',
    tagline: 'De snelste maaltijdbox van België — klaar in 15 minuten',
    beschrijving: 'Foodprepper is een Belgische maaltijdbox opgericht in 2021 door Tessa van Meerten. Dankzij voorgegaarde groenten, gemarineerd vlees en voorbereide sauzen staat het eten in 15 minuten op tafel. Onderdeel van Smartmat NV, sinds 2025 in handen van Colruyt Group.',
    uitgebreideReview: {
      intro: 'Foodprepper is geen gewone maaltijdbox. Opgericht in 2021 door Tessa van Meerten — een Belgische ondernemer die weekend meal prepping omzette in een bedrijfsidee — positioneert Foodprepper zich ergens tussen een klassieke kookbox en kant-en-klaar. De belofte: alles in 15 minuten op tafel, zonder dat het aanvoelt als opwarmen.\n\nDat is mogelijk omdat het zware voorbereidingswerk al gedaan is. De groenten zijn voorgesneden en voorgegaard, het vlees of de vis is gemarineerd, en de sauzen zijn klaargemaakt. Jij voegt alles samen, warmt op waar nodig, en serveert. Het resultaat is een vers bereide maaltijd — geen magnetronmaaltijd — maar dan drie keer zo snel als een klassieke kookbox.\n\nFoodprepper is onderdeel van Smartmat NV, hetzelfde moederbedrijf als Foodbag, en maakt sinds 2025 deel uit van de Colruyt Group. Voor wie HelloFresh te bewerkelijk vindt en kant-en-klaar te weinig beleving geeft, vult Foodprepper een duidelijke niche in.',
      testervaring: 'Gebruikers beschrijven Foodprepper als verfrissend anders. De levering is gekoeld, goed verpakt en arriveert op zondag of maandag. Het aanbod omvat niet alleen diner, maar ook ontbijt, lunch en snacks — een volledigheid die weinig andere maaltijdboxen in België bieden.\n\nDe versmarkt — met wisselend aanbod van soepen, bijgerechten en snacks — laat je je bestelling aanvullen naast het weekmenu. Dat voelt als een soort online buurtsupermarkt, gekoppeld aan je maaltijdbox. De ingrediënten komen bijna uitsluitend van Belgische leveranciers, wat merkbaar is in de versheid.\n\nWie kookt voor twee of een gezin merkt dat de 15-minutenbelofte realistisch is: de stappen zijn eenvoudig, de instructies helder, en er zijn weinig afwas en weinig verspilling. Het meest genoemde aandachtspunt: wie van koken als ontspanning houdt, mist misschien het snij- en bereidingsplezier.',
      voorWie: 'Foodprepper is het sterkst voor tweeverdieners tussen 26 en 50 jaar, koppels met jonge kinderen, en wie op doordeweekse avonden geen tijd of energie heeft voor een klassieke kookbox. Wie HelloFresh of Foodbag te bewerkelijk vindt maar toch niet wil afhalen of opwarmen, is hier aan het juiste adres.\n\nOok interessant voor wie vlak naast zijn of haar Foodbag-abonnement iets wil dat sneller gaat op drukke avonden. Foodprepper en Foodbag zijn van hetzelfde moederbedrijf, waardoor de logistiek aansluit.\n\nMinder geschikt voor wie het kookproces zelf als ontspanning ervaart, of voor wie in Wallonië woont — Foodprepper levert enkel in Vlaanderen en Brussel.',
      hoeWerktHet: 'Foodprepper werkt zo: je gaat naar foodprepper.be, kiest je maaltijden uit het wisselende weekmenu, en voegt eventueel producten toe uit de versmarkt (soepen, snacks, bijgerechten). Je bestelling wordt gekoeld geleverd op zondag of maandag.\n\nThuis haal je de ingrediënten uit de koelkast. Alles is al voorbereid: groenten zijn voorgesneden en voorgegaard, vlees of vis is gemarineerd, sauzen zijn klaar. Jij bakt, warmt op of mengt — en na 15 minuten staat het eten op tafel.\n\nEen abonnement is niet verplicht. Je kan eenmalig bestellen, of kiezen voor een wekelijks of tweewekelijks ritme. Pauzeren en opzeggen kan vrij, zonder boetes of opzegtermijn.',
      vergelijking: 'Foodprepper zit in hetzelfde ecosystem als Foodbag: zelfde moederbedrijf (Smartmat NV), zelfde focus op Belgische leveranciers. Het grote verschil is de bereidingstijd: Foodbag vraagt 25–35 minuten, Foodprepper 15 minuten. Wie snelheid boven kookplezier stelt, kiest Foodprepper.\n\nTen opzichte van HelloFresh biedt Foodprepper meer lokale ingrediënten en een snellere bereiding, maar minder receptvariatie. HelloFresh heeft een groter weekaanbod (80+ recepten), terwijl Foodprepper mikt op kwaliteit en snelheid boven volume.\n\nVergeleken met kant-en-klaar (Factor, Foodmaker) is Foodprepper een tussenvorm: je bereidt zelf, maar het zware werk is al gedaan. Dat geeft meer gevoel van een echte maaltijd dan opwarmen, maar minder werk dan een klassieke kookbox.',
      eindoordeel: 'Foodprepper verdient zijn plek als de snelste maaltijdbox van België. Voor drukke gezinnen en tweeverdieners die vers willen eten zonder lang in de keuken te staan, is het een sterke keuze. De Belgische ingrediënten, flexibele formule zonder verplicht abonnement, en het brede dagmenu (ontbijt tot snacks) maken het onderscheidend.\n\nDe welkomstkorting van 3× €15 op de eerste 3 bestellingen maakt de instap extra aantrekkelijk — de korting krijg je met onze kortingscode bij het afrekenen. Bezoek foodprepper.be voor actuele prijzen en het weekmenu.',
      prijsUitleg: 'Foodprepper hanteert een flexibel prijssysteem zonder minimumengagement. Je betaalt per maaltijd. Drie diners voor 2 personen kostten samen €58,00 op 22 december 2026, ongeveer €9,67 per portie. De levering is gratis en je bestelt voor minstens €55. Actuele prijzen variëren — controleer het huidige aanbod op foodprepper.be, want prijzen kunnen wijzigen.\n\nNieuwe klanten krijgen drie keer €15 korting op hun eerste drie bestellingen, wat neerkomt op maximaal €45 voordeel. De korting krijg je met onze kortingscode bij het afrekenen.',
      nietGeschiktVoor: [
        'Je woont in Wallonië of buiten Vlaanderen/Brussel — Foodprepper bezorgt enkel in Vlaanderen en het Brussels Hoofdstedelijk Gewest.',
        'Je zoekt een uitgebreide kookbeleving — het snijwerk en de voorbereiding zijn al gedaan, waardoor het kookplezier beperkter is.',
        'Je wil de goedkoopste optie op de markt — Foodprepper is niet de meest budgetvriendelijke keuze in de vergelijking.',
        'Je verwacht meer dan 20 recepten per week — het menu is wisselend maar beperkter dan bij HelloFresh of Foodbag.',
      ],
      faq: [
        {
          vraag: 'Is Foodprepper duur?',
          antwoord: 'Foodprepper is niet de goedkoopste maaltijdbox in België, maar ook niet de duurste. Voor 2 personen en 3 diners kwamen we uit op €58,00 (ongeveer €9,67 per portie, winkelmandje van 22 december 2026), met gratis levering. De prijs verschilt per gerecht en je bestelt voor minstens €55. Voor nieuwe klanten geldt een welkomstkorting: 3× €15 korting op de eerste 3 bestellingen (tot €45 voordeel), met onze kortingscode bij het afrekenen. Actuele prijzen vind je op foodprepper.be — prijzen kunnen wijzigen.',
        },
        {
          vraag: 'Kan ik bestellen zonder abonnement?',
          antwoord: 'Ja. Een abonnement is niet verplicht bij Foodprepper. Je kan eenmalig bestellen, of kiezen voor een wekelijks of tweewekelijks leveringsritme. Pauzeren en opzeggen kan vrij, zonder boetes of opzegtermijn.',
        },
        {
          vraag: 'Levert Foodprepper ook in Wallonië?',
          antwoord: 'Nee. Foodprepper levert momenteel enkel in Vlaanderen en het Brussels Hoofdstedelijk Gewest. Wallonië en andere regio\'s buiten dit gebied worden niet bediend. Controleer op foodprepper.be of jouw postcode in het leveringsgebied valt.',
        },
        {
          vraag: 'Wat is het verschil met Foodbag?',
          antwoord: 'Foodprepper en Foodbag zijn van hetzelfde moederbedrijf (Smartmat NV, onderdeel van Colruyt Group), maar richten zich op een ander gebruik. Foodbag is een klassieke kookbox met een bereidingstijd van 25–35 minuten en een ruim receptaanbod. Foodprepper mikt op snelheid: klaar in 15 minuten dankzij voorgegaarde groenten, gemarineerd vlees en voorbereide sauzen. Foodprepper voegt ook ontbijt, lunch en snacks toe via het dagmenu en de versmarkt.',
        },
        {
          vraag: 'Hoe snel krijg ik mijn box?',
          antwoord: 'Foodprepper levert wekelijks op zondag of maandag, gekoeld en aan huis. Je bestelt via foodprepper.be vóór de besteldeadline van die week. Bezorging is gratis.',
        },
      ],
    },
    ranking: 4,
    status: 'active',
    score: { totaal: 7.8, smaak: 7.6, prijsKwaliteit: 7.0, flexibiliteit: 8.5, duurzaamheid: 8.0, gemak: 9.5 },
    // 3 diners × 2 porties uit het weekmenu, winkelmandje 22/12/2026: €58,00. Prijs verschilt per gerecht; minimum €55.
    prijsPerPortie: 9.67,
    prijsPopulaireBox: 58.00,
    receptenPerWeek: 20,
    gratisBezorging: true,
    minPersonen: 1,
    maxPersonen: 4,
    opzegTermijn: 'Vrij opzegbaar',
    levergebied: 'vlaanderen-brussel',
    belgisch: true,
    vegetarisch: true,
    bio: false,
    // m=2545927 = kortingscampagne. Dit is de URL die vóór de consolidatie in
    // productie won via de map in /ga/[slug]; de variant zonder &u= die hier
    // stond werd nooit gebruikt. Verifieer bij TradeTracker welke correct is.
    affiliateUrl: 'https://deals.foodprepper.be/c?c=40691&m=2545927&a=507243&r=&u=',
    affiliateCampagnes: {
      // m=2545883 = losse CTA-campagne, stond hardcoded in vergelijk/foodprepper-vs-foodbag.
      cta: 'https://deals.foodprepper.be/c?c=40691&m=2545883&a=507243&r=&u=',
    },
    kortingsCode: {
      code: 'FOODPREPX45',
      bedrag: '3× €15 korting',
      bedragKort: '€45 totaal',
      deal: '3× €15 korting op je eerste 3 bestellingen',
      voorwaarden: 'Geldig voor nieuwe klanten · Met onze kortingscode · 3× €15 op eerste 3 bestellingen · Vrij opzegbaar',
      beschrijving: 'Krijg €15 korting op elk van je eerste 3 bestellingen. Totale besparing: €45. Gebruik onze kortingscode bij het afrekenen. Klaar in 15 minuten dankzij voorbereide ingrediënten.',
    },
    ctaSubtekst: '3× €15 korting op eerste 3 bestellingen · met onze kortingscode',
    ctaTekst: 'Bekijk Foodprepper',
    kenmerken: ['⚡ Klaar in 15 min', '🇧🇪 Belgisch & lokaal', '✓ Gratis bezorging', '✓ Geen verplicht abo'],
    pros: [
      'Klaar in 15 minuten dankzij voorbereide ingrediënten',
      'Gratis gekoelde levering op zondag of maandag',
      'Geen verplicht abonnement — eenmalig of wekelijks',
      'Bijna alle leveranciers zijn Belgisch en lokaal',
      'Volledig dagmenu: ontbijt, lunch, diner én snacks',
      'Wisselend menu + versmarkt met soep, snacks en bijgerechten',
    ],
    cons: [
      'Enkel leverbaar in Vlaanderen en Brussel',
      'Minder kookplezier door voorbereide ingrediënten',
      'Nog minder bekend dan HelloFresh of Foodbag',
      'Prijs niet de goedkoopste op de markt',
    ],
    geschiktVoor: ['koppel', 'gezin', 'singles'],
    losBestellenMogelijk: true,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Snelheid & gemak',
    minMaaltijdenPerWeek: 1,
    badge: { label: '⚡ Snelste box', bg: '#ECFDF5', color: '#2D6A4F' },
  },
  {
    slug: 'factor',
    naam: 'Factor',
    logo: '/logos/factor.svg',
    merkKleur: '#7C3AED',
    tagline: 'Kant-en-klaar chef-maaltijden — geen koken vereist',
    beschrijving: 'Factor (van de HelloFresh Group) levert kant-en-klare chef-maaltijden die je enkel hoeft op te warmen. 27 gerechten per week in verschillende dieetstijlen, bezorging in heel België op zondag of maandag.',
    uitgebreideReview: {
      intro: 'Factor is geen traditionele maaltijdbox — het is een kant-en-klare maaltijdservice van de HelloFresh Group. Je kookt niet zelf: de maaltijden worden vers bereid geleverd en zijn klaar in 2-3 minuten in de magnetron.',
      testervaring: 'Factor is radicaal anders dan klassieke maaltijdboxen: je kookt niet, je warmt op in 2-3 minuten. Gebruikerservaringen beschrijven de smaak als verrassend goed voor zo\'n snelle bereiding. De dieetstijlen — waaronder "High-Protein", "Chef\'s Choice" en "Calorie-Conscious" — worden goed gewaardeerd door sportieve gebruikers en mensen die op hun gewicht letten. Terugkerend nadeel in reviews: de €5,99 bezorgkosten per levering tellen snel op bij regelmatig gebruik. Factor is een premium product voor wie tijd de grootste schaarsheid is.',
      voorWie: 'Factor is ideaal voor drukke professionals, sporters en iedereen die gezond wil eten zonder kooktijd. Minder geschikt als je het kookplezier wil of als prijs een prioriteit is.',
      hoeWerktHet: 'Bestellen via factormeals.be. Kies wekelijks uit 27 maaltijden. Bezorging op zondag of maandag in heel België. Bezorgkosten: €5,99. Flexibel abonnement, wekelijks aanpasbaar of te pauzeren.',
      vergelijking: 'Factor onderscheidt zich van alle andere maaltijdboxen: je kookt niet zelf. Ten opzichte van HelloFresh (kookbox) is Factor duurder per portie maar spaart het veel meer tijd. Ideaal voor drukke weken.',
      eindoordeel: 'Factor vult een andere niche dan de klassieke maaltijdboxen. Wie wil eten zonder koken vindt hier een kwalitatief alternatief voor restaurant of take-away, aan een vergelijkbare prijs maar met meer nutritionele waarde.',
    },
    ranking: 5,
    status: 'active',
    score: { totaal: 7.8, smaak: 7.8, prijsKwaliteit: 7.0, flexibiliteit: 8.0, duurzaamheid: 6.5, gemak: 9.5 },
    // 6 maaltijden = €59,94 (22/12/2026). Van €11,49 bij 4 tot €8,79 vanaf 14 maaltijden.
    prijsPerPortie: 9.99,
    prijsPopulaireBox: 59.94,
    receptenPerWeek: 27,
    gratisBezorging: false,
    bezorgkosten: 5.99,
    minPersonen: 1,
    maxPersonen: 4,
    opzegTermijn: 'Wekelijks opzegbaar',
    levergebied: 'heel-belgie',
    belgisch: false,
    vegetarisch: true,
    bio: false,
    affiliateUrl: 'https://factor-be.sjv.io/c/3156055/3876428/19954',
    kortingsCode: {
      code: null,
      bedrag: 'tot 40% korting + cadeaus',
      bedragKort: 'tot 40% + cadeaus',
      deal: 'Tot 40% korting op je eerste box, korting op box 2 t.e.m. 4 en een cadeau bij box 2 t.e.m. 5',
      voorwaarden: 'Geldig voor nieuwe klanten · Automatisch via onze link · Korting op je eerste 4 boxen · Cadeaus bij box 2 t.e.m. 5, binnen 9 weken',
      beschrijving: 'De korting wordt automatisch toegepast via onze link — je hoeft geen code in te voeren. Je krijgt tot 40% korting op je eerste box, daarna een kleinere korting op box 2 t.e.m. 4, en bij box 2 t.e.m. 5 telkens een cadeau (binnen 9 weken na je eerste levering). Exclusief voor nieuwe klanten.',
    },
    ctaSubtekst: 'Tot 40% korting op je eerste box · automatisch via onze link',
    kenmerken: ['⚡ Kant-en-klaar', '✓ Heel België', '✓ 27 maaltijden/week', '🥗 Keto & eiwitrijk'],
    pros: ['Geen koken vereist — enkel opwarmen', 'Bezorging in heel België', 'Dieetstijlen incl. Keto en High-Protein', 'Van de HelloFresh Group'],
    cons: ['Bezorgkosten €5,99', 'Na de eerste box €9,99 per portie bij 6 maaltijden (€8,79 vanaf 14)', 'Minder culinaire beleving'],
    geschiktVoor: ['koppel', 'gezin', 'singles'],
    losBestellenMogelijk: false,
    leverdag: true,
    tijdstip: true,
    besteVoor: 'Ready-to-eat',
    minMaaltijdenPerWeek: 4,
    seoTitle: 'Factor review 2026: kant-en-klaar van HelloFresh · 7,8/10',
    seoDescription: 'Factor is de kant-en-klare maaltijddienst van de HelloFresh Group. Eerste box met tot 40% korting, wat betaal je daarna? Onze review van smaak, prijs, dieetstijlen en opzeggen.',
  },
  {
    slug: 'crowd-cooks',
    naam: 'Crowd Cooks',
    logo: '/logos/crowd-cooks.svg',
    merkKleur: '#1B4332',
    tagline: 'Kant-en-klare chef-maaltijden — vers bereid, thuisbezorgd',
    beschrijving: 'Crowd Cooks is een Belgische kant-en-klare maaltijdservice: verse maaltijden bereid door chefs, die je enkel hoeft op te warmen. Elke week 12 nieuwe gerechten met vlees, vis en vegetarisch, waarvan minstens 6 biogecertificeerd, porties van 400 à 450 gram, en bezorging op zondag of maandag (€4,90). Geen koken vereist.',
    uitgebreideReview: {
      intro: 'Crowd Cooks is geen klassieke kookbox maar een kant-en-klare maaltijdservice. De gerechten worden vers bereid door chefs en geleverd — jij warmt ze enkel op in een paar minuten. Een Belgisch alternatief voor wie wil eten zonder te koken.',
      testervaring: 'Crowd Cooks mikt op het gemak van kant-en-klaar zonder in te boeten op porties: de maaltijden wegen 400 tot 450 gram en zijn bedoeld als volledige hoofdmaaltijd. Je kiest wekelijks uit 12 nieuwe gerechten, met vlees, vis en vegetarisch. Volgens Crowd Cooks zijn er minstens 6 van de 12 volledig bio en gecertificeerd; je herkent ze aan het biolabel in het menu en ze kosten evenveel als de andere. De gerechten zijn 5 dagen houdbaar zijn in de koelkast en in enkele minuten warm zijn. Het abonnement is flexibel — pauzeren of annuleren kan met één klik. De bezorging kost €4,90 (op zondag of maandag) — lager dan de €5,99 die Factor in hetzelfde segment aanrekent, al is het niet gratis. De bakjes zijn van gerecycleerd materiaal en recycleerbaar. De keuze van 12 gerechten is wat beperkter dan bij sommige grotere spelers, en de prijs per portie ligt in de premium-klasse die eigen is aan kant-en-klaar.',
      voorWie: 'Crowd Cooks is ideaal voor drukke professionals, singles en koppels die gezond willen eten zonder kooktijd. Minder geschikt voor wie het kookplezier zoekt of voor wie prijs de doorslaggevende factor is.',
      hoeWerktHet: 'Bestellen via crowdcooks.be. Kies wekelijks uit 12 nieuwe gerechten. Bezorging kost €4,90 op zondag of maandag in onder meer Brussel, Vlaams- en Waals-Brabant, Luik, Charleroi, Namen, Bergen, Gent en Antwerpen. De maaltijden zijn 5 dagen houdbaar in de koelkast en klaar in een paar minuten. Flexibel abonnement: pauzeren of annuleren met één klik.',
      vergelijking: 'Crowd Cooks speelt in hetzelfde kant-en-klaar-segment als Factor, maar is Belgisch en rekent €4,90 bezorgkosten — lager dan de €5,99 van Factor. Tegenover klassieke kookboxen zoals HelloFresh of Foodbag bespaart Crowd Cooks alle kooktijd, maar je levert wel de kookbeleving en een deel van de receptkeuze in.',
      eindoordeel: 'Crowd Cooks vult een andere behoefte dan de klassieke maaltijdboxen: eten zonder koken, met Belgische verankering en een half biologisch menu als troeven. Voor wie tijd de grootste schaarste is en toch verse maaltijden wil, is het een sterk alternatief voor restaurant of take-away.',
    },
    ranking: 6,
    status: 'active',
    score: { totaal: 7.8, smaak: 7.8, prijsKwaliteit: 6.8, flexibiliteit: 8.0, duurzaamheid: 6.5, gemak: 9.3 },
    // 4 maaltijden €49,90 + €10 per extra maaltijd: 6 maaltijden = €69,90 (22/12/2026).
    prijsPerPortie: 11.65,
    prijsPopulaireBox: 69.90,
    receptenPerWeek: 12,
    gratisBezorging: false,
    bezorgkosten: 4.90,
    minPersonen: 1,
    maxPersonen: 4,
    opzegTermijn: 'Wekelijks opzegbaar',
    levergebied: 'gedeeltelijk',
    belgisch: true,
    vegetarisch: true,
    bio: false,
    bioLabel: 'Deels: min. 6 van de 12',
    affiliateUrl: 'https://tc.tradetracker.net/?c=34031&m=1868354&a=507243&r=&u=https%3A%2F%2Fcrowdcooks.be%2Fnl%2Fonboarding%2Fplan',
    kortingsCode: {
      code: null,
      bedrag: '€60 totaal',
      bedragKort: '€60 totaal',
      deal: '€20 korting in week 1 + €10 korting per week gedurende 4 weken',
      voorwaarden: 'Geldig voor nieuwe klanten · Automatisch via onze link · €20 in week 1 + 4× €10 · Wekelijks opzegbaar',
      beschrijving: '€20 korting in week 1 + €10 korting per week gedurende 4 weken. Totale besparing: €60. Bestel via onze link: Crowd Cooks toont de actiecode zelf bovenaan de bestelpagina, dus je hoeft niets op te zoeken.',
    },
    ctaSubtekst: 'tot €60 korting · automatisch via onze link',
    kenmerken: ['⚡ Kant-en-klaar', '🇧🇪 Belgisch', '🚚 Bezorging €4,90', '🍽️ 400-450 g per maaltijd'],
    pros: ['Geen koken vereist — enkel opwarmen', 'Minstens 6 van de 12 gerechten per week zijn biogecertificeerd', 'Lagere bezorgkosten dan Factor (€4,90 vs €5,99)', 'Belgische service met porties van 400 à 450 g', 'Flexibel: pauzeren of annuleren met één klik'],
    cons: ['Premium prijs per portie', '€4,90 bezorgkosten per levering', 'Beperktere keuze (12 gerechten per week)', 'Minder culinaire beleving dan een kookbox'],
    geschiktVoor: ['singles', 'koppel', 'gezin'],
    losBestellenMogelijk: false,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Ready-to-eat',
    minMaaltijdenPerWeek: 4,
    seoTitle: 'Crowd Cooks review 2026: Belgische chef-maaltijden aan huis',
    seoDescription: 'Crowd Cooks: verse kant-en-klare maaltijden van Belgische chefs, porties van 400 à 450 g. Prijs, bezorging (€4,90), levergebied en onze eerlijke score: 7,8/10. Plus tot €60 welkomstkorting.',
  },
  {
    slug: 'foodmaker',
    naam: 'Foodmaker',
    logo: '/logos/foodmaker.svg',
    merkKleur: '#1B4332',
    tagline: 'Artisanale kant-en-klaar met Jeroen Meus — Dagelijkse Kost bezorgd',
    beschrijving: 'Foodmaker is de Antwerpse kant-en-klaar maaltijdservice met een unieke samenwerking met Jeroen Meus (Dagelijkse Kost). 32 gerechten per week, bezorging in heel België en een volledig vegan "Vedge Bags" gamma.',
    uitgebreideReview: {
      intro: 'Foodmaker combineert artisanale kwaliteit met het gemak van kant-en-klare maaltijden. De samenwerking met Jeroen Meus — het gezicht van VRT\'s Dagelijkse Kost — maakt Foodmaker uniek in de Belgische maaltijdmarkt.',
      testervaring: 'Foodmaker is geen klassieke kookbox — je warmt op, je kookt niet. Uit gebruikerservaringen blijkt de kwaliteit een sterk punt: vers bereid in Antwerpen, tot 7 dagen houdbaar. De Jeroen Meus-lijn — gebaseerd op Dagelijkse Kost-recepten — scoort goed in reviews. Het Vedge Bags gamma (volledig vegan) wordt als verrassend smaakvol beschreven. Terugkerend minpunt: de bezorging is minder flexibel dan bij andere aanbieders: Foodmaker levert op dinsdag.',
      voorWie: 'Foodmaker is ideaal voor wie kwaliteitsmaaltijden wil zonder kooktijd. De Jeroen Meus-recepten spreken een breed Vlaams publiek aan. Minder geschikt als je van het kookproces zelf geniet.',
      hoeWerktHet: 'Bestellen via foodmaker.be, vanaf €39. Bezorging kost €5,99, op dinsdag in heel België. De meeste gerechten kosten €7,90 per portie. Maaltijden zijn vers bereid en tot 7 dagen houdbaar. Geen verplicht abonnement.',
      vergelijking: 'Foodmaker is vergelijkbaar met Factor maar focust meer op artisanale Belgische kwaliteit en de Jeroen Meus samenwerking. Voor 6 maaltijden is Foodmaker goedkoper: de meeste gerechten kosten €7,90, tegenover €9,99 bij Factor. De bezorging kost bij allebei €5,99.',
      eindoordeel: 'Foodmaker is een sterke kant-en-klare keuze voor wie van kwaliteit en Belgische smaak houdt. De samenwerking met Jeroen Meus geeft het een herkenbaar en vertrouwd karakter.',
    },
    ranking: 7,
    status: 'active',
    score: { totaal: 7.7, smaak: 8.4, prijsKwaliteit: 6.5, flexibiliteit: 7.5, duurzaamheid: 7.8, gemak: 9.5 },
    // Meeste gerechten €7,90; "€5,99 levering vanaf €39" (22/12/2026).
    prijsPerPortie: 7.90,
    prijsPopulaireBox: 47.40,
    receptenPerWeek: 32,
    gratisBezorging: false,
    bezorgkosten: 5.99,
    minPersonen: 1,
    maxPersonen: 4,
    opzegTermijn: 'Geen abonnement',
    levergebied: 'heel-belgie',
    belgisch: true,
    vegetarisch: true,
    bio: false,
    affiliateUrl: 'https://www.foodmaker.be',
    ctaSubtekst: 'Jeroen Meus · zonder abonnement',
    kenmerken: ['👨‍🍳 Jeroen Meus', '🇧🇪 Belgisch', '✓ 32 gerechten/week', '✓ Geen abonnement'],
    pros: ['Samenwerking met Jeroen Meus (Dagelijkse Kost)', 'Bezorging in heel België, zonder abonnement', 'Artisanale Belgische kwaliteit', 'Volledig vegan Vedge Bags gamma'],
    cons: ['€5,99 bezorgkosten en minimaal €39 bestellen', 'Geen kookbeleving (kant-en-klaar)', 'Beperkte bezorgfrequentie'],
    geschiktVoor: ['koppel', 'gezin', 'vegetarisch', 'singles'],
    losBestellenMogelijk: true,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Pure kwaliteit',
    minMaaltijdenPerWeek: 1,
  },
  {
    slug: 'ekomenu',
    naam: 'Ekomenu',
    logo: '/logos/ekomenu.png',
    merkKleur: '#166534',
    tagline: '100% biologisch — de groenste keuze in België',
    beschrijving: 'Ekomenu is de meest duurzame maaltijdbox in België. Alle ingrediënten zijn biologisch gecertificeerd, verpakking is milieuvriendelijk, en je kan je persoonlijke CO2-footprint bijhouden. Bezorgt in Vlaanderen en Brussel.',
    uitgebreideReview: {
      intro: 'Ekomenu is een interessante keuze voor wie bewust en biologisch wil eten. Met meer dan 35 gerechten per week, 100% biologische ingrediënten en een unieke CO2-footprint tracker per bestelling gaat Ekomenu verder dan de meeste andere maaltijdboxen op het vlak van duurzaamheid.',
      testervaring: 'Uit gebruikerservaringen blijkt Ekomenu sterk te scoren op het grote vegetarische aanbod en de biologische kwaliteit. De "Groenteteller" — die bijhoudt hoeveel groenten je per week eet — wordt door veel gebruikers als motiverend ervaren. Bereidingstijd ligt rond 35-45 minuten. De CO2-tracker per bestelling is een uniek feature dat nergens anders in de Belgische markt te vinden is. Terugkerend minpunt: bezorging is enkel in Vlaanderen en Brussel — niet in Wallonië.',
      voorWie: 'Ekomenu is de beste keuze voor milieubewuste consumenten, vegetariërs en vegans in Vlaanderen en Brussel. Ook uitstekend voor mensen met allergieën dankzij de uitgebreide filteropties. Minder geschikt als je in Wallonië woont.',
      hoeWerktHet: 'Bestellen via ekomenu.be. Kies je menu en het aantal personen. Meer dan 35 gerechten per week om uit te kiezen, met 14 eetstijlen zoals vegetarisch, vegan en glutenvrij. Bezorging gratis op maandag en vrijdag, in Vlaanderen en Brussel. Abonnement wekelijks aanpasbaar.',
      vergelijking: 'Ekomenu is de enige maaltijdbox in onze vergelijking met 100% biologische ingrediënten. Voor 2 personen en 3 maaltijden per week betaal je ongeveer evenveel als bij HelloFresh (€53,50 tegenover €53,49, inclusief kosten), maar het heeft minder keuze. Let op: Ekomenu bezorgt enkel in Vlaanderen en Brussel, niet in Wallonië.',
      eindoordeel: 'Ekomenu is een sterke keuze als duurzaamheid en gezondheid je prioriteiten zijn. De biologische kwaliteit en de brede keuze aan dieetopties zijn weinig te vinden bij andere Belgische maaltijdboxen.',
    },
    ranking: 8,
    status: 'active',
    score: { totaal: 7.6, smaak: 7.5, prijsKwaliteit: 6.8, flexibiliteit: 7.5, duurzaamheid: 9.5, gemak: 7.0 },
    // 3 gerechten × 2 personen: €52,50 + €1,00 bestelkost = €53,50 (22/12/2026). €6,42 is enkel de "vanaf"-prijs.
    prijsPerPortie: 8.92,
    prijsPopulaireBox: 53.50,
    receptenPerWeek: 35,
    gratisBezorging: true,
    minPersonen: 2,
    maxPersonen: 4,
    opzegTermijn: 'Wekelijks opzegbaar',
    levergebied: 'vlaanderen-brussel',
    belgisch: false,
    vegetarisch: true,
    bio: true,
    affiliateUrl: 'https://www.ekomenu.be',
    ctaSubtekst: '100% biologisch · gratis bezorging',
    kenmerken: ['🌿 100% Biologisch', '✓ CO2-tracker', '✓ 35+ gerechten/week', '♻️ Eco-verpakking'],
    pros: ['100% biologische ingrediënten', 'Unieke CO2-footprint tracker', 'Brede keuze voor vegetariërs en vegans', 'Milieuvriendelijke verpakking'],
    cons: ['Geen vaste welkomstkorting via onze site', 'Enkel Vlaanderen en Brussel (niet Wallonië)', 'Minder receptvariatie dan HelloFresh'],
    geschiktVoor: ['koppel', 'vegetarisch', 'bio', 'budget'],
    losBestellenMogelijk: false,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Vegetarisch/vegan',
    minMaaltijdenPerWeek: 2,
  },
  {
    slug: 'carrefour-simply-you',
    naam: 'Carrefour Simply You',
    logo: '/logos/carrefour-simply-you.svg',
    merkKleur: '#0F4C81',
    tagline: 'Budgetvriendelijk zonder abonnement — in heel België',
    beschrijving: 'Carrefour Simply You is een betaalbare maaltijdbox van de bekende supermarktketen. Geen verplicht abonnement, bezorging in heel België inclusief Wallonië, en een welkomstkorting voor nieuwe klanten.',
    uitgebreideReview: {
      intro: 'Carrefour Simply You is de no-nonsense keuze voor de budgetbewuste koker. Met een van de lagere prijzen per portie en geen verplicht abonnement is het een laagdrempelige instap in de wereld van maaltijdboxen.',
      testervaring: 'Carrefour Simply You is bewust basic — en dat is zowel zijn kracht als zijn beperking. Uit gebruikerservaringen blijkt de smaak degelijk maar niet spectaculair. De bereidingstijd (25-30 minuten) en eenvoudige instructies worden positief beoordeeld. De bezorging op maandagavond is beperkt in flexibiliteit maar wordt als betrouwbaar beschreven. Grootste troef volgens gebruikers: geen abonnement — je bestelt wanneer je wil, zonder verplichtingen. Ideaal als kennismaking of aanvulling, minder als wekelijkse vaste box.',
      voorWie: 'Carrefour Simply You is een goede keuze voor wie eenmalig wil proberen of een strak budget heeft. Minder geschikt als je veel receptvariatie of een weekelijkse kookbeleving zoekt.',
      hoeWerktHet: 'Bestellen via carrefour.be. Geen abonnement, eenmalig bestellen. Bezorging op maandagavond (17u-22u) in heel België, of afhalen bij een Carrefour-winkel.',
      vergelijking: 'Carrefour Simply You is een budgetvriendelijke optie zonder abonnement. Met de welkomstkorting voor nieuwe klanten (controleer de actuele code op de site) is de eerste box extra voordelig. Ten opzichte van HelloFresh met korting kan HelloFresh in de eerste weken zelfs goedkoper uitvallen.',
      eindoordeel: 'Carrefour Simply You is een goede keuze als budget de prioriteit is en je geen abonnement wil. De welkomstkorting maakt de instap extra aantrekkelijk.',
    },
    seoTitle: 'Carrefour Simply You Box — stopgezet (2026) · bekijk alternatieven',
    seoDescription: 'De Carrefour Simply You Box bestaat niet meer. Bekijk de beste alternatieven zonder abonnement: Foodprepper, Foodmaker en Foodbag. Direct vergelijken en besparen.',
    ranking: 9,
    status: 'discontinued',
    statusNotitie: 'De Carrefour Simply You Box is stopgezet (2026). De website bestaat niet meer en het product is niet langer beschikbaar.',
    score: { totaal: 6.8, smaak: 6.5, prijsKwaliteit: 7.8, flexibiliteit: 6.0, duurzaamheid: 6.0, gemak: 7.5 },
    prijsPerPortie: 5.38,
    prijsPopulaireBox: 43.50,
    receptenPerWeek: 10,
    gratisBezorging: true,
    minPersonen: 1,
    maxPersonen: 4,
    opzegTermijn: 'Geen abonnement',
    levergebied: 'heel-belgie',
    belgisch: true,
    vegetarisch: true,
    bio: false,
    affiliateUrl: 'https://www.carrefour.be',
    ctaSubtekst: 'Geen abonnement · bestellen wanneer je wil',
    kenmerken: ['💰 Voordelig', '🇧🇪 Heel België', '✓ Geen abonnement', '🏷️ Welkomstkorting nieuwe klanten'],
    pros: ['Geen verplicht abonnement', 'Welkomstkorting voor nieuwe klanten', 'Bezorging in heel België incl. Wallonië', '10+ recepten per week'],
    cons: ['Minder receptvariatie dan HelloFresh', 'Eenvoudigere recepten', 'Enkel maandaglevering'],
    geschiktVoor: ['gezin', 'singles', 'koppel'],
    losBestellenMogelijk: true,
    leverdag: true,
    tijdstip: false,
    besteVoor: 'Zonder abonnement',
    minMaaltijdenPerWeek: 1,
  },
];

/** Enkel de actieve aanbieders — gebruik dit voor ranglijsten, tabellen en tellingen. */
// De volgorde van deze array is redactioneel en bepaalt de weergave; het
// ranking-veld toont datzelfde nummer aan de bezoeker. Wie de array herschikt
// zonder de nummers bij te werken, laat de site "#3" op plaats 4 tonen.
// Deze controle vangt dat af tijdens de build in plaats van in productie.
if (process.env.NEXT_PHASE === 'phase-production-build') {
  aanbieders.forEach((a, i) => {
    if (a.ranking !== i + 1) {
      throw new Error(
        `Ranking klopt niet: "${a.slug}" staat op positie ${i + 1} in de array ` +
        `maar heeft ranking ${a.ranking}. Werk src/lib/aanbieders.ts bij.`
      );
    }
  });
}

/**
 * Levert deze aanbieder in Wallonië? Brussel valt buiten deze check: daar
 * leveren alle aanbieders, ook de Vlaams-Brusselse.
 */
export function levertInWallonie(a: Aanbieder): boolean {
  return a.levergebied !== 'vlaanderen-brussel';
}

export const actieveAanbieders: Aanbieder[] = aanbieders.filter(a => a.status === 'active');

export function getAanbieder(slug: string): Aanbieder | undefined {
  // Teksten aangepast aan een lopende HelloFresh-actie (zie hellofreshCampagne.ts).
  return hfData(aanbieders).find(a => a.slug === slug);
}

export function getActieveAanbieders(): Aanbieder[] {
  return actieveAanbieders;
}

export function getTopAanbieders(n: number): Aanbieder[] {
  return actieveAanbieders.slice(0, n);
}

export function getAanbiedersByFilter(filter: string): Aanbieder[] {
  const actief = hfData(actieveAanbieders);
  if (filter === 'alle') return actief;
  return actief.filter(a => a.geschiktVoor.includes(filter));
}
