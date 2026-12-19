import Link from '@/components/TaalLink';
import { getActieveSponsoring, permanentUitgelichtKortingscodes } from '@/lib/sponsoring';
import { actieveActie } from '@/lib/acties';
import { hfTekst } from '@/lib/hellofreshCampagne';

// Linktekst naar het uitlegartikel van een lopende actie.
const ACTIE_GIDS: Record<string, { nl: string; fr: string }> = {
  'hellofresh-peugeot-2026': { nl: 'Alleen in november: zo krijg je de gratis Peugeot-molens', fr: 'Uniquement en novembre : les moulins Peugeot offerts' },
  'hellofresh-kitchenaid-2027': { nl: 'Tot 14 februari: zo krijg je de gratis KitchenAid-chopper', fr: 'Jusqu’au 14 février : le mini-hachoir KitchenAid offert' },
};

// Links naar de drie gesponsorde HelloFresh-gidsen, op de pagina's waar
// twijfelaars over HelloFresh al zitten (review, kortingscode, vergelijkingen).
// Server-side gated: verschijnt vanaf de start van de HelloFresh-samenwerking
// (28/10/2026) en blijft daarna staan, net als de blogs zelf.
const GIDSEN = [
  { href: '/blog/hoe-werkt-hellofresh', nl: 'Hoe werkt HelloFresh? Dit moet je weten vóór je eerste box', fr: 'Comment fonctionne HelloFresh ? À savoir avant votre première box' },
  { href: '/blog/hellofresh-menu-recepten', nl: 'Het HelloFresh-menu uitgelegd: wat kan je elke week kiezen?', fr: 'Le menu HelloFresh expliqué : que choisir chaque semaine ?' },
  { href: '/blog/hellofresh-pauzeren-week-overslaan', nl: 'HelloFresh pauzeren: tot wanneer kan het en wat met je korting?', fr: 'Pause HelloFresh : jusqu’à quand et quid de votre réduction ?' },
];

export default function HelloFreshGidsen({ taal, metKortingscode = true, huidig }: { taal: 'nl' | 'fr'; metKortingscode?: boolean; /** Pad van de huidige pagina: die link wordt weggelaten. */ huidig?: string }) {
  const vanaf = new Date(`${permanentUitgelichtKortingscodes.vanaf}T00:00:00`);
  const zichtbaar = getActieveSponsoring()?.partnerSlug === 'hellofresh' || new Date() >= vanaf;
  if (!zichtbaar) return null;
  const fr = taal === 'fr';
  // Tijdelijke actiegids (Peugeot, KitchenAid, ...) zolang de actie loopt.
  const actie = actieveActie('hellofresh');
  const lijst = actie?.teksten.nl.blogSlug
    ? [{ href: `/blog/${actie.teksten.nl.blogSlug}`, nl: ACTIE_GIDS[actie.id]?.nl ?? actie.teksten.nl.titel, fr: ACTIE_GIDS[actie.id]?.fr ?? actie.teksten.fr.titel }, ...GIDSEN]
    : GIDSEN;
  // Interne link naar de kortingscodepagina, behalve op die pagina zelf.
  const kortingscode = { href: '/kortingscode/hellofresh', nl: hfTekst('HelloFresh-kortingscode: tot €70 korting op je eerste 3 boxen'), fr: hfTekst('Code promo HelloFresh : jusqu’à 70 € sur vos 3 premières box') };
  const items = (metKortingscode ? [kortingscode, ...lijst] : lijst).filter(g => g.href !== huidig);
  return (
    <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 12, padding: '18px 20px', margin: '0 0 28px' }}>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: 17, fontWeight: 800, marginBottom: 10, color: '#1B4332' }}>
        {fr ? 'Vous hésitez encore ? Nos guides HelloFresh' : 'Twijfel je nog? Onze HelloFresh-gidsen'}
      </div>
      <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9, fontSize: 15 }}>
        {items.map(g => (
          <li key={g.href}>
            <Link href={g.href} style={{ color: '#1B4332', fontWeight: 600, textDecoration: 'underline' }}>{fr ? g.fr : g.nl}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
