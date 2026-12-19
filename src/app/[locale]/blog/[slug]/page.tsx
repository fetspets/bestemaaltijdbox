import { Fragment } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/TaalLink';
import type { Locale } from '@/i18n/routing';
import { generateBlogStaticParams } from '@/lib/blog';
import { getFactorVergelijkingVoor } from '@/lib/factorVergelijkingen';
import { blogPostsVoor, blogPostVoor, aanbiederVoor, aanbiedersVoor } from '@/lib/teksten';

import GesponsordLabel from '@/components/GesponsordLabel';
import HelloFreshNovemberActie from '@/components/HelloFreshNovemberActie';
import { hfData } from '@/lib/hellofreshCampagne';
import { acties } from '@/lib/acties';
import HelloFreshGidsen from '@/components/HelloFreshGidsen';
import QuizTeaser from '@/components/QuizTeaser';
import KortingscodeBox from '@/components/KortingscodeBox';
import { buildMetadata, articleJsonLd } from '@/lib/seo';
import { maandNaarISO } from '@/lib/site';
import { lokaliseerPad } from '@/i18n/paden';
import { Blok } from '@/components/ContentBlokken';
import type { ContentBlok } from '@/lib/blokken';

const eurNl = (n: number) => '€' + n.toFixed(2).replace('.', ',');
const eurFr = (n: number) => n.toFixed(2).replace('.', ',') + ' €';

// Deals voor het conversieblok op de opzeg-pagina, per taal. In het Frans
// staat erbij welke aanbieders niet in Wallonië leveren.
const OPZEG_DEALS = {
  nl: [
    { naam: 'Factor', logo: '/logos/factor.svg', deal: 'Tot 40% op je eerste box + cadeaus', detail: 'Automatisch via onze link · korting op je eerste 4 boxen · nieuwe klanten', cta: 'Activeer Factor deal', href: '/ga/factor', kleur: '#D97706', bg: '#FFFBEB' },
    { naam: 'Foodbag', logo: '/logos/foodbag.png', deal: '€60 korting op je eerste 3 bestellingen', detail: 'Met onze kortingscode · 3x €20 · geldig t.e.m. 31/12/2027', cta: 'Activeer €60 korting', href: '/ga/foodbag', kleur: '#1E40AF', bg: '#EFF6FF' },
    { naam: 'HelloFresh', logo: '/logos/hellofresh.png', deal: 'Tot €70 korting op je eerste 3 boxen', detail: 'Automatisch via onze link · nieuwe klanten', cta: 'Activeer HelloFresh deal', href: '/ga/hellofresh', kleur: '#1B4332', bg: '#F0FDF4' },
    { naam: 'Marley Spoon', logo: '/logos/marley-spoon.png', deal: 'Meer dan 80 chef-recepten per week', detail: 'Tot €100 korting op je eerste 12 boxen · Vlaanderen en Brussel', cta: 'Bekijk Marley Spoon', href: '/ga/marley-spoon', kleur: '#7C3AED', bg: '#F5F3FF' },
    { naam: 'Foodprepper', logo: '/logos/foodprepper.png', deal: '3× €15 korting op je eerste 3 bestellingen', detail: 'Met onze kortingscode · €45 totaal · klaar in 15 minuten', cta: 'Activeer Foodprepper deal', href: '/ga/foodprepper', kleur: '#2D6A4F', bg: '#ECFDF5' },
  ],
  fr: [
    { naam: 'Factor', logo: '/logos/factor.svg', deal: 'Jusqu’à 40 % sur la première box + cadeaux', detail: 'Automatique via notre lien · nouveaux clients · livre en Wallonie', cta: "Activer l'offre Factor", href: '/ga/factor', kleur: '#D97706', bg: '#FFFBEB' },
    { naam: 'Foodbag', logo: '/logos/foodbag.png', deal: '60 € de réduction sur vos 3 premières commandes', detail: "Avec notre code promo · 3 x 20 € · valable jusqu'au 31/12/2027 · livre en Wallonie", cta: 'Activer 60 € de réduction', href: '/ga/foodbag', kleur: '#1E40AF', bg: '#EFF6FF' },
    { naam: 'HelloFresh', logo: '/logos/hellofresh.png', deal: "Jusqu'à 70 € de réduction sur vos 3 premières box", detail: 'Automatique via notre lien · nouveaux clients · livre en Wallonie', cta: "Activer l'offre HelloFresh", href: '/ga/hellofresh', kleur: '#1B4332', bg: '#F0FDF4' },
    { naam: 'Marley Spoon', logo: '/logos/marley-spoon.png', deal: 'Plus de 80 recettes de chef par semaine', detail: "Jusqu'à 100 € sur vos 12 premières box · Flandre et Bruxelles uniquement", cta: 'Découvrir Marley Spoon', href: '/ga/marley-spoon', kleur: '#7C3AED', bg: '#F5F3FF' },
    { naam: 'Foodprepper', logo: '/logos/foodprepper.png', deal: '3 x 15 € de réduction sur vos 3 premières commandes', detail: 'Avec notre code promo · 45 € au total · Flandre et Bruxelles uniquement', cta: "Activer l'offre Foodprepper", href: '/ga/foodprepper', kleur: '#2D6A4F', bg: '#ECFDF5' },
  ],
};

const UI = {
  nl: {
    sponsor: (p: string) => `Dit artikel kwam tot stand in samenwerking met ${p}. Onze scores en rangschikking blijven onafhankelijk.`,
    opzegKop: 'Overweeg je te stoppen? Misschien is overstappen slimmer.',
    opzegIntro: 'Als je maaltijdbox niet meer past — té duur, te weinig variatie, verkeerde porties — is het soms slimmer om te wisselen dan volledig te stoppen. Nieuwe klanten krijgen bij alle grote aanbieders een flinke welkomstdeal. Hieronder de beste alternatieven van dit moment.',
    opzegNoot: 'Instructies om op te zeggen vind je hieronder. Wil je liever pauzeren dan opzeggen? Dat kan bij de meeste aanbieders wekelijks via je account.',
    snellerKop: 'Op zoek naar iets snellers dan HelloFresh?',
    snellerTekst: <>Foodprepper zet binnen 15 minuten een verse maaltijd op tafel — zonder lang snijwerk. Krijg <strong>€15 korting</strong> op elk van je eerste 3 bestellingen, met onze kortingscode bij het afrekenen.</>,
    snellerCta: '€15 korting op de eerste 3 bestellingen →',
    prijsKop: (m: number) => `Prijsvoorbeeld — ${m} maaltijden per week`,
    prijsRegel1: (m: number, pp: string, tot: string) => `${m} × ${pp} = ${tot} aan maaltijden`,
    bezorgkosten: 'bezorgkosten', perWeek: 'per week', normaal: '(normaal tarief)',
    eersteWeek: 'Eerste week met 40% welkomstkorting op de maaltijden:',
    richtprijs: (m: number) => `Richtprijs op basis van ${m} maaltijden; prijzen kunnen variëren per keuze en promotie.`,
    faq: 'Veelgestelde vragen', bekijkOok: 'Bekijk ook', review: 'review', leesMeer: 'Lees meer →', leesOok: 'Lees ook', terug: '← Terug naar blog',
  },
  fr: {
    sponsor: (p: string) => `Cet article a été réalisé en collaboration avec ${p}. Nos notes et notre classement restent indépendants.`,
    opzegKop: 'Vous envisagez d’arrêter ? Changer de box est parfois plus malin.',
    opzegIntro: "Si votre box repas ne vous convient plus (trop cher, pas assez varié, mauvaises portions), il est parfois plus malin de changer que d'arrêter complètement. Les nouveaux clients reçoivent une belle offre de bienvenue chez tous les grands fournisseurs. Voici les meilleures alternatives du moment.",
    opzegNoot: 'Les instructions pour résilier se trouvent ci-dessous. Vous préférez mettre en pause plutôt que résilier ? C’est possible chaque semaine via votre compte chez la plupart des fournisseurs.',
    snellerKop: 'Vous cherchez plus rapide que HelloFresh ?',
    snellerTekst: <>Foodprepper met un repas frais sur la table en 15 minutes, sans longue découpe. Profitez de <strong>15 € de réduction</strong> sur chacune de vos 3 premières commandes, appliqués avec notre code promo. Attention : Foodprepper livre uniquement en Flandre et à Bruxelles.</>,
    snellerCta: '15 € de réduction sur les 3 premières commandes →',
    prijsKop: (m: number) => `Exemple de prix — ${m} repas par semaine`,
    prijsRegel1: (m: number, pp: string, tot: string) => `${m} × ${pp} = ${tot} de repas`,
    bezorgkosten: 'de livraison', perWeek: 'par semaine', normaal: '(tarif normal)',
    eersteWeek: 'Première semaine avec 40 % de réduction de bienvenue sur les repas :',
    richtprijs: (m: number) => `Prix indicatif sur la base de ${m} repas ; les prix peuvent varier selon vos choix et les promotions.`,
    faq: 'Questions fréquentes', bekijkOok: 'Voir aussi', review: '', leesMeer: 'Lire →', leesOok: 'À lire aussi', terug: '← Retour au blog',
  },
};

export function generateStaticParams() {
  return generateBlogStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = blogPostVoor(slug, locale as Locale);
  if (!post) return {};
  return buildMetadata({
    locale: locale as Locale,
    route: '/blog/[slug]',
    params: { slug },
    pad: `/blog/${slug}`,
    titel: post.metaTitle,
    beschrijving: post.metaDescription,
    keywords: post.keywords,
    type: 'article',
  });
}

const RIJKE_BLOKKEN = new Set<string>([
  'notitie', 'infokaarten', 'winnaar', 'topAanbieders',
  'overigeAanbieders', 'tabel', 'scenarios', 'slotCta',
]);

const ALGEMENE_BLOGS = new Set([
  'maaltijdbox-feestdagen-kerst', 'maaltijdbox-supermarkt-belgie', 'maaltijdbox-zonder-abonnement-belgie',
  'maaltijdbox-maaltijdcheques-belgie', 'maaltijdbox-of-zelf-koken-belgie', 'vegetarisch-koken-maaltijdbox',
  'maaltijdbox-starten-beginners', 'kant-en-klare-maaltijden-zonder-koken-belgie', 'gezond-eten-zonder-tijd-belgie',
  'delhaize-maaltijdbox', 'colruyt-maaltijdbox', 'hoe-maaltijdbox-opzeggen-belgie', 'maaltijdbox-student-examens',
]);

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const taal = locale as Locale;
  const post = blogPostVoor(slug, taal);
  if (!post) notFound();

  const relatedAanbieders = aanbiedersVoor(taal).filter(a => post.relatedSlugs.includes(a.slug));
  // relatedSlugs mag ook blogslugs bevatten: die komen onder "Lees ook", na de handmatige links.
  const handLinks = post.relatedLinks ?? [];
  const leesOok = [
    ...handLinks,
    ...post.relatedSlugs
      .map(s => blogPostVoor(s, taal))
      .filter((b): b is NonNullable<typeof b> => !!b && b.slug !== post.slug)
      .map(b => ({ label: b.titel, href: `/blog/${b.slug}` }))
      .filter(l => !handLinks.some(h => h.href === l.href)),
  ];
  const fr = taal === 'fr';
  const u = UI[fr ? 'fr' : 'nl'];
  const eur = fr ? eurFr : eurNl;
  // In het Frans halen we de linklabels uit de Franse titel van de doelpagina.
  const linkLabel = (l: { label: string; href: string }) => {
    if (!fr) return l.label;
    if (l.href === '/kortingscodes') return 'Tous les codes promo pour box repas';
    if (l.href.startsWith('/blog/')) return blogPostVoor(l.href.slice(6), taal)?.titel ?? l.label;
    if (l.href.startsWith('/vergelijk/')) return getFactorVergelijkingVoor(l.href.slice(11), taal)?.seoTitle ?? l.label;
    return l.label;
  };

  // Op /blog/<aanbieder>-opzeggen staat het conversieblok onder de uitleg en
  // laten we de aanbieder die je net opzegt weg uit de alternatieven.
  const opzegAanbieder = slug.endsWith('-opzeggen') ? slug.slice(0, -'-opzeggen'.length) : null;
  const opzegBlok = (

        <div style={{ background: '#F0FDF4', border: '1.5px solid #A7DFC0', borderRadius: 16, padding: '24px 20px', marginBottom: 40 }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(18px, 4vw, 24px)', fontWeight: 900, color: '#1C1C1C', marginBottom: 12 }}>
            {u.opzegKop}
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.75, color: '#374151', marginBottom: 20, maxWidth: 600 }}>
            {u.opzegIntro}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {hfData(OPZEG_DEALS[fr ? 'fr' : 'nl']).filter(a => a.href !== `/ga/${opzegAanbieder}`).map(a => (
              <div key={a.naam} style={{ background: 'white', borderRadius: 12, border: '1.5px solid #E5E7EB', padding: '16px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0, overflow: 'hidden' }}>
                  {a.logo.startsWith('/') ? <img src={a.logo} alt={a.naam} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }} /> : a.logo}
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{a.naam}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: a.kleur, marginBottom: 2 }}>{a.deal}</div>
                  <div style={{ fontSize: 12, color: '#6B7280' }}>{a.detail}</div>
                </div>
                <Link href={a.href} style={{ display: 'inline-block', background: a.kleur, color: 'white', padding: '10px 18px', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {a.cta} →
                </Link>
              </div>
            ))}
          </div>

          {!opzegAanbieder && (
            <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 16, marginBottom: 0 }}>
              {u.opzegNoot}
            </p>
          )}
        </div>
  );

  return (
    <div style={{ maxWidth: 780, margin: '0 auto', padding: '40px 20px' }}>

      {/* Breadcrumb */}
      <nav style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>
        <Link href="/" style={{ color: '#888', textDecoration: 'none' }}>Home</Link>
        {' / '}
        <Link href="/blog" style={{ color: '#888', textDecoration: 'none' }}>Blog</Link>
        {' / '}
        <span style={{ color: 'var(--ink)' }}>{post.titel}</span>
      </nav>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
          {post.gepubliceerd}
        </div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1.2, marginBottom: 16 }}>
          {post.titel}
        </h1>
        <p style={{ fontSize: 18, color: '#555', lineHeight: 1.65, borderLeft: '3px solid var(--green)', paddingLeft: 16 }}>
          {post.excerpt}
        </p>
      </div>

      {/* Sponsor-disclosure — bij betaalde/gesponsorde artikels */}
      {post.sponsor && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 10, padding: '10px 14px', marginBottom: 28 }}>
          <GesponsordLabel />
          <span style={{ fontSize: 13, color: '#92400E', lineHeight: 1.5 }}>
            {u.sponsor(post.sponsor.partner)}
          </span>
        </div>
      )}

      {/* Tijdelijke HelloFresh-actie (november) op de HelloFresh-artikels */}
      {(post.sponsor?.gaSlug === 'hellofresh' || slug === 'is-hellofresh-het-waard') && !acties.some(a => a.slug === 'hellofresh' && a.teksten.nl.blogSlug === slug) && (
        <HelloFreshNovemberActie taal={taal === 'fr' ? 'fr' : 'nl'} plaatsing="hellofresh-actie-blog" welkomAlsGeenActie />
      )}

      {/* Conversieblok — bovenaan op de algemene opzeg-pagina */}
      {slug === 'hoe-maaltijdbox-opzeggen-belgie' && opzegBlok}

      {/* Content */}
      <article style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink)' }}>
        {post.content.map((block, i) => {
          // Gedeelde blokken (tabel, winnaar, scenario's, ...) gaan naar
          // ContentBlokken; hieronder blijven de proza-blokken staan.
          if (RIJKE_BLOKKEN.has(block.type)) {
            return <Blok key={i} blok={block as ContentBlok} taal={taal} />;
          }
          if (block.type === 'h2') {
            return (
              <h2 key={i} style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 800, marginTop: 40, marginBottom: 12, color: 'var(--ink)' }}>
                {block.text}
              </h2>
            );
          }
          if (block.type === 'p') {
            if (block.html) {
              return (
                <p key={i} style={{ marginBottom: 18, marginTop: 0 }} dangerouslySetInnerHTML={{ __html: block.text }} />
              );
            }
            return (
              <p key={i} style={{ marginBottom: 18, marginTop: 0 }}>
                {block.text}
              </p>
            );
          }
          if (block.type === 'ul') {
            if (i === 3 && slug === 'hoe-maaltijdbox-opzeggen-belgie') {
              return (
                <Fragment key={i}>
                  <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
                    {block.items.map((item, j) => (
                      <li key={j} style={{ marginBottom: 8 }}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ background: '#F0FDF4', border: '1.5px solid #A7DFC0', borderRadius: 12, padding: '20px', marginBottom: 16, marginTop: 8 }}>
                    <p style={{ fontWeight: 800, fontSize: 16, color: '#1C1C1C', marginBottom: 8, marginTop: 0 }}>
                      {u.snellerKop}
                    </p>
                    <p style={{ fontSize: 14, lineHeight: 1.75, color: '#374151', marginBottom: 16, marginTop: 0 }}>
                      {u.snellerTekst}
                    </p>
                    <a data-plaatsing="blog-foodprepper-box"
                      href="/ga/foodprepper"
                      target="_blank"
                      rel="noopener sponsored nofollow"
                      style={{ display: 'inline-block', background: '#2D6A4F', color: 'white', padding: '10px 18px', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none' }}
                    >
                      {u.snellerCta}
                    </a>
                  </div>
                </Fragment>
              );
            }
            return (
              <ul key={i} style={{ paddingLeft: 20, marginBottom: 16 }}>
                {block.items.map((item, j) => (
                  <li key={j} style={{ marginBottom: 8 }}>{item}</li>
                ))}
              </ul>
            );
          }
          if (block.type === 'cta') {
            const doelSlug = block.slug ?? post.sponsor?.gaSlug ?? 'factor';
            // Een CTA naar een specifieke aanbieder krijgt diens merkkleur;
            // de gesponsorde variant houdt zijn eigen accent.
            const kleur = block.slug ? (aanbiederVoor(block.slug, taal)?.merkKleur ?? '#1B4332') : '#B45309';
            return (
              <div key={i} style={{ margin: '24px 0' }}>
                <Link data-plaatsing="blog-cta" href={`/ga/${doelSlug}`} rel="noopener sponsored nofollow" style={{ display: 'inline-block', background: kleur, color: 'white', padding: '13px 24px', borderRadius: 10, fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>
                  {block.tekst} →
                </Link>
              </div>
            );
          }
          if (block.type === 'afbeelding') {
            const img = <img src={block.src} alt={block.alt} loading="lazy" style={{ display: 'block', width: '100%', maxWidth: 500, height: 'auto', borderRadius: 14, margin: '0 auto' }} />;
            return (
              <div key={i} style={{ margin: '24px 0' }}>
                {block.link && post.sponsor
                  ? <a data-plaatsing="blog-afbeelding" href={`/ga/${post.sponsor.gaSlug}`} rel="noopener sponsored nofollow">{img}</a>
                  : img}
              </div>
            );
          }
          if (block.type === 'codebox') {
            return <KortingscodeBox key={i} partnerSlug={post.sponsor?.gaSlug} ctaTekst={block.tekst} taal={taal} />;
          }
          if (block.type === 'prijsvoorbeeld') {
            const f = aanbiederVoor(post.sponsor?.gaSlug ?? 'factor', taal);
            if (!f) return null;
            const maaltijden = 6;
            const maaltijdKost = maaltijden * f.prijsPerPortie;
            const bezorg = f.bezorgkosten ?? 0;
            const week = maaltijdKost + bezorg;
            const eersteWeek = maaltijdKost * 0.6 + bezorg; // 40% welkomstkorting op de maaltijden, bezorging apart
            return (
              <div key={i} style={{ background: '#F9FAFB', border: '1px solid var(--rule)', borderRadius: 12, padding: '18px 20px', margin: '24px 0' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 800, fontSize: 16, marginBottom: 8 }}>{u.prijsKop(maaltijden)}</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 15, lineHeight: 1.8 }}>
                  <li>{u.prijsRegel1(maaltijden, eur(f.prijsPerPortie), eur(maaltijdKost))}</li>
                  <li>+ {eur(bezorg)} {u.bezorgkosten} = <strong>{eur(week)} {u.perWeek}</strong> {u.normaal}</li>
                  <li>{u.eersteWeek} <strong>{eur(eersteWeek)}</strong></li>
                </ul>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>{u.richtprijs(maaltijden)}</div>
              </div>
            );
          }
          return null;
        })}
      </article>

      {opzegAanbieder && <div style={{ marginTop: 40 }}>{opzegBlok}</div>}

      {post.faq && post.faq.length > 0 && (
        <div style={{ marginTop: 40, marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 900, marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>
            {post.faqKop ?? u.faq}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
            {post.faq.map(({ q, a }) => (
              <div key={q} style={{ background: 'white', borderRadius: 12, padding: 20, border: '1px solid var(--rule)' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{q}</div>
                <div style={{ fontSize: 14, lineHeight: 1.7, color: '#4B5563' }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Algemene artikels (geen specifieke aanbieder): verwijzing naar de keuzetest */}
      {ALGEMENE_BLOGS.has(slug) && <QuizTeaser taal={taal === 'fr' ? 'fr' : 'nl'} />}

      {/* HelloFresh-artikels: interne links naar de kortingscodepagina en de gidsen */}
      {(slug.includes('hellofresh')) && (
        <div style={{ marginTop: 40 }}>
          <HelloFreshGidsen taal={taal === 'fr' ? 'fr' : 'nl'} huidig={`/blog/${slug}`} />
        </div>
      )}

      {/* Related providers */}
      {relatedAanbieders.length > 0 && (
        <section style={{ marginTop: 48, paddingTop: 32, borderTop: '2px solid var(--rule)' }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 800, marginBottom: 20, color: 'var(--ink)' }}>
            {u.bekijkOok}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {relatedAanbieders.map(a => (
              <Link key={a.slug} href={`/aanbieder/${a.slug}`} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                border: '2px solid var(--rule)',
                borderRadius: 10,
                textDecoration: 'none',
                color: 'var(--ink)',
                fontSize: 14,
                fontWeight: 600,
              }}>
                <span>{fr ? `Avis ${a.naam}` : `${a.naam} review`}</span>
                <span style={{ color: 'var(--green)' }}>{u.leesMeer}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Lees ook — contextuele links naar andere blogs/pagina's */}
      {leesOok.length > 0 && (
        <section style={{ marginTop: 32 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 800, marginBottom: 20, color: 'var(--ink)' }}>
            {u.leesOok}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {leesOok.map(l => (
              <Link key={l.href} href={l.href} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 16px', border: '2px solid var(--rule)', borderRadius: 10, textDecoration: 'none', color: 'var(--ink)', fontSize: 14, fontWeight: 600 }}>
                <span>{linkLabel(l)}</span>
                <span style={{ color: 'var(--green)', whiteSpace: 'nowrap' }}>{u.leesMeer}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Interne link naar de homepage met het hoofdzoekwoord als ankertekst */}
      <div style={{ marginTop: 40, padding: '16px 18px', background: 'var(--cream)', border: '1px solid var(--rule)', borderRadius: 12, fontSize: 15 }}>
        {fr ? 'Vous cherchez le box repas qui vous convient ? ' : 'Op zoek naar de maaltijdbox die bij jou past? '}
        <Link href="/" style={{ color: '#1B4332', fontWeight: 700, textDecoration: 'underline' }}>
          {fr ? 'Comparez tous les box repas en Belgique' : 'Vergelijk alle maaltijdboxen in België'}
        </Link>
      </div>

      {/* Back to blog */}
      <div style={{ marginTop: 40 }}>
        <Link href="/blog" style={{ fontSize: 14, fontWeight: 600, color: 'var(--green)', textDecoration: 'none' }}>
          {u.terug}
        </Link>
      </div>


      {post.faq && post.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: post.faq.map(({ q, a }) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              })),
            }),
          }}
        />
      )}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd({
            titel: post.titel,
            beschrijving: post.metaDescription,
            pad: lokaliseerPad(`/blog/${post.slug}`, taal),
            gepubliceerd: post.datumISO ?? maandNaarISO(post.gepubliceerd),
            locale: taal,
          })),
        }}
      />
    </div>
  );
}
