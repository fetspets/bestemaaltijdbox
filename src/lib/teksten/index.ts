import { aanbieders as aanbiedersBron, type Aanbieder } from '../aanbieders';
import { aanbiedersFr as aanbiedersFrBron } from './aanbieders.fr';
import { vergelijkingen as vergelijkingenBron, type Vergelijking } from '../vergelijkingen';
import { vergelijkingenFr as vergelijkingenFrBron } from './vergelijkingen.fr';
import { situaties as situatiesBron, type Situatie } from '../situaties';
import { situatiesFr as situatiesFrBron } from './situaties.fr';
import { gidsen as gidsenBron, type Gids } from '../gidsen';
import { gidsenFr as gidsenFrBron } from './gidsen.fr';
import { blogPosts as blogPostsBron, type BlogPost } from '../blog';
import { blogFr as blogFrBron } from './blog.fr';
import { hfData } from '../hellofreshCampagne';
import type { Locale } from '@/i18n/routing';

// Alle teksten gaan door hfData: loopt er een HelloFresh-actie met een andere
// welkomstkorting, dan staan de juiste bedragen overal (zie hellofreshCampagne.ts).
// Getters i.p.v. constanten, zodat de datumcheck per request gebeurt.
const bron = {
  get aanbieders() { return hfData(aanbiedersBron); },
  get aanbiedersFr() { return hfData(aanbiedersFrBron); },
  get vergelijkingen() { return hfData(vergelijkingenBron); },
  get vergelijkingenFr() { return hfData(vergelijkingenFrBron); },
  get situaties() { return hfData(situatiesBron); },
  get situatiesFr() { return hfData(situatiesFrBron); },
  get gidsen() { return hfData(gidsenBron); },
  get gidsenFr() { return hfData(gidsenFrBron); },
  get blogPosts() { return hfData(blogPostsBron); },
  get blogFr() { return hfData(blogFrBron); },
};

/**
 * Voegt de taalonafhankelijke feiten uit aanbieders.ts samen met de teksten
 * voor de gevraagde taal.
 *
 * Nederlands is de bron: aanbieders.ts bevat zowel de cijfers als de
 * Nederlandse tekst. Voor Frans worden alleen de tekstvelden overschreven,
 * zodat prijs, score, bezorgkosten, status en affiliate-link per definitie
 * gelijk blijven en niet uit elkaar kunnen lopen.
 *
 * Ontbreekt een Franse tekst, dan valt het veld terug op het Nederlands. Dat
 * is zichtbaar fout in plaats van leeg, wat bij het vertalen makkelijker op
 * te sporen is dan een blanco pagina.
 */
export function aanbiedersVoor(locale: Locale): Aanbieder[] {
  if (locale === 'nl') return bron.aanbieders;

  return bron.aanbieders.map(a => {
    const fr = bron.aanbiedersFr[a.slug];
    if (!fr) return a;
    return {
      ...a,
      ...fr,
      // Diepe velden mogen niet half overschreven worden.
      uitgebreideReview: { ...a.uitgebreideReview, ...fr.uitgebreideReview },
      kortingsCode: fr.kortingsCode ?? a.kortingsCode,
      badge: fr.badge ?? a.badge,
    };
  });
}

export function aanbiederVoor(slug: string, locale: Locale): Aanbieder | undefined {
  return aanbiedersVoor(locale).find(a => a.slug === slug);
}

export function actieveAanbiedersVoor(locale: Locale): Aanbieder[] {
  return aanbiedersVoor(locale).filter(a => a.status === 'active');
}

/**
 * De aanbieders die relevant zijn voor de bezoeker van deze taalversie.
 *
 * Voor het Frans staan de drie aanbieders die niet in Wallonië leveren
 * onderaan in plaats van op hun Nederlandse positie. Een Waalse lezer die
 * Marley Spoon op plek 3 ziet staan en dan ontdekt dat er niet geleverd
 * wordt, heeft niets aan die ranglijst.
 */
export function gerangschiktVoor(locale: Locale): Aanbieder[] {
  const actief = actieveAanbiedersVoor(locale);
  if (locale === 'nl') return actief;

  const levert = actief.filter(a => a.levergebied !== 'vlaanderen-brussel');
  const levertNiet = actief.filter(a => a.levergebied === 'vlaanderen-brussel');
  return [...levert, ...levertNiet];
}

/**
 * De positie zoals de bezoeker van deze taalversie hem hoort te zien.
 *
 * In het Nederlands is dat het redactionele ranking-veld. In het Frans volgt
 * de positie de rangschikking waarin de aanbieders die niet in Wallonië
 * leveren achteraan staan — anders zou een pagina "Classement #3" tonen en er
 * twee alinea's verder bij zeggen dat er niet geleverd wordt.
 */
export function rangVoor(slug: string, locale: Locale): number | undefined {
  if (locale === 'nl') return bron.aanbieders.find(a => a.slug === slug)?.ranking;
  const i = gerangschiktVoor(locale).findIndex(a => a.slug === slug);
  return i === -1 ? undefined : i + 1;
}

/** Hoeveel aanbieders er in heel het land (dus ook in Wallonië) leveren. */
export function aantalMetNationaleDekking(locale: Locale): number {
  return actieveAanbiedersVoor(locale).filter(a => a.levergebied !== 'vlaanderen-brussel').length;
}

/**
 * Vergelijkingen in de gevraagde taal. Slugs, aanbieders, campagnes en de
 * verdictSlug blijven uit vergelijkingen.ts komen; alleen tekst wordt
 * overschreven.
 */
export function vergelijkingenVoor(locale: Locale): Vergelijking[] {
  if (locale === 'nl') return bron.vergelijkingen;
  return bron.vergelijkingen.map(v => {
    const fr = bron.vergelijkingenFr[v.slug];
    return fr ? { ...v, ...fr } : v;
  });
}

export function vergelijkingVoor(slug: string, locale: Locale): Vergelijking | undefined {
  return vergelijkingenVoor(locale).find(v => v.slug === slug);
}

/** Situatiepagina's in de gevraagde taal. */
export function situatiesVoor(locale: Locale): Record<string, Situatie> {
  if (locale === 'nl') return bron.situaties;
  return Object.fromEntries(
    Object.entries(bron.situaties).map(([sleutel, s]) => {
      const fr = bron.situatiesFr[sleutel];
      return [sleutel, fr ? { ...s, ...fr } : s];
    })
  );
}

export function situatieVoor(sleutel: string, locale: Locale): Situatie | undefined {
  return situatiesVoor(locale)[sleutel];
}

/** Gidsen in de gevraagde taal. */
export function gidsenVoor(locale: Locale): Gids[] {
  if (locale === 'nl') return bron.gidsen;
  return bron.gidsen.map(g => {
    const fr = bron.gidsenFr[g.slug];
    return fr ? { ...g, ...fr } : g;
  });
}

export function gidsVoor(slug: string, locale: Locale): Gids | undefined {
  return gidsenVoor(locale).find(g => g.slug === slug);
}

/** Blogposts in de gevraagde taal. De sponsorvelden blijven uit blog.ts komen. */
export function blogPostsVoor(locale: Locale): BlogPost[] {
  if (locale === 'nl') return bron.blogPosts;
  return bron.blogPosts.map(p => {
    const fr = bron.blogFr[p.slug];
    return fr ? { ...p, ...fr } : p;
  });
}

export function blogPostVoor(slug: string, locale: Locale): BlogPost | undefined {
  return blogPostsVoor(locale).find(p => p.slug === slug);
}
