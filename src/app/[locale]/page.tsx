import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';
import { buildMetadata } from '@/lib/seo';
import { actieveAanbiedersVoor, gerangschiktVoor } from '@/lib/teksten';
import { JAAR, LAATST_BIJGEWERKT, laatstBijgewerkt } from '@/lib/site';
import { getActieveSponsoring } from '@/lib/sponsoring';
import { actieveActie } from '@/lib/acties';
import type { Locale } from '@/i18n/routing';

// ISR (uurlijks): server-datum schuift mee zodat het tijdelijke gesponsorde
// blok automatisch verdwijnt na de looptijd, zonder rebuild.
export const revalidate = 3600;

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;
  const n = actieveAanbiedersVoor(locale as Locale).length;
  return buildMetadata({
    locale: locale as Locale,
    route: '/',
    titel:
      locale === 'fr'
        ? `Meilleure box repas en Belgique ${JAAR} : laquelle vaut vraiment le coup ?`
        : `Beste maaltijdbox België ${JAAR}: ${n} maaltijdboxen eerlijk vergeleken`,
    beschrijving:
      locale === 'fr'
        ? `Comparez HelloFresh, Foodbag, Factor et ${n - 3} autres sur le prix, le goût et les réductions — et voyez lesquels livrent en Wallonie. Indépendant · mis à jour en ${laatstBijgewerkt(locale)}.`
        : `Welke maaltijdbox is echt de beste in België, en welke valt tegen? We vergeleken ${n} maaltijdboxen op prijs, smaak en korting. Onafhankelijk · bijgewerkt ${LAATST_BIJGEWERKT}.`,
    keywords:
      locale === 'fr'
        ? ['meilleur box repas belgique', 'box repas wallonie', 'comparatif box repas', 'hellofresh avis', 'box repas 2026']
        : ['beste maaltijdbox belgië', 'maaltijdbox', 'maaltijdboxen', 'maaltijdbox vergelijken', 'hellofresh kortingscode', 'foodbag review', 'maaltijdbox 2026'],
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const taal = locale as Locale;
  // Datumbepaling gebeurt hier server-side; de client krijgt enkel de partner,
  // dus de zichtbaarheid hangt nooit van de browserklok af.
  const s = getActieveSponsoring();
  const sponsor = s?.plaatsingen.homepageBlok ? { slug: s.partnerSlug, plaatsing: s.tracking.homepageBlok, positie: s.homepagePositie, actie: actieveActie(s.partnerSlug)?.teksten[taal === 'fr' ? 'fr' : 'nl'] } : undefined;

  // In het Frans staan de aanbieders die niet in Wallonië leveren achteraan.
  return <HomePageClient sponsor={sponsor} aanbieders={zonderCodes(gerangschiktVoor(taal))} taal={taal} />;
}

/**
 * De homepage geeft de aanbieders door aan een client component, waardoor alles
 * in de RSC-payload van de HTML belandt. Kortingscodes horen daar niet: ze worden
 * pas na een klik via onze link getoond (zie CodeOnthullen).
 */
function zonderCodes<T extends { kortingsCode?: { code: string | null } | null }>(lijst: T[]): T[] {
  return lijst.map((a) => (a.kortingsCode?.code ? { ...a, kortingsCode: { ...a.kortingsCode, code: null } } : a));
}
