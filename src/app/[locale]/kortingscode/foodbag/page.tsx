import KortingscodeDetail, { type KortingscodeTekst } from '@/components/KortingscodeDetail';

const TEKST: Record<'nl' | 'fr', KortingscodeTekst> = {
  nl: {
    kruimelHome: 'Home',
    kruimelCodes: 'Kortingscodes',
    kruimelNaam: 'Foodbag kortingscode',
    badge: '✓ Gecontroleerd geldig t.e.m. 31/12/2027',
    h1: 'Foodbag kortingscode 2026 — €60 korting op je eerste 3 bestellingen',
    intro: <>Met de Foodbag welkomstdeal krijg je 3x €20 korting op je eerste drie bestellingen. Totale besparing: <strong>€60</strong>. Exclusief voor nieuwe klanten — vul onze kortingscode in bij het afrekenen.</>,
    voordeelLabel: 'Jouw voordeel',
    voordeelGroot: '€60 korting',
    voordeelSub: '3x €20 over je eerste 3 bestellingen — met onze kortingscode',
    code: 'FOODBAGX60',
    codeLabel: 'Kortingscode',
    ctaTekst: 'Activeer €60 korting bij Foodbag →',
    stappenKop: 'Hoe activeer je de korting?',
    stapLabel: 'Stap',
    stappen: [
      'Klik op "Activeer €60 korting bij Foodbag" hierboven',
      'Je gaat via onze link naar Foodbag en kiest minstens 3 gerechten',
      'Vul bij het afrekenen bij "Kortingscode of cadeaubon" onze kortingscode in (klik hierboven op "Toon code")',
      'Je krijgt €20 korting op elk van je eerste 3 bestellingen',
    ],
    voorwaardenKop: 'Voorwaarden',
    voorwaarden: [
      'Geldig voor nieuwe Foodbag-klanten',
      '3x €20 korting verspreid over de eerste 3 bestellingen',
      'Geldig t.e.m. 31/12/2027',
      'Niet combineerbaar met andere acties',
      'Bezorging gratis in heel België',
    ],
    overKop: 'Waarom Foodbag?',
    overAlineas: [
      'Foodbag is een Belgische maaltijdbox die zoveel mogelijk met lokale en seizoensgebonden ingrediënten werkt. Eigendom van Colruyt Group. Je kiest uit 40 gerechten per week in twee kookstijlen (Quick & Easy en Original) of kant-en-klaar, voor 1 tot 6 personen, met gratis bezorging in heel België of afhalen bij Collect&Go. Daarmee is het een van de populairste keuzes voor Belgische gezinnen en koppels.',
    ],
    reviewTekst: 'Wat kost Foodbag per persoon na de korting? Bekijk onze rekensom in de review →',
    allesTekst: '← Alle kortingscodes bekijken',
  },
  fr: {
    kruimelHome: 'Accueil',
    kruimelCodes: 'Codes promo',
    kruimelNaam: 'Code promo Foodbag',
    badge: "✓ Validité vérifiée jusqu'au 31/12/2027",
    h1: 'Code promo Foodbag 2026 — 60 € de réduction sur vos 3 premières commandes',
    intro: <>Avec l&apos;offre de bienvenue de Foodbag, vous recevez 3 x 20 € de réduction sur vos trois premières commandes. Économie totale : <strong>60 €</strong>. Réservé aux nouveaux clients : saisissez notre code promo lors du paiement.</>,
    voordeelLabel: 'Votre avantage',
    voordeelGroot: '60 € de réduction',
    voordeelSub: '3 x 20 € sur vos 3 premières commandes — avec notre code promo',
    code: 'FOODBAGX60',
    codeLabel: 'Code promo',
    ctaTekst: 'Activer 60 € de réduction chez Foodbag →',
    stappenKop: 'Comment activer la réduction ?',
    stapLabel: 'Étape',
    stappen: [
      'Cliquez sur « Activer 60 € de réduction chez Foodbag » ci-dessus',
      'Notre lien vous amène chez Foodbag, où vous créez un compte',
      'Au paiement, saisissez notre code promo (cliquez sur « Afficher le code » ci-dessus) dans le champ du code promo',
      'Vous recevez 20 € de réduction sur chacune de vos 3 premières commandes',
    ],
    voorwaardenKop: 'Conditions',
    voorwaarden: [
      'Valable pour les nouveaux clients Foodbag',
      '3 x 20 € de réduction répartis sur les 3 premières commandes',
      "Valable jusqu'au 31/12/2027",
      'Non cumulable avec d’autres promotions',
      'Livraison gratuite dans toute la Belgique, Wallonie comprise',
    ],
    overKop: 'Pourquoi Foodbag ?',
    overAlineas: [
      "Foodbag est un box repas belge qui travaille autant que possible avec des ingrédients locaux et de saison. Il appartient au groupe Colruyt. Avec 40 plats par semaine en deux styles (Quick & Easy et Original) ou prêts à réchauffer, pour 1 à 6 personnes, et la livraison gratuite dans toute la Belgique ou le retrait chez Collect&Go, c'est l'un des choix les plus populaires auprès des familles et des couples belges.",
    ],
    reviewTekst: 'Combien coûte Foodbag par personne après la réduction ? Voir notre calcul dans l’avis →',
    allesTekst: '← Voir tous les codes promo',
  },
};

export default async function FoodbagKortingscode({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <KortingscodeDetail
      slug="foodbag"
      t={TEKST[locale === 'fr' ? 'fr' : 'nl']}
      kleur={{ accent: '#1E40AF', achtergrond: '#EFF6FF', rand: '#BFDBFE', link: '#1B4332' }}
    />
  );
}
