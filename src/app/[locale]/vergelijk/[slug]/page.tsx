import Link from '@/components/TaalLink';
import { hfTekst } from '@/lib/hellofreshCampagne';
import HelloFreshGidsen from '@/components/HelloFreshGidsen';
import HelloFreshNovemberActie from '@/components/HelloFreshNovemberActie';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/i18n/routing';
import { generateVergelijkingStaticParams } from '@/lib/vergelijkingen';
import { vergelijkingVoor, aanbiederVoor } from '@/lib/teksten';

import { laatstBijgewerkt, LAATST_GECONTROLEERD_ISO } from '@/lib/site';
import { buildMetadata, articleJsonLd } from '@/lib/seo';
import { lokaliseerPad } from '@/i18n/paden';
import ContentBlokken from '@/components/ContentBlokken';

export async function generateStaticParams() {
  return generateVergelijkingStaticParams();
}

/** Titel en beschrijving, gedeeld door de metadata en de Article-markup. */
function metaTeksten(v: { seoTitle?: string; seoDescription?: string }, n1: string, n2: string, fr: boolean) {
  const title = v.seoTitle ?? (fr ? `${n1} ou ${n2} 2026 — comparés sur le prix, le goût et la flexibilité` : `${n1} vs ${n2} 2026 — getest op prijs, smaak en flexibiliteit`);
  const description = v.seoDescription ?? (fr ? `${n1} ou ${n2} ? Comparés sur le prix par portion, le goût, la variété et les offres de bienvenue. Jusqu'à 70 € de réduction sur votre première box.` : `${n1} of ${n2}? Beide vergeleken op prijs per portie, smaak, variatie en welkomstvoordelen. Bespaar tot €70 op je eerste box.`);
  return { title, description: hfTekst(description) };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const taal = locale as Locale;
  const v = vergelijkingVoor(slug, taal);
  if (!v) return {};
  const a1 = aanbiederVoor(v.aanbieder1Slug, taal)!;
  const a2 = aanbiederVoor(v.aanbieder2Slug, taal)!;
  const { title, description } = metaTeksten(v, a1.naam, a2.naam, taal === 'fr');
  return buildMetadata({
    locale: locale as Locale,
    route: '/vergelijk/[slug]',
    params: { slug },
    pad: `/vergelijk/${slug}`,
    titel: title,
    beschrijving: description,
    type: 'article',
  });
}

const accentColors: Record<string, string> = {
  hellofresh: '#1B4332',
  foodbag: '#1E40AF',
  'marley-spoon': '#7C3AED',
  ekomenu: '#166534',
  'carrefour-simply-you': '#1B4332',
  factor: '#7C3AED',
  foodmaker: '#1B4332',
  foodprepper: '#2D6A4F',
};

/** De categorielabels komen uit messages/<taal>.json. */
const categorieLabelSleutels: Record<string, string> = {
  prijs: 'prijsPerPortie',
  smaak: 'smaak',
  variatie: 'receptvariatie',
  flexibiliteit: 'flexibiliteit',
  bezorging: 'bezorging',
  duurzaamheid: 'duurzaamheid',
};

const categorieValueMap = (slug: string, cat: string, taal: Locale) => {
  const a = aanbiederVoor(slug, taal);
  if (!a) return '—';
  switch (cat) {
    case 'prijs': return taal === 'fr' ? `${a.prijsPerPortie.toFixed(2).replace('.', ',')} €/portion` : `€${a.prijsPerPortie.toFixed(2).replace('.', ',')}/portie`;
    case 'smaak': return `${a.score.smaak}/10`;
    case 'variatie': return taal === 'fr' ? `${a.receptenPerWeek}+ recettes/semaine` : `${a.receptenPerWeek}+ recepten/week`;
    case 'flexibiliteit': return `${a.score.flexibiliteit}/10`;
    case 'bezorging': return a.gratisBezorging ? (taal === 'fr' ? 'Gratuite' : 'Gratis') : taal === 'fr' ? `${(a.bezorgkosten ?? 0).toFixed(2).replace('.', ',')} €` : `€${a.bezorgkosten}`;
    case 'duurzaamheid': return `${a.score.duurzaamheid}/10`;
    default: return '—';
  }
};

export default async function VergelijkingPagina({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const taal = locale as Locale;
  const v = vergelijkingVoor(slug, taal);
  if (!v) notFound();

  const tl = await getTranslations('labels');
  const fr = taal === 'fr';
  const a1 = aanbiederVoor(v.aanbieder1Slug, taal)!;
  const a2 = aanbiederVoor(v.aanbieder2Slug, taal)!;
  const winnaar = aanbiederVoor(v.verdictSlug, taal)!;
  const meta = metaTeksten(v, a1.naam, a2.naam, fr);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: v.faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const categorieWinnaars = v.winnaarPerCategorie;
  const categories = categorieWinnaars
    ? (Object.keys(categorieWinnaars) as Array<keyof typeof categorieWinnaars>)
    : [];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd({
            titel: meta.title,
            beschrijving: meta.description,
            pad: lokaliseerPad(`/vergelijk/${slug}`, taal),
            gewijzigd: LAATST_GECONTROLEERD_ISO,
            locale: taal,
          })),
        }}
      />

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 20px 64px' }}>

        {/* Breadcrumb */}
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>
          <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>{fr ? 'Accueil' : 'Home'}</Link>
          {' → '}
          <span style={{ color: 'var(--muted)' }}>{fr ? 'Comparatif' : 'Vergelijk'}</span>
          {' → '}
          <strong style={{ color: 'var(--ink)' }}>{a1.naam} vs {a2.naam}</strong>
        </div>

        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#E8F5EE', border: '1px solid #A7DFC0', borderRadius: 100, padding: '5px 14px', fontSize: 12, fontWeight: 600, color: '#1B4332', marginBottom: 16 }}>
            {fr ? '✓ Comparaison indépendante' : '✓ Onafhankelijk vergeleken'} · {laatstBijgewerkt(taal)}
          </div>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(26px, 7vw, 42px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 12 }}>
            {v.h1 ?? (fr ? <>{a1.naam} ou {a2.naam} :<br />quel box repas choisir ?</> : <>{a1.naam} vs {a2.naam}:<br />welke maaltijdbox is beter?</>)}
          </h1>
          {v.introParagrafen ? v.introParagrafen.map((tekst, i) => (
            <p key={i} style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 680, marginBottom: 12 }} dangerouslySetInnerHTML={{ __html: tekst }} />
          )) : (
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 600 }}>
              {fr
                ? `Nous avons comparé ${a1.naam} et ${a2.naam} sur le prix, le goût, la variété, la flexibilité, la livraison et la durabilité. Honnête et indépendant : nos notes et notre classement ne sont jamais payés.`
                : `We vergeleken ${a1.naam} en ${a2.naam} op prijs, smaak, variatie, flexibiliteit, bezorging en duurzaamheid. Eerlijk en onafhankelijk — onze scores en rangschikking worden nooit betaald.`}
            </p>
          )}
        </div>

        {v.primaireCta && (
          <div style={{ marginBottom: 36 }}>
            <Link
              data-plaatsing="vergelijk-primair"
              href={v.primaireCta.campagne ? `/ga/${v.primaireCta.slug}?c=${v.primaireCta.campagne}` : `/ga/${v.primaireCta.slug}`}
              rel="noopener sponsored nofollow"
              style={{ display: 'inline-block', background: aanbiederVoor(v.primaireCta.slug, taal)?.merkKleur ?? '#1B4332', color: 'white', padding: '13px 28px', borderRadius: 10, fontWeight: 700, fontSize: 15, textDecoration: 'none' }}
            >
              {v.primaireCta.tekst}
            </Link>
          </div>
        )}

        {/* Score-overzicht: 2 kolommen */}
        <div className="two-col-grid" style={{ marginBottom: 36 }}>
          {[a1, a2].map(a => (
            <div key={a.slug} style={{
              background: 'white', borderRadius: 16, border: `2px solid ${v.verdictSlug === a.slug ? accentColors[a.slug] : 'var(--rule)'}`,
              padding: 24, textAlign: 'center', position: 'relative', overflow: 'hidden',
            }}>
              {v.verdictSlug === a.slug && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: accentColors[a.slug] }} />
              )}
              {v.verdictSlug === a.slug && (
                <div style={{ display: 'inline-block', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 100, background: '#E8F5EE', color: '#1B4332', marginBottom: 10 }}>{fr ? '⭐ Notre choix' : '⭐ Onze keuze'}</div>
              )}
              <div style={{ fontSize: 32, marginBottom: 8 }}>
                {a.logo.startsWith('/') ? <img src={a.logo} alt={a.naam} style={{ width: 48, height: 48, objectFit: 'contain' }} /> : a.logo}
              </div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 900, marginBottom: 4 }}>{a.naam}</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 40, fontWeight: 900, color: accentColors[a.slug], lineHeight: 1 }}>{a.score.totaal.toFixed(1)}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>{fr ? '/10 note globale' : '/10 totaalscore'}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: accentColors[a.slug] }}>{fr ? `${a.prijsPerPortie.toFixed(2).replace('.', ',')} €/portion` : `€${a.prijsPerPortie.toFixed(2).replace('.', ',')}/portie`}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{a.tagline}</div>
              <Link data-plaatsing="vergelijk-boven" href={`/ga/${a.slug}`} rel="noopener sponsored nofollow" style={{ display: 'block', background: accentColors[a.slug], color: 'white', padding: '11px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13, textDecoration: 'none', marginTop: 14 }}>
                {fr ? `Voir ${a.naam} →` : `Bekijk ${a.naam} →`}
              </Link>
            </div>
          ))}
        </div>

        {/* Categorie-voor-categorie tabel */}
        {categories.length > 0 && (
        <div style={{ marginBottom: 36 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 900, marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>
            {fr ? 'Critère par critère' : 'Categorie per categorie'}
          </h2>
          <div style={{ borderRadius: 12, overflowX: 'auto', border: '1.5px solid var(--rule)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: '#1B4332', color: 'white' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{tl('categorie')}</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{a1.naam}</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{a2.naam}</th>
                  <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{fr ? 'Gagnant' : 'Winnaar'}</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, i) => {
                  const winnaarSlug = categorieWinnaars![cat];
                  return (
                    <tr key={cat} style={{ borderBottom: '1px solid var(--rule)', background: i % 2 === 0 ? 'white' : '#FAFAFA' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 700 }}>{tl(categorieLabelSleutels[cat])}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', fontWeight: winnaarSlug === a1.slug ? 700 : 400, color: winnaarSlug === a1.slug ? accentColors[a1.slug] : 'var(--ink)' }}>
                        {categorieValueMap(a1.slug, cat, taal)}
                        {winnaarSlug === a1.slug && <span style={{ marginLeft: 6, fontSize: 12, color: '#16A34A' }}>✓</span>}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', fontWeight: winnaarSlug === a2.slug ? 700 : 400, color: winnaarSlug === a2.slug ? accentColors[a2.slug] : 'var(--ink)' }}>
                        {categorieValueMap(a2.slug, cat, taal)}
                        {winnaarSlug === a2.slug && <span style={{ marginLeft: 6, fontSize: 12, color: '#16A34A' }}>✓</span>}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, background: '#E8F5EE', color: '#1B4332' }}>
                          {aanbiederVoor(winnaarSlug, taal)?.naam}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        )}

        {v.blokken && <ContentBlokken blokken={v.blokken} taal={taal} />}

        {/* Eindverdicht */}
        <div style={{ background: 'white', borderRadius: 16, border: `1.5px solid ${accentColors[winnaar.slug]}`, padding: 28, marginBottom: 32, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: accentColors[winnaar.slug] }} />
          <div style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, background: '#E8F5EE', color: '#1B4332', display: 'inline-block', marginBottom: 12 }}>
            {fr ? '⭐ Notre verdict' : '⭐ Ons verdict'}
          </div>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 900, marginBottom: 10 }}>
            {v.verdictKop ?? (fr ? `Notre choix : ${winnaar.naam}` : `Onze keuze: ${winnaar.naam}`)}
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: '#4B5563', marginBottom: 20 }}>{v.verdictTekst}</p>
          <div className="two-col-grid" style={{ gap: 12 }}>
            <Link data-plaatsing="vergelijk-winnaar" href={`/ga/${a1.slug}`} style={{ display: 'block', background: accentColors[a1.slug], color: 'white', textAlign: 'center', padding: '13px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
              {fr ? `Aller chez ${a1.naam} →` : `Ga naar ${a1.naam} →`}
            </Link>
            <Link data-plaatsing="vergelijk-tweede" href={`/ga/${a2.slug}`} style={{ display: 'block', background: 'white', color: accentColors[a2.slug], textAlign: 'center', padding: '13px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none', border: `2px solid ${accentColors[a2.slug]}` }}>
              {fr ? `Aller chez ${a2.naam} →` : `Ga naar ${a2.naam} →`}
            </Link>
          </div>
        </div>

        {/* Lopende HelloFresh-actie op elke vergelijking met HelloFresh: dit zijn
            bezoekers die nog moeten kiezen, dus nieuwe klanten (= commissie). */}
        {v.slug.includes('hellofresh') && (
          <HelloFreshNovemberActie taal={taal === 'fr' ? 'fr' : 'nl'} plaatsing="hellofresh-actie-vergelijk-hf" welkomAlsGeenActie />
        )}

        {v.slug.includes('hellofresh') && <HelloFreshGidsen taal={taal === 'fr' ? 'fr' : 'nl'} />}

        {v.slug === 'foodprepper-vs-foodbag' && (
          <HelloFreshNovemberActie taal={taal === 'fr' ? 'fr' : 'nl'} plaatsing="hellofresh-actie-vergelijk" alternatief welkomAlsGeenActie />
        )}

        {/* FAQ */}
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 900, marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>
            {fr ? 'Questions fréquentes' : 'Veelgestelde vragen'}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {v.faq.map(({ q, a }) => (
              <div key={q} style={{ background: 'white', borderRadius: 12, padding: 20, border: '1px solid var(--rule)' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{q}</div>
                <div style={{ fontSize: 13, lineHeight: 1.7, color: '#4B5563' }}>{a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer links */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link href="/" style={{ fontSize: 14, color: 'var(--muted)', textDecoration: 'none' }}>{tl('bekijkAlleBoxen')}</Link>
          <Link href={`/aanbieder/${a1.slug}`} style={{ fontSize: 14, color: 'var(--muted)', textDecoration: 'none' }}>{fr ? `Avis complet sur ${a1.naam} →` : `Volledige review ${a1.naam} →`}</Link>
          <Link href={`/aanbieder/${a2.slug}`} style={{ fontSize: 14, color: 'var(--muted)', textDecoration: 'none' }}>{fr ? `Avis complet sur ${a2.naam} →` : `Volledige review ${a2.naam} →`}</Link>
        </div>
      </div>
    </>
  );
}
