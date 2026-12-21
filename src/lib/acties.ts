// Tijdelijke acties van aanbieders met een eigen trackinglink.
//
// Tijdens de looptijd stuurt /ga/<slug> naar `url` in plaats van de gewone
// affiliateUrl, en tonen banner, homepageblok, kortingscodepagina's en de
// HelloFresh-blogs de actie. Na `tot` valt alles vanzelf terug op de gewone
// link en teksten. Datumcheck gebeurt server-side (ISR/dynamische routes).

export interface Actie {
  id: string;
  slug: string;
  /** ISO-datum, inclusief */
  van: string;
  /** ISO-datum, inclusief */
  tot: string;
  /**
   * Aparte trackinglink voor deze actie (geldt enkel binnen de looptijd).
   * Leeg = de gewone affiliateUrl blijft gelden (aanbieder past zelf de
   * landingspagina aan).
   */
  url?: string;
  /** Trackinglink naar de Franstalige landingspagina, voor bezoekers van /fr. */
  urlFr?: string;
  /** Teksten voor actieblok, banner en homepage, per taal. */
  teksten: Record<'nl' | 'fr', ActieTekst>;
  /**
   * Andere welkomstkorting tijdens de actie: zoek-en-vervang op alle teksten
   * van de site (zie hellofreshCampagne.ts). Na `tot` gelden weer de gewone.
   */
  welkomstkorting?: WelkomstVervanging;
}

export interface ActieTekst {
  /** Bovenregel van het actieblok, bv. "🎁 Tot 14 februari" */
  label: string;
  /** Bovenregel als het blok onder een andere aanbieder staat */
  labelAlternatief: string;
  titel: string;
  stappen: string[];
  voetnoot: string;
  cta: string;
  /** Uitlegartikel over de actie (zonder taalprefix) */
  blogSlug?: string;
  beeld?: { src: string; alt: string };
  /** Sitewide banner: pitch <strong>korting</strong> rest */
  banner: { pitch: string; korting: string; rest: string };
  /** Regel in het homepageblok van de sponsor */
  homepage: string;
  /** Knoptekst van het homepageblok */
  homepageCta: string;
}

export interface WelkomstVervanging {
  /** Totaal, bv. 65 (was 70) */
  totaal: { oud: number; nieuw: number };
  /** Verdeling over box 1-3, NL-notatie met komma */
  verdeling: { oud: [string, string, string]; nieuw: [string, string, string] };
  /** Geldigheid in dagen na de 1e box */
  dagen: { oud: number; nieuw: number };
}

export const acties: Actie[] = [
  {
    // Mail Tessa (Omnicom) 27/10/2026: Peugeot Bistro Duo-molenset t.w.v. €56 bij de
    // 5e box + de gewone welkomstkorting (tot €70). Link na 30/11 niet meer geldig.
    id: 'hellofresh-peugeot-2026',
    slug: 'hellofresh',
    van: '2026-11-01',
    tot: '2026-11-30',
    url: 'https://hellofreshfr.sjv.io/c/3156055/4111207/45302',
    // Mail Tessa 2/11/2026: zelfde actie, landt op hellofresh.be in het Frans (fr-BE).
    urlFr: 'https://hellofreshfr.sjv.io/c/3156055/4120966/45302',
    teksten: {
      nl: {
        label: '🎁 Alleen in november',
        labelAlternatief: '🎁 Twijfel je nog? Ook deze maand bij HelloFresh',
        titel: 'Gratis Peugeot Bistro Duo peper- en zoutmolenset (t.w.v. €56) én tot €70 korting',
        stappen: ['Schrijf je in tussen 1 en 30 november via onze link.', 'Ontvang 4 boxen binnen 8 weken.', 'De molenset zit automatisch in je 5e box (zolang de voorraad strekt).'],
        voetnoot: 'Enkel nieuwe klanten · korting tot €45 + €15 + €10, geldig tot 49 dagen na de bestelling van je 1e box · niet te combineren met andere acties.',
        cta: 'Claim de actie →',
        blogSlug: 'hellofresh-peugeot-molens-actie',
        beeld: { src: '/acties/hellofresh-peugeot-molens.jpg', alt: 'Gratis Peugeot Bistro Duo-molenset bij HelloFresh' },
        banner: { pitch: 'HelloFresh: gratis Peugeot peper- en zoutmolenset (t.w.v. €56)', korting: 'én tot €70 korting', rest: '— alleen in november.' },
        homepage: '🎁 Alleen in november: gratis Peugeot peper- en zoutmolenset (t.w.v. €56) in je 5e box, bovenop de korting.',
        homepageCta: 'Claim tot €70 korting + gratis molenset →',
      },
      fr: {
        label: '🎁 Uniquement en novembre',
        labelAlternatief: '🎁 Vous hésitez encore ? Aussi ce mois-ci chez HelloFresh',
        titel: 'Un set de moulins à poivre et sel Peugeot Bistro Duo offert (valeur 56 €) et jusqu’à 70 € de réduction',
        stappen: ['Abonnez-vous entre le 1er et le 30 novembre via notre lien.', 'Recevez 4 box dans les 8 semaines.', 'Le set de moulins arrive automatiquement dans votre 5e box (dans la limite des stocks).'],
        voetnoot: 'Nouveaux clients uniquement · réduction jusqu’à 45 € + 15 € + 10 €, valable 49 jours après la commande de la 1re box · non cumulable avec d’autres offres.',
        cta: 'Profiter de l’offre →',
        blogSlug: 'hellofresh-peugeot-molens-actie',
        beeld: { src: '/acties/hellofresh-peugeot-molens-fr.jpg', alt: 'Moulins Peugeot Bistro Duo offerts chez HelloFresh' },
        banner: { pitch: 'HelloFresh : un set de moulins Peugeot offert (valeur 56 €)', korting: 'et jusqu’à 70 € de réduction', rest: '— uniquement en novembre.' },
        homepage: '🎁 Uniquement en novembre : un set de moulins Peugeot offert (valeur 56 €) dans votre 5e box, en plus de la réduction.',
        homepageCta: 'Jusqu’à 70 € de réduction + moulins offerts →',
      },
    },
  },
  {
    // Mail Tessa (Omnicom) 17/12/2026: KitchenAid Mini Chopper t.w.v. €99 bij de
    // 4e box (binnen 8 weken na inschrijving) + tot €65 korting (€51,50 + €7,50
    // + €6, vervalt 49 dagen na de 1e box). Code BESTEMAALTIJDBOXHF65.
    // Trackinglink blijft dezelfde; HelloFresh past de landingspagina zelf aan.
    // Chopper-code komt binnen 14 dagen na betaling van box 4 per mail en is
    // in te wisselen op kitchenaid.be tot 25/04/2027.
    id: 'hellofresh-kitchenaid-2027',
    slug: 'hellofresh',
    van: '2026-12-28',
    tot: '2027-02-14',
    welkomstkorting: {
      totaal: { oud: 70, nieuw: 65 },
      verdeling: { oud: ['45', '15', '10'], nieuw: ['51,50', '7,50', '6'] },
      dagen: { oud: 56, nieuw: 49 },
    },
    teksten: {
      nl: {
        label: '🎁 Tot 14 februari',
        labelAlternatief: '🎁 Twijfel je nog? Nu bij HelloFresh',
        titel: 'Gratis KitchenAid Mini Chopper (t.w.v. €99) bij je 4e box én tot €65 korting',
        stappen: [
          'Schrijf je in tussen 28 december en 14 februari via onze link (code BESTEMAALTIJDBOXHF65).',
          'Ontvang je 4e box binnen 8 weken na je inschrijving.',
          'Binnen 14 dagen na je 4e box krijg je een code per mail om de chopper gratis te bestellen bij KitchenAid.',
        ],
        voetnoot: 'Enkel nieuwe klanten (of opgezegd > 1 jaar geleden) · korting tot €51,50 + €7,50 + €6, vervalt 49 dagen na je 1e box · chopper-code inwisselen tot 25/04/2027 · vervalt als je opzegt vóór je 4e box · kleur niet gegarandeerd, zolang de voorraad strekt.',
        cta: 'Claim de actie →',
        blogSlug: 'hellofresh-kitchenaid-chopper-actie',
        beeld: { src: '/acties/hellofresh-kitchenaid.jpg', alt: 'Gratis KitchenAid Mini Chopper bij HelloFresh' },
        banner: { pitch: 'HelloFresh: gratis KitchenAid Mini Chopper (t.w.v. €99)', korting: 'én tot €65 korting', rest: '— tot 14 februari.' },
        homepage: '🎁 Tot 14 februari: gratis KitchenAid Mini Chopper (t.w.v. €99) bij je 4e box, bovenop tot €65 korting.',
        homepageCta: 'Claim tot €65 korting + gratis chopper →',
      },
      fr: {
        label: '🎁 Jusqu’au 14 février',
        labelAlternatief: '🎁 Vous hésitez encore ? En ce moment chez HelloFresh',
        titel: 'Un mini-hachoir KitchenAid offert (valeur 99 €) à votre 4e box et jusqu’à 65 € de réduction',
        stappen: [
          'Abonnez-vous entre le 28 décembre et le 14 février via notre lien (code BESTEMAALTIJDBOXHF65).',
          'Recevez votre 4e box dans les 8 semaines suivant votre inscription.',
          'Dans les 14 jours suivant votre 4e box, vous recevez par e-mail un code pour commander le hachoir gratuitement chez KitchenAid.',
        ],
        voetnoot: 'Nouveaux clients uniquement (ou résiliés depuis plus d’un an) · réduction jusqu’à 51,50 € + 7,50 € + 6 €, valable 49 jours après la 1re box · code hachoir à utiliser avant le 25/04/2027 · annulé si vous résiliez avant la 4e box · couleur non garantie, dans la limite des stocks.',
        cta: 'Profiter de l’offre →',
        blogSlug: 'hellofresh-kitchenaid-chopper-actie',
        beeld: { src: '/acties/hellofresh-kitchenaid-fr.jpg', alt: 'Mini-hachoir KitchenAid offert chez HelloFresh' },
        banner: { pitch: 'HelloFresh : un mini-hachoir KitchenAid offert (valeur 99 €)', korting: 'et jusqu’à 65 € de réduction', rest: '— jusqu’au 14 février.' },
        homepage: '🎁 Jusqu’au 14 février : un mini-hachoir KitchenAid offert (valeur 99 €) à votre 4e box, en plus de jusqu’à 65 € de réduction.',
        homepageCta: 'Jusqu’à 65 € de réduction + hachoir offert →',
      },
    },
  },
];

// Lokale preview: ACTIE_PREVIEW=<id> forceert die actie actief.
const preview = process.env.ACTIE_PREVIEW;

/** Is de actie met dit id nu bezig (of geforceerd via ACTIE_PREVIEW)? */
export function actieLoopt(id: string, now: Date = new Date()): boolean {
  const a = acties.find(x => x.id === id);
  return !!a && actieveActie(a.slug, now)?.id === id;
}

/** Is de actie met dit id al afgelopen? (voor redirects van actie-artikels) */
export function actieVoorbij(id: string, now: Date = new Date()): boolean {
  const a = acties.find(x => x.id === id);
  if (!a) return false;
  const totExcl = new Date(`${a.tot}T00:00:00`);
  totExcl.setDate(totExcl.getDate() + 1);
  return now >= totExcl;
}

/** De actie waar dit blogartikel bij hoort (via teksten.nl.blogSlug). */
export function actieVanArtikel(blogSlug: string): Actie | undefined {
  return acties.find(a => a.teksten.nl.blogSlug === blogSlug);
}

/**
 * Een actie-artikel is enkel zichtbaar (bloglijst, sitemap, pagina) zolang de
 * actie loopt. Gewone artikels zijn altijd zichtbaar.
 */
export function artikelZichtbaar(blogSlug: string, now: Date = new Date()): boolean {
  const a = actieVanArtikel(blogSlug);
  return !a || actieLoopt(a.id, now);
}

export function actieveActie(slug: string, now: Date = new Date()): Actie | undefined {
  return acties.find(a => {
    if (a.slug !== slug) return false;
    if (preview && preview === a.id) return true;
    const van = new Date(`${a.van}T00:00:00`);
    const totExcl = new Date(`${a.tot}T00:00:00`);
    totExcl.setDate(totExcl.getDate() + 1);
    return now >= van && now < totExcl;
  });
}
