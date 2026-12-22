/**
 * Eén rij in de prijstabel. Alleen de redactionele velden staan hier:
 * prijs per portie, bezorgkost en weekprijs komen uit aanbieders.ts en
 * worden bij het renderen berekend, zodat ze niet uit de pas kunnen lopen.
 */
export interface GidsPrijsRij {
  slug: string;
  /** Uitgelicht label in de kolom "Onze keuze". */
  badge?: string;
  /** Waarschuwing onder de naam, bv. 'min. bestelbedrag €55'. */
  noot?: string;
}

export interface GidsTopKeuze {
  slug: string;
  badge: string;
  accent: string;
  metDeal: string;
  naDeal: string;
  uitleg: string;
  dealOpmerking: string;
}

export interface GidsSituatie {
  situatie: string;
  winnaarNaam: string;
  slug: string;
  detail: string;
  achtergrond: string;
  rand: string;
}

export interface Gids {
  slug: string;
  titel: string;
  metaTitle: string;
  metaDescription: string;
  broodkruimel: string;
  introParagrafen: string[];
  formule: string;
  slotIntro: string;
  winnaar: {
    kop: string;
    slug: string;
    naam: string;
    prijsRegel: string;
    dealRegel: string;
    alternatiefInleiding: string;
    alternatiefSlug: string;
    alternatiefLabel: string;
  };
  prijsTabel: {
    kop: string;
    subkop: string;
    /** Aantal porties waarop de weekprijs gebaseerd is (2 personen x 3 maaltijden). */
    portiesPerWeek: number;
    rijen: GidsPrijsRij[];
    voetnoot: string;
  };
  topKeuzes: { kop: string; intro: string; items: GidsTopKeuze[] };
  verborgenKosten: { kop: string; items: Array<{ icon: string; titel: string; tekst: string }> };
  faqKop: string;
  faq: Array<{ q: string; a: string }>;
  perSituatie: { kop: string; items: GidsSituatie[] };
}

export const gidsen: Gids[] = [
  {
    slug: 'goedkoopste-maaltijdbox-belgie',
    titel: 'Goedkoopste maaltijdbox België 2026 — echte prijsvergelijking per week',
    metaTitle: 'Goedkoopste maaltijdbox België 2026: wie is écht het goedkoopst per week?',
    metaDescription: 'De laagste prijs per portie is niet altijd de laagste weekprijs. We rekenden 8 boxen door, inclusief bezorgkost en minimumbedrag. De uitkomst verrast.',
    broodkruimel: 'Goedkoopste maaltijdbox',
    introParagrafen: [
      'De prijs per portie is een misleidende manier om maaltijdboxen te vergelijken. Factor lokt met €5,27/portie in je eerste box, maar daarna betaal je voor 6 maaltijden €9,99/portie plus €5,99 bezorgkost. En Foodmaker rekent maar €7,90 per portie, terwijl je er €5,99 levering bij moet tellen. De echte formule:',
    ],
    formule: 'weekprijs = (porties × prijs/portie) + bezorgkost',
    slotIntro: 'We berekenden de weekprijs voor 2 personen met 3 maaltijden (= 6 porties) voor alle 8 aanbieders, inclusief bezorgkost. De prijzen haalden we op 22 december 2026 zelf uit het winkelmandje of de bestelpagina van elke aanbieder.',
    winnaar: {
      kop: '🏆 Goedkoopste kookbox voor de meeste mensen',
      slug: 'hellofresh',
      naam: 'HelloFresh',
      prijsRegel: '€53,49/week · incl. €5,99 bezorging',
      dealRegel: 'Tot €70 korting op je eerste 3 boxen',
      alternatiefInleiding: 'Liever geen verplicht abonnement? →',
      alternatiefSlug: 'foodprepper',
      alternatiefLabel: 'Foodprepper: €58,00/week, gratis bezorgd',
    },
    prijsTabel: {
      kop: 'Prijsvergelijking: 2 personen, 3 maaltijden/week',
      subkop: 'Berekening: 6 porties × prijs/portie + bezorgkost. Gesorteerd op beste keuze. De eerste drie liggen aan de normale prijs minder dan €0,25 uit elkaar; de welkomstkorting maakt daar het verschil.',
      portiesPerWeek: 6,
      // Volgorde is redactioneel (beste keuze eerst), bewust niet op prijs gesorteerd.
      rijen: [
        { slug: 'hellofresh', badge: '⭐ Beste keuze' },
        { slug: 'ekomenu', badge: '🌱 Beste bio', noot: 'incl. €1,00 bestelkost' },
        { slug: 'marley-spoon', badge: '👨‍🍳 Meeste recepten', noot: '+ €6,99 bezorgkost' },
        { slug: 'foodprepper', badge: '⚡ Klaar in 15 min', noot: 'min. bestelbedrag €55, prijs verschilt per gerecht' },
        { slug: 'foodbag' },
        { slug: 'foodmaker', badge: '🍽️ Goedkoopste zonder koken', noot: '+ €5,99 bezorgkost, vanaf €39' },
        { slug: 'factor', noot: '+ €5,99 bezorgkost' },
        { slug: 'crowd-cooks', noot: '+ €4,90 bezorgkost' },
      ],
      voetnoot: 'Prijzen zijn richtprijzen — controleer de actuele tarieven op de site van de aanbieder. Weekprijs berekend voor 2 personen, 3 maaltijden, reguliere prijs (zonder welkomstkorting).',
    },
    topKeuzes: {
      kop: 'Top 3 goedkoopste — met en zonder welkomstdeal',
      intro: 'Welkomstdeals zijn tijdelijk — ze gelden enkel voor nieuwe klanten op de eerste boxen. Hieronder de eerlijke vergelijking: wat betaal je met deal, en wat betaal je daarna?',
      items: [
        {
          slug: 'hellofresh',
          badge: '⭐ Beste keuze voor de meeste mensen',
          accent: '#1B4332',
          metDeal: 'tot €70 korting op je eerste 3 boxen',
          naDeal: '€53,49/week (reguliere prijs, incl. €5,99 bezorging)',
          uitleg: 'HelloFresh combineert een grote receptkeuze (80+ per week), levering in heel België en een sterke welkomstdeal: tot €70 korting verdeeld over je eerste 3 boxen (€45 op box 1, €15 op box 2, €10 op box 3). De korting wordt automatisch toegepast via de link — geen code nodig. Je eerste levering is gratis, daarna €5,99 bezorgkosten per box. Wekelijks opzegbaar, leverbaar voor 1 tot 6 personen.',
          dealOpmerking: 'Tot €70 korting op je eerste 3 boxen · exclusief voor nieuwe klanten · automatisch via link.',
        },
        {
          slug: 'ekomenu',
          badge: '🌱 Beste bio-keuze',
          accent: '#15803D',
          metDeal: 'geen vaste welkomstkorting via onze site',
          naDeal: '€53,50/week (reguliere prijs, incl. €1,00 bestelkost)',
          uitleg: 'Ekomenu is de enige volledig biologische kookbox in onze vergelijking. Voor 2 personen en 3 maaltijden betaal je €52,50 plus €1,00 bestelkost. Dat is evenveel als bij HelloFresh aan de normale prijs, maar dan bio. De €6,42 per portie waarmee Ekomenu adverteert, is een vanafprijs die je met deze box niet haalt. Wekelijks opzegbaar.',
          dealOpmerking: '100% biologisch · enkel Vlaanderen & Brussel · wekelijks opzegbaar.',
        },
        {
          slug: 'marley-spoon',
          badge: '👨‍🍳 Beste keuze voor kookliefhebbers',
          accent: '#7C3AED',
          metDeal: 'tot €100 korting, verdeeld over 12 boxen',
          naDeal: '€53,73/week (reguliere prijs, incl. €6,99 bezorging)',
          uitleg: 'Marley Spoon biedt met meer dan 80 recepten per week veel keuze, met chef-recepten die verder gaan dan het doorsnee weekmenu. Aan de normale prijs betaal je €46,74 per week plus €6,99 bezorgkost. Nieuwe klanten krijgen van Marley Spoon zelf tot €100 korting, verdeeld over de eerste 12 boxen. Bezorging enkel in Vlaanderen en Brussel.',
          dealOpmerking: 'Tot €100 over 12 boxen · enkel Vlaanderen & Brussel',
        },
      ],
    },
    verborgenKosten: {
      kop: 'Verborgen kosten om rekening mee te houden',
      items: [
        {
          icon: '📦',
          titel: 'Bezorgkost',
          tekst: 'Factor en Foodmaker rekenen €5,99 per levering, Crowd Cooks €4,90, Marley Spoon €6,99 en HelloFresh €5,99 vanaf de tweede box — dat tikt aan bij wekelijks bestellen. Foodbag en Foodprepper leveren gratis; bij Ekomenu komt er €1,00 bestelkost bij. Vergelijk altijd de weekprijs inclusief bezorgkost, niet enkel de portieprijs.',
        },
        {
          icon: '📏',
          titel: 'Minimumafname',
          tekst: 'Bij Foodprepper bestel je voor minstens €55, bij Foodmaker voor €39, en bij Factor en Crowd Cooks minstens 4 maaltijden. Hoe minder je bestelt, hoe duurder de portie: bij Factor betaal je €11,49 per maaltijd voor 4 maaltijden en €8,79 vanaf 14.',
        },
        {
          icon: '📈',
          titel: 'Reguliere prijs na welkomstperiode',
          tekst: 'Welkomstdeals gelden voor nieuwe klanten op de eerste 3–5 boxen. Daarna stijgt de prijs naar het standaardtarief. Plan op voorhand: stel een herinnering in om je abonnement te pauzeren of op te zeggen als je de standaardprijs te hoog vindt.',
        },
        {
          icon: '⏰',
          titel: 'Opzegtermijn',
          tekst: 'HelloFresh, Foodbag en Marley Spoon laten je opzeggen of pauzeren tot 5 dagen voor de volgende levering. Mis je die deadline, dan wordt de volgende box toch verstuurd. Foodprepper en Foodmaker hebben geen verplicht abonnement — geen opzegtermijn.',
        },
      ],
    },
    faqKop: 'Veelgestelde vragen over prijs',
    faq: [
      {
        q: 'Wat kost een maaltijdbox gemiddeld per maand in België?',
        a: 'Voor een koppel met 3 maaltijden per week betaal je ongeveer €214/maand bij HelloFresh, Marley Spoon of Ekomenu (4 weken aan de reguliere prijs, bezorging inbegrepen). HelloFresh heeft een welkomstdeal met tot €70 korting op je eerste 3 boxen, waardoor de eerste weken fors goedkoper uitvallen. Foodbag is duurder: zo\'n €249/maand aan reguliere prijs.',
      },
      {
        q: 'Is Factor echt de goedkoopste maaltijdbox in België?',
        a: 'Nee. De €5,27 per portie geldt alleen voor je eerste box. Daarna betaal je €9,99 per portie bij 6 maaltijden, en €8,79 vanaf 14 maaltijden, plus €5,99 bezorgkost per levering. Voor 2 personen met 3 maaltijden per week kom je zo op €65,93/week, tegenover €53,49 bij HelloFresh. Factor levert kant-en-klare maaltijden, geen kookbox. Ook daar is Foodmaker goedkoper: ongeveer €53,39 voor 6 gerechten van €7,90, bezorging inbegrepen.',
      },
      {
        q: 'Wat is de goedkoopste maaltijdbox zonder abonnement in België?',
        a: 'Foodprepper, Foodmaker en Foodbag (los bestellen) werken zonder verplicht abonnement. Je bestelt wanneer het uitkomt, zonder wekelijkse verplichting. Wil je zelf koken, dan is Foodprepper de voordeligste (€58,00 voor 3 diners voor 2, tegenover €62,27 bij Foodbag). Wil je enkel opwarmen, dan is dat Foodmaker, met gerechten van meestal €7,90. Foodprepper biedt daarbij €45 welkomstkorting over de eerste 3 bestellingen.',
      },
      {
        q: 'Wanneer is een maaltijdbox goedkoper dan zelf boodschappen doen?',
        a: 'Als je regelmatig ingrediënten weggooit, impulsaankopen doet in de supermarkt of regelmatig eten bestelt via Deliveroo — dan is een maaltijdbox al snel goedkoper. De exacte hoeveelheden per recept elimineren verspilling bijna volledig. Reken je ook de kost van boodschappenritten en tijd mee, dan wordt het voordeel nog groter.',
      },
    ],
    perSituatie: {
      kop: 'Wie is écht het goedkoopst — per situatie',
      items: [
        {
          situatie: 'Goedkoopste kookbox voor een koppel (2p)',
          winnaarNaam: 'HelloFresh',
          slug: 'hellofresh',
          detail: '€53,49/week, incl. €5,99 bezorging. Ekomenu (€53,50) en Marley Spoon (€53,73) kosten aan de normale prijs bijna evenveel. HelloFresh geeft de grootste korting op je eerste boxen: tot €70, verdeeld over 3 boxen.',
          achtergrond: '#F0FDF4',
          rand: '#BBF7D0',
        },
        {
          situatie: 'Goedkoopste kookbox voor een gezin (4p)',
          winnaarNaam: 'HelloFresh',
          slug: 'hellofresh',
          detail: '€79,99/week (4p, 3 maaltijden, 12 porties × €6,17 + €5,99 bezorging). HelloFresh levert voor tot 6 personen. Welkomstdeal: tot €70 korting op je eerste 3 boxen.',
          achtergrond: '#EEF2FF',
          rand: '#C7D2FE',
        },
        {
          situatie: 'Goedkoopste optie voor 1 persoon',
          winnaarNaam: 'HelloFresh',
          slug: 'hellofresh',
          detail: '€48,49/week (1p, 3 maaltijden, 3 porties × €14,17 + €5,99 bezorging). HelloFresh levert elke kookbox ook voor 1 persoon; Marley Spoon heeft een aparte formule voor één. Wil je niet koken, dan betaal je per portie minder: bij Foodmaker kosten de meeste gerechten €7,90 (vanaf €39, plus €5,99 bezorging), bij Factor €11,49 per maaltijd voor 4 maaltijden (plus €5,99).',
          achtergrond: '#FFF7ED',
          rand: '#FED7AA',
        },
        {
          situatie: 'Goedkoopste als je geen abonnement wil',
          winnaarNaam: 'Foodprepper',
          slug: 'foodprepper',
          detail: '€58,00 voor 3 diners voor 2 personen (ongeveer €9,67/portie), gratis bezorging en geen verplicht abonnement (min. bestelbedrag €55). Met €45 welkomstkorting over 3 bestellingen. Foodbag (€62,27) levert ook in Wallonië. Wil je niet koken, dan is Foodmaker goedkoper.',
          achtergrond: '#F5F3FF',
          rand: '#DDD6FE',
        },
      ],
    },
  },
];

export function getGids(slug: string): Gids | undefined {
  return gidsen.find(g => g.slug === slug);
}

export function generateGidsStaticParams() {
  return gidsen.map(g => ({ slug: g.slug }));
}

/**
 * Weekprijs bij het reguliere tarief, inclusief bezorgkost. Berekend in plaats
 * van overgetypt: de vorige, handmatige tabel had Marley Spoon op €57,98 staan
 * terwijl 6 × €8,67 + €5,99 = €58,01 was.
 */
export function berekenWeekprijs(
  a: { prijsPerPortie: number; prijsPopulaireBox?: number; gratisBezorging: boolean; bezorgkosten?: number },
  porties: number
): number {
  const bezorging = a.gratisBezorging ? 0 : (a.bezorgkosten ?? 0);
  // prijsPopulaireBox = de echte prijs van 6 porties; portieprijs × 6 wijkt door afronding enkele centen af.
  const maaltijden = porties === 6 && a.prijsPopulaireBox ? a.prijsPopulaireBox : a.prijsPerPortie * porties;
  return maaltijden + bezorging;
}
