import type { Metadata } from 'next';
import '../globals.css';
import Navbar from '@/components/Navbar';
import HelloFreshDealBanner from '@/components/HelloFreshDealBanner';
import { hfTekst } from '@/lib/hellofreshCampagne';
import SponsoredBanner from '@/components/SponsoredBanner';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import AffiliateTracker from '@/components/AffiliateTracker';
import CodeVenster from '@/components/CodeVenster';
import ConsentScripts from '@/components/ConsentScripts';
import { Analytics } from '@vercel/analytics/next';
import { getActieveSponsoring } from '@/lib/sponsoring';
import { actieveActie } from '@/lib/acties';
import { actieveAanbieders } from '@/lib/aanbieders';
import { JAAR, LAATST_BIJGEWERKT } from '@/lib/site';
import { SITE_URL, SITE_NAAM, STANDAARD_LOCALE, ogAfbeelding } from '@/lib/seo';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';

const aantalAanbieders = actieveAanbieders.length;

// ISR: elk uur herbouwen zodat de server-datum meeschuift en tijdelijke
// gesponsorde plaatsingen automatisch verdwijnen na hun einddatum, zonder
// rebuild en zonder de browserklok te gebruiken.
export const revalidate = 3600;

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export const metadata: Metadata = {
  // Maakt relatieve URL's in openGraph en alternates mogelijk.
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Beste maaltijdbox België ${JAAR}: ${aantalAanbieders} maaltijdboxen eerlijk vergeleken`,
    template: '%s | BesteMaaltijdbox.be',
  },
  description: `Vergelijk HelloFresh, Foodbag, Marley Spoon en ${aantalAanbieders - 3} anderen op prijs, smaak en kortingen. Onafhankelijk beoordeeld · bijgewerkt ${LAATST_BIJGEWERKT} · deals tot €70.`,
  keywords: ['beste maaltijdbox belgië', 'maaltijdbox vergelijken', 'hellofresh kortingscode', 'foodbag review', `maaltijdbox ${JAAR}`],
  openGraph: {
    title: `Beste maaltijdbox België ${JAAR}: ${aantalAanbieders} maaltijdboxen eerlijk vergeleken`,
    description: `Vergelijk HelloFresh, Foodbag, Marley Spoon en ${aantalAanbieders - 3} anderen op prijs, smaak en kortingen. Onafhankelijk beoordeeld · bijgewerkt ${LAATST_BIJGEWERKT} · deals tot €70.`,
    url: '/',
    siteName: SITE_NAAM,
    locale: STANDAARD_LOCALE,
    type: 'website',
    images: [{ url: ogAfbeelding(`Beste maaltijdbox België ${JAAR}`), width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  verification: {
    google: 'dgD6dFbp4JHPwAeuIu27zU6WTq1wEII8Sj_RsjngfgA',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/favicon-180x180.png',
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const taal = locale as Locale;
  const sponsoring = getActieveSponsoring();
  const bannerActief = !!sponsoring?.plaatsingen.banner;

  return (
    <html lang={taal}>
      <head>
        {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
        {/* @ts-ignore */}
        <meta name="impact-site-verification" value="075beb09-740b-4a00-a981-14a75a9e2f6c" />
        {/* Daisycon-verificatie van media BesteMaaltijdbox.be (456334) */}
        <meta name="c4c50f11317f516" content="ed774a31a90d2a1e1e9dd48a94c9f01b" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900;1,9..144,700&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": SITE_NAAM,
            "url": SITE_URL,
            "logo": `${SITE_URL}/favicon-180x180.png`
          })}}
        />
      </head>
      <body>
        <NextIntlClientProvider>
        <Navbar />
        {/* Gesponsorde banner (Factor, daarna HelloFresh) op de plaats van de
            gewone HelloFresh-banner; die laatste verdwijnt zolang er een sponsor loopt. */}
        <SponsoredBanner active={bannerActief} partner={sponsoring?.partnerSlug} plaatsing={sponsoring?.tracking.banner} actie={sponsoring ? actieveActie(sponsoring.partnerSlug)?.teksten[taal === 'fr' ? 'fr' : 'nl'].banner : undefined} />
        {!bannerActief && <HelloFreshDealBanner tekst={hfBannerTekst(taal)} />}
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <AffiliateTracker />
        <CodeVenster />
        <ConsentScripts />
        {/* Vercel Web Analytics: telt alle bezoekers zonder cookies (geen toestemming nodig) */}
        <Analytics />
        </NextIntlClientProvider>

      </body>
    </html>
  );
}

/** Tekst van de gewone HelloFresh-banner, aangepast aan een lopende actie. */
function hfBannerTekst(taal: Locale): string | undefined {
  const actie = actieveActie('hellofresh');
  if (actie) {
    const b = actie.teksten[taal === 'fr' ? 'fr' : 'nl'].banner;
    return `🎁 ${b.pitch} ${b.korting} ${b.rest}`;
  }
  return hfTekst(taal === 'fr'
    ? '🥗 Offre HelloFresh : jusqu’à 70 € de réduction sur vos 3 premières box, appliquée automatiquement via notre lien, sans code.'
    : '🥗 HelloFresh-deal: tot €70 korting op je eerste 3 boxen — automatisch via onze link, geen code nodig.');
}
