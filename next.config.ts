import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // www naar niet-www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.bestemaaltijdbox.be' }],
        destination: 'https://bestemaaltijdbox.be/:path*',
        permanent: true,
      },
      // Overzichtspaden zonder eigen pagina (Search Console meldde ze als 404, dec 2026)
      { source: '/aanbieder', destination: '/', permanent: true },
      { source: '/vergelijk', destination: '/', permanent: true },
      { source: '/fr/fournisseur', destination: '/fr', permanent: true },
      { source: '/fr/comparatif', destination: '/fr', permanent: true },
      // "/portie" werd door Google uit prijsteksten als "€4,75/portie" gehaald
      { source: '/portie', destination: '/gids/goedkoopste-maaltijdbox-belgie', permanent: true },
      // Oude aanbieders doorsturen naar Foodbag
      {
        source: '/aanbieder/smartmat',
        destination: '/aanbieder/foodbag',
        permanent: true,
      },
      {
        source: '/aanbieder/15gram',
        destination: '/aanbieder/foodbag',
        permanent: true,
      },
      // Verwijderde gidsen → bijbehorende /voor/ pagina's
      {
        source: '/gids/maaltijdbox-voor-gezinnen',
        destination: '/voor/gezin',
        permanent: true,
      },
      {
        source: '/gids/beste-maaltijdbox-voor-singles',
        destination: '/voor/singles',
        permanent: true,
      },
      {
        source: '/gids/beste-biologische-maaltijdbox-belgie',
        destination: '/voor/bio',
        permanent: true,
      },
      // Duplicate maaltijdcheques gidspagina → blogpagina
      {
        source: '/gids/maaltijdbox-betalen-met-maaltijdcheques',
        destination: '/blog/maaltijdbox-maaltijdcheques-belgie',
        permanent: true,
      },
      // Verlopen GreenPan-actiepagina → HelloFresh kortingscodepagina
      {
        source: '/hellofresh-greenpan-kortingscode',
        destination: '/kortingscode/hellofresh',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
