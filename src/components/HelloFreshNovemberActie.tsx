import Link from '@/components/TaalLink';
import { actieveActie } from '@/lib/acties';
import { aanbiederVoor } from '@/lib/teksten';

// Tijdelijke HelloFresh-actie (Peugeot nov. 2026, KitchenAid dec. 2026–feb. 2027, ...).
// Teksten komen uit acties.ts; server-side gated op de looptijd.
export default function HelloFreshNovemberActie({ taal, plaatsing, alternatief = false, welkomAlsGeenActie = false }: { taal: 'nl' | 'fr'; plaatsing: string; /** Toont het blok als alternatief onderaan de pagina van een andere aanbieder. */ alternatief?: boolean; /** Zonder lopende actie: toon de gewone welkomstkorting i.p.v. niets. */ welkomAlsGeenActie?: boolean }) {
  const fr = taal === 'fr';
  const actie = actieveActie('hellofresh');
  if (!actie) {
    return welkomAlsGeenActie ? <HelloFreshWelkom fr={fr} plaatsing={plaatsing} alternatief={alternatief} /> : null;
  }
  const t = actie.teksten[taal];
  return (
    <div style={{ background: 'linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 75%)', border: '1.5px solid #FDBA74', borderRadius: 14, padding: '18px 20px', margin: '0 0 24px' }}>
      {t.beeld && (
        <a data-plaatsing={`${plaatsing}-beeld`} href="/ga/hellofresh" rel="noopener sponsored nofollow" style={{ float: 'right', marginLeft: 14, marginBottom: 8 }}>
          <img src={t.beeld.src} alt={t.beeld.alt} width={110} height={110} style={{ borderRadius: 10, display: 'block' }} />
        </a>
      )}
      <div style={{ fontSize: 12, fontWeight: 700, color: '#C2410C', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
        {alternatief ? t.labelAlternatief : t.label}
      </div>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: 19, fontWeight: 900, lineHeight: 1.3, marginBottom: 8, color: '#1C1C1C' }}>
        {t.titel}
      </div>
      <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 14, lineHeight: 1.7, color: '#4B5563' }}>
        {t.stappen.map(r => <li key={r}>{r}</li>)}
      </ul>
      <Link data-plaatsing={plaatsing} href="/ga/hellofresh" rel="noopener sponsored nofollow" style={{ display: 'inline-block', background: '#C2410C', color: 'white', padding: '11px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
        {t.cta}
      </Link>
      {t.blogSlug && (
        <Link href={`/blog/${t.blogSlug}`} style={{ display: 'inline-block', marginLeft: 14, fontSize: 13, fontWeight: 600, color: '#9A3412', textDecoration: 'underline' }}>
          {fr ? 'Comment ça marche ?' : 'Hoe werkt de actie?'}
        </Link>
      )}
      <div style={{ clear: 'both', fontSize: 11, color: 'var(--muted)', marginTop: 10, lineHeight: 1.5 }}>
        {t.voetnoot}
      </div>
    </div>
  );
}

// Na de novemberactie: zelfde plek, maar met de gewone welkomstkorting. Tekst
// komt uit aanbieders(.fr).ts, zodat bedrag en voorwaarden synchroon blijven.
function HelloFreshWelkom({ fr, plaatsing, alternatief }: { fr: boolean; plaatsing: string; alternatief: boolean }) {
  const k = aanbiederVoor('hellofresh', fr ? 'fr' : 'nl')?.kortingsCode;
  if (!k?.deal) return null;
  const deal = k.deal.charAt(0).toUpperCase() + k.deal.slice(1);
  return (
    <div style={{ background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFFFF 75%)', border: '1.5px solid #86EFAC', borderRadius: 14, padding: '18px 20px', margin: '0 0 24px' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
        {alternatief
          ? (fr ? '🥕 Vous hésitez encore ? Essayez HelloFresh à prix réduit' : '🥕 Twijfel je nog? Probeer HelloFresh met korting')
          : (fr ? '🥕 Offre de bienvenue HelloFresh' : '🥕 Welkomstkorting bij HelloFresh')}
      </div>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: 19, fontWeight: 900, lineHeight: 1.3, marginBottom: 8, color: '#1C1C1C' }}>{deal}</div>
      <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 14, lineHeight: 1.7, color: '#4B5563' }}>
        {(fr
          ? ['Automatique via notre lien, sans code.', 'Plus de 80 recettes par semaine.', 'Pause ou résiliation chaque semaine.']
          : ['Automatisch via onze link, geen code nodig.', 'Eerste levering gratis, 80+ recepten per week.', 'Wekelijks pauzeren of opzeggen.']
        ).map(r => <li key={r}>{r}</li>)}
      </ul>
      <Link data-plaatsing={plaatsing} href="/ga/hellofresh" rel="noopener sponsored nofollow" style={{ display: 'inline-block', background: '#15803D', color: 'white', padding: '11px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
        {fr ? 'Profiter de la réduction →' : 'Claim je korting →'}
      </Link>
      <Link href="/kortingscode/hellofresh" style={{ display: 'inline-block', marginLeft: 14, fontSize: 13, fontWeight: 600, color: '#166534', textDecoration: 'underline' }}>
        {fr ? 'Toutes les conditions' : 'Alle voorwaarden'}
      </Link>
      {k.voorwaarden && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, lineHeight: 1.5 }}>{k.voorwaarden}</div>}
    </div>
  );
}
