import type { Aanbieder } from '../aanbieders';

/**
 * Franse teksten per aanbieder.
 *
 * Dit is bewust GEEN vertaling van de Nederlandse tekst. De Franstalige lezer
 * zit grotendeels in Wallonië en Brussel, en daar geldt een ander verhaal:
 * Marley Spoon, Foodprepper en Ekomenu leveren niet in Wallonië. Een letterlijk
 * vertaalde pagina zou die lezer boxen aanraden die hij niet kan bestellen —
 * en zou voor Google bovendien duplicate content zijn van de Nederlandse versie.
 *
 * Alleen tekstvelden staan hier. Prijzen, scores, bezorgkosten, status en
 * affiliate-links komen uit aanbieders.ts en zijn taalonafhankelijk.
 */

/** De tekstvelden die per taal verschillen. */
export type AanbiederTeksten = Pick<
  Aanbieder,
  | 'tagline'
  | 'beschrijving'
  | 'uitgebreideReview'
  | 'kenmerken'
  | 'pros'
  | 'cons'
  | 'besteVoor'
  | 'opzegTermijn'
> &
  Partial<Pick<Aanbieder, 'seoTitle' | 'seoDescription' | 'ctaSubtekst' | 'ctaTekst' | 'ctaTekst2' | 'kortingsCode' | 'badge' | 'bioLabel'>>;

export const aanbiedersFr: Record<string, AanbiederTeksten> = {
  hellofresh: {
    badge: { label: '⭐ Meilleur choix', bg: '#E8F5EE', color: '#1B4332' },
    kortingsCode: {
      code: null,
      bedrag: "jusqu'à 70 € de réduction",
      bedragKort: "jusqu'à 70 €",
      deal: "jusqu'à 70 € de réduction sur vos 3 premières box",
      voorwaarden: "Réservé aux nouveaux clients · réparti sur vos 3 premières box · automatique via le lien · résiliable chaque semaine · livre dans tout le pays",
      beschrijving: "Les nouveaux clients reçoivent jusqu'à 70 € de réduction sur leurs trois premières box : 45 € sur la box 1, 15 € sur la box 2 et 10 € sur la box 3. La réduction est appliquée automatiquement via notre lien — aucun code à saisir. HelloFresh livre dans les trois régions, Wallonie comprise.",
    },
    tagline: 'Leader du marché — livre partout en Belgique, Wallonie comprise',
    beschrijving:
      "HelloFresh est le box repas le plus utilisé en Belgique, et l'un des rares à livrer dans les trois régions. Avec plus de 80 recettes par semaine, la première livraison offerte et un abonnement que vous pouvez mettre en pause chaque semaine, c'est le point de départ le plus sûr si vous habitez en Wallonie.",
    opzegTermijn: "5 jours avant la livraison",
    uitgebreideReview: {
      intro:
        "Si vous cherchez un box repas en Wallonie, la liste des candidats est plus courte qu'il n'y paraît : sur les huit fournisseurs actifs en Belgique, trois ne livrent qu'en Flandre et à Bruxelles. HelloFresh fait partie de ceux qui couvrent tout le territoire, et c'est en grande partie ce qui explique sa position.",
      testervaring:
        "Les retours d'utilisateurs sont constants sur la livraison : colis réfrigéré, bien emballé, à l'heure. Les fiches recettes sont claires, avec photos et étapes numérotées, et existent en français — un point qui n'est pas acquis chez tous les concurrents. Comptez 25 à 40 minutes de préparation. Le reproche qui revient : davantage d'emballage plastique que chez les acteurs locaux.",
      voorWie:
        "HelloFresh convient aux couples, aux familles et aux personnes seules qui veulent varier sans y consacrer une soirée. La variété (80+ recettes) permet de composer autour des goûts de chacun. Moins indiqué si vous tenez au circuit court ou au bio : l'approvisionnement est international, ce qui explique aussi le prix.",
      hoeWerktHet:
        "Vous composez votre box sur hellofresh.be : nombre de personnes (1 à 6) et nombre de repas par semaine (2 à 5 ; au moins 3 pour une personne). Chaque semaine, vous choisissez vous-même vos recettes parmi plus de 50, variantes en plus. La première livraison est offerte, ensuite 5,99 € par box, et plusieurs jours sont proposés. Pause ou résiliation jusqu'à la date limite, 3 à 6 jours avant la livraison suivante.",
      vergelijking:
        "Face à Foodbag, HelloFresh est moins cher mais moins local — les deux livrent en Wallonie. Marley Spoon propose des recettes plus travaillées mais ne livre pas au sud du pays, ce qui le sort d'office de la comparaison pour une grande partie des lecteurs francophones. Pour un premier essai avec réduction, HelloFresh reste l'option la plus accessible.",
      eindoordeel:
        "HelloFresh mérite sa première place, et davantage encore pour un lecteur wallon : c'est la combinaison la plus complète de couverture nationale, de choix et de prix. La réduction de bienvenue rend le test peu risqué.",
    },
    kenmerken: ['✓ 1re livraison offerte', '✓ Résiliable chaque semaine', '✓ 80+ recettes/semaine', '✓ Livre en Wallonie'],
    pros: [
      "Livre dans toute la Belgique, Wallonie comprise",
      'Un très large choix de recettes (80+ par semaine)',
      'Première livraison offerte',
      'Pause et résiliation flexibles',
      'Fiches recettes et service client en français',
    ],
    cons: [
      'Ingrédients non belges',
      'Plus de plastique que chez les acteurs locaux',
      'Prix standard élevé après la période de bienvenue',
      'Livraison de 5,99 € par box après la première, avec un supplément pour certains créneaux et régions',
    ],
    besteVoor: 'le meilleur choix global, surtout en Wallonie',
    ctaSubtekst: "jusqu'à 70 € de réduction sur vos 3 premières box — appliqué automatiquement via notre lien",
    seoTitle: 'HelloFresh avis (2026) : que vaut-il vraiment en Belgique ?',
    seoDescription:
      "HelloFresh vaut-il son prix en Belgique ? Ce que coûte vraiment une box après la réduction, combien de recettes vous avez au choix, et notre verdict honnête.",
  },

  foodbag: {
    badge: { label: '🇧🇪 Choix belge', bg: '#DBEAFE', color: '#1E40AF' },
    kortingsCode: {
      code: 'FOODBAGX60',
      bedrag: "60 € de réduction",
      bedragKort: "60 € au total",
      deal: "3 × 20 € de réduction sur vos 3 premières commandes",
      voorwaarden: "Réservé aux nouveaux clients · avec notre code promo · valable jusqu’au 31/12/2027 · 3 × 20 € sur les 3 premières commandes · livre en Wallonie",
      beschrijving: "Recevez 3 × 20 € de réduction répartis sur vos trois premières commandes Foodbag, soit 60 € d'économie. Utilisez notre code promo lors du paiement. Livraison gratuite dans tout le pays.",
    },
    tagline: 'Ingrédients locaux et de saison — livre aussi en Wallonie',
    beschrijving:
      "Foodbag travaille autant que possible avec des ingrédients locaux et de saison et livre gratuitement dans tout le pays, Wallonie comprise. Vous composez vous-même votre box parmi 40 plats par semaine, en deux styles (Quick & Easy et Original) ou prêts à réchauffer, pour 1 à 6 personnes, avec ou sans abonnement. Plus cher que la moyenne.",
    opzegTermijn: 'aucun abonnement obligatoire',
    uitgebreideReview: {
      intro:
        "Foodbag appartient au groupe Colruyt et travaille autant que possible avec des ingrédients locaux et de saison. Pour un lecteur wallon, c'est surtout l'un des rares acteurs vraiment locaux qui livrent au sud du pays.",
      testervaring:
        "La fraîcheur est le point fort qui revient le plus souvent, en particulier sur les légumes et la viande. Les livreurs sont internes, ce qui se voit sur la régularité des créneaux. Depuis janvier 2027, Foodbag propose deux styles : Quick & Easy, à table en 30 minutes, et Original, pour qui cherche de l'inspiration. Les plats végétariens se trouvent dans les deux styles, et il existe aussi des plats prêts à réchauffer. Le prix par portion est parmi les plus élevés du marché : c'est le compromis assumé.",
      voorWie:
        "Pour qui veut manger belge et local, et accepte de payer davantage pour cela. Entre Quick & Easy, Original et les plats prêts à réchauffer, chacun trouve son compte si les goûts divergent dans le ménage. Moins indiqué si le budget est le critère principal.",
      hoeWerktHet:
        "Vous commandez sur foodbag.be ou dans l'application Foodbag (iOS et Android), avec ou sans abonnement. Vous composez entièrement votre box parmi 40 plats par semaine, pour 1 à 6 personnes par plat. La livraison est gratuite dans toute la Belgique, Wallonie comprise, du vendredi au mardi selon votre région. Vous pouvez aussi retirer votre box dans un point Collect&Go et payer en titres-repas Pluxee, Monizze ou Edenred.",
      vergelijking:
        "Foodbag est plus cher que HelloFresh mais nettement plus local. Face à Foodprepper, qui appartient au même groupe, la différence est le temps : Foodprepper vise 15 minutes, Foodbag une vraie séance de cuisine — mais Foodprepper ne livre pas en Wallonie, ce qui tranche la question pour beaucoup de lecteurs.",
      eindoordeel:
        "Le meilleur compromis pour qui veut du belge et du frais avec une livraison nationale. Le prix reste le principal frein.",
      prijsTabel: [
        { box: 'Box 1', normaal: '62,27 €', korting: '20 €', betaal: '42,27 €', besparing: '20,00 €' },
        { box: 'Box 2', normaal: '62,27 €', korting: '20 €', betaal: '42,27 €', besparing: '20,00 €' },
        { box: 'Box 3', normaal: '62,27 €', korting: '20 €', betaal: '42,27 €', besparing: '20,00 €' },
        { box: 'Box 4', normaal: '62,27 €', korting: '—', betaal: '62,27 €', besparing: '—' },
        { box: 'Total', normaal: '249,08 €', korting: '—', betaal: '189,08 €', besparing: '60,00 €' },
      ],
      prijsUitleg: "Par personne, cela revient à 7,05 € par repas dans vos trois premières box, puis 10,38 €. Après la période de bienvenue, vous payez à deux, avec 3 plats par semaine, 62,27 € par box, soit environ 249 € par mois. La livraison est toujours gratuite, rien ne s'ajoute donc, et vous n'êtes lié à aucun abonnement. Plus vous commandez de portions, plus le prix par portion baisse : à 4 personnes ou avec plus de plats, il passe sous les 10,38 €. Le prix de départ de 50,60 € vaut pour 3 plats pour 1 personne. Votre prix exact s'affiche dans votre panier sur foodbag.be, sans devoir commander.",
    },
    kenmerken: ['🇧🇪 Local et de saison', '✓ Livraison gratuite', '✓ Avec ou sans abonnement', '✓ Livre en Wallonie'],
    pros: [
      'Ingrédients locaux et de saison',
      'Livre gratuitement dans toute la Belgique, Wallonie comprise, ou retrait Collect&Go',
      'Aucun abonnement obligatoire, paiement en titres-repas possible',
      'Pour 1 à 6 personnes',
      'Quick & Easy, Original et plats prêts à réchauffer',
    ],
    cons: ['Prix par portion élevé', 'Moins de recettes par semaine que HelloFresh'],
    besteVoor: 'manger belge et local avec livraison nationale',
    ctaSubtekst: '3 × 20 € de réduction · avec notre code promo lors du paiement',
    seoTitle: 'Foodbag avis et prix (2026) : combien coûte le box belge ?',
    seoDescription:
      "Combien payez-vous vraiment par personne chez Foodbag, avec et sans réduction de bienvenue ? Notre calcul, ce qui change après les premières box, et la livraison en Wallonie.",
  },

  'marley-spoon': {
    badge: { label: '👨‍🍳 Pour les passionnés de cuisine', bg: '#F3E8FF', color: '#7C3AED' },
    ctaTekst: 'Découvrir Marley Spoon',
    ctaTekst2: "Voir l'offre de bienvenue",
    kortingsCode: {
      code: null,
      bedrag: "jusqu'à 100 €",
      bedragKort: "jusqu'à 100 €",
      deal: "Jusqu'à 100 € de réduction sur vos 12 premières box",
      nietGegarandeerd: true,
      voorwaarden: "Offre de Marley Spoon (pas un code de notre part) · nouveaux clients · répartie sur 12 box · résiliable · livraison 6,99 €/commande · Flandre et Bruxelles uniquement · situation au 2 décembre 2026",
      beschrijving: "Marley Spoon offre lui-même jusqu'à 100 € de réduction aux nouveaux clients, répartis sur les 12 premières box. Ce n'est pas un code exclusif : l'offre s'affiche en haut de marleyspoon.be. Vérifiez au paiement que la réduction figure dans votre panier. La livraison coûte 6,99 € par commande. Attention : pas de livraison en Wallonie.",
    },
    tagline: 'Recettes de chef — mais pas de livraison en Wallonie',
    beschrijving:
      "Marley Spoon propose les recettes les plus travaillées de notre comparatif. Attention toutefois : la livraison est limitée à la Flandre et à Bruxelles. Si vous habitez en Wallonie, ce fournisseur n'est pas une option.",
    opzegTermijn: '5 jours avant la livraison',
    uitgebreideReview: {
      prijsTabelIntro: "Prix normal pour 2 personnes / 3 repas par semaine. Selon Marley Spoon, les nouveaux clients reçoivent jusqu'à 100 € de réduction, répartis sur les 12 premières box ; la réduction par box est donc plus faible.",
      prijsTabel: [
        { box: 'Semaine 1', normaal: '46,74 € + 6,99 € de livraison', korting: '—', betaal: '53,73 €', besparing: '—' },
        { box: 'Semaine 2', normaal: '46,74 € + 6,99 € de livraison', korting: '—', betaal: '53,73 €', besparing: '—' },
        { box: 'Semaine 3', normaal: '46,74 € + 6,99 € de livraison', korting: '—', betaal: '53,73 €', besparing: '—' },
        { box: 'Semaine 4', normaal: '46,74 € + 6,99 € de livraison', korting: '—', betaal: '53,73 €', besparing: '—' },
        { box: 'Total', normaal: '214,92 €', korting: '—', betaal: '214,92 €', besparing: '—' },
      ],
      prijsUitleg: "Au tarif normal, vous payez à deux, avec 3 repas par semaine, 46,74 € par box plus 6,99 € de livraison, soit 214,92 € par mois (4 × 53,73 €). Est-ce cher par rapport aux courses classiques ? Oui. Mais les clients de Marley Spoon citent toujours les mêmes raisons : pas de gaspillage, plus besoin de réfléchir chaque jour au menu, et le temps gagné en évitant le magasin tous les soirs. Attention : Marley Spoon ne livre qu'en Flandre et à Bruxelles.",
      nietGeschiktVoor: [
        "Vous habitez en Wallonie : Marley Spoon n'y livre pas, uniquement en Flandre et à Bruxelles.",
        'Vous avez peu de temps pour cuisiner : comptez 45 à 60 minutes par recette.',
        'Vous cherchez le box repas le moins cher : au tarif normal, vous payez à peu près autant que chez HelloFresh, mais la réduction de bienvenue est répartie sur 12 box.',
        'Vous cuisinez pour de jeunes enfants aux goûts simples : les recettes sont parfois complexes ou plus relevées.',
        'Vous voulez choisir vos ingrédients à la carte : vous choisissez dans un menu, pas ingrédient par ingrédient.',
      ],
      faq: [
        {
          vraag: 'Puis-je résilier Marley Spoon après la première box ?',
          antwoord: "Oui. Marley Spoon est résiliable chaque semaine, sans durée minimale ni frais de résiliation. Vous arrêtez ou suspendez votre abonnement via votre compte : si vous le faites avant la date limite hebdomadaire, aucune nouvelle box n'est créée.",
        },
        {
          vraag: 'Marley Spoon livre-t-il dans ma commune ?',
          antwoord: "Marley Spoon livre en Flandre et dans la Région de Bruxelles-Capitale. La Wallonie n'est actuellement pas desservie. Vous hésitez pour votre code postal ? Saisissez-le sur le site de Marley Spoon : vous verrez tout de suite si la livraison est possible.",
        },
      ],
      intro:
        "Disons-le d'emblée : Marley Spoon ne livre pas en Wallonie. Si vous habitez au sud du pays, cet avis n'a d'intérêt que pour comprendre ce que vous ne pouvez pas commander. À Bruxelles, en revanche, l'offre est disponible et vaut le détour.",
      testervaring:
        "C'est la meilleure note de goût de notre comparatif. Les recettes demandent plus de technique et davantage de temps — 45 à 60 minutes plutôt que 30 — mais le résultat s'en ressent. Les mélanges d'épices et la qualité des produits se situent au-dessus de la moyenne. Frais de livraison de 6,99 € par commande, à intégrer au calcul.",
      voorWie:
        "Pour les Bruxellois et les Flamands qui considèrent la cuisine comme un moment en soi. À éviter si vous cherchez la rapidité, si le budget est serré, ou si vous habitez en Wallonie — la livraison n'y est tout simplement pas proposée.",
      hoeWerktHet:
        "Commande sur marleyspoon.be, choix des recettes chaque semaine, pause ou résiliation jusqu'à 5 jours avant la livraison. Les frais de port de 6,99 € s'ajoutent au prix par portion.",
      vergelijking:
        "Marley Spoon bat HelloFresh sur le goût et la profondeur culinaire, mais perd sur le prix, la livraison et la couverture géographique. Pour un lecteur francophone hors Bruxelles, la comparaison s'arrête à la zone de livraison.",
      eindoordeel:
        "Excellent produit, disponibilité limitée. À Bruxelles, c'est le choix des amateurs de cuisine. En Wallonie, tournez-vous vers Foodbag ou HelloFresh.",
    },
    kenmerken: ['👨‍🍳 Recettes de chef', '⚠️ Pas de livraison en Wallonie', '✓ 80+ recettes/semaine', '+ 6,99 € de livraison'],
    pros: [
      'La meilleure note de goût du comparatif',
      'Recettes plus travaillées et plus variées',
      'Grand choix hebdomadaire',
    ],
    cons: [
      'Ne livre pas en Wallonie — Flandre et Bruxelles uniquement',
      'Frais de livraison de 6,99 € par commande',
      'Temps de préparation plus long (45 à 60 minutes)',
    ],
    besteVoor: 'les amateurs de cuisine à Bruxelles et en Flandre',
    ctaSubtekst: "jusqu'à 100 € sur vos 12 premières box · vérifiez votre code postal",
    seoTitle: 'Marley Spoon avis (2026) : livre-t-il en Wallonie ?',
    seoDescription:
      "Marley Spoon ne livre qu'en Flandre et à Bruxelles. Notre avis complet : qualité des recettes, prix, frais de livraison et alternatives pour la Wallonie.",
  },

  foodprepper: {
    badge: { label: '⚡ Le plus rapide', bg: '#ECFDF5', color: '#2D6A4F' },
    ctaTekst: 'Voir Foodprepper',
    kortingsCode: {
      code: 'FOODPREPX45',
      bedrag: "3 × 15 € de réduction",
      bedragKort: "45 € au total",
      deal: "3 × 15 € de réduction sur vos 3 premières commandes",
      voorwaarden: "Réservé aux nouveaux clients · avec notre code promo · 3 × 15 € sur les 3 premières commandes · sans abonnement · Flandre et Bruxelles uniquement",
      beschrijving: "Recevez 15 € de réduction sur chacune de vos trois premières commandes, soit 45 € d'économie. Utilisez notre code promo lors du paiement. Prêt en quinze minutes grâce aux ingrédients préparés. Attention : pas de livraison en Wallonie.",
    },
    tagline: 'Prêt en 15 minutes — Flandre et Bruxelles uniquement',
    beschrijving:
      "Foodprepper livre des ingrédients déjà préparés : légumes précuits, viande marinée, sauces prêtes. Vous assemblez en un quart d'heure. La livraison est toutefois limitée à la Flandre et à Bruxelles — pas de Wallonie.",
    opzegTermijn: 'aucun abonnement obligatoire',
    uitgebreideReview: {
      prijsUitleg: "Foodprepper applique un système de prix flexible, sans engagement minimum. Vous payez par repas ou par box, selon votre choix. Les prix varient : vérifiez l'offre actuelle sur foodprepper.be, car ils peuvent changer.\n\nLes nouveaux clients reçoivent trois fois 15 € de réduction sur leurs trois premières commandes, soit 45 € d'avantage au maximum. La réduction est appliquée avec notre code promo. Attention : Foodprepper livre uniquement en Flandre et à Bruxelles.",
      nietGeschiktVoor: [
        'Vous habitez en Wallonie : Foodprepper livre uniquement en Flandre et dans la Région de Bruxelles-Capitale.',
        "Vous cherchez une vraie expérience de cuisine : la découpe et la préparation sont déjà faites, le plaisir de cuisiner est donc plus limité.",
        "Vous voulez l'option la moins chère du marché : Foodprepper n'est pas le choix le plus économique du comparatif.",
        'Vous attendez plus de 20 recettes par semaine : le menu change, mais il est plus limité que chez HelloFresh ou Foodbag.',
      ],
      faq: [
        {
          vraag: 'Foodprepper est-il cher ?',
          antwoord: "Foodprepper n'est ni le box repas le moins cher de Belgique, ni le plus cher. Pour 2 personnes et 3 dîners, nous arrivons à 58,00 € (environ 9,67 € la portion, panier du 22 décembre 2026), livraison gratuite comprise. Le prix varie selon les plats et la commande minimum est de 55 €. Les nouveaux clients profitent d'une réduction de bienvenue : 3 x 15 € sur les 3 premières commandes (jusqu'à 45 €), appliquée avec notre code promo. Les prix actuels sont sur foodprepper.be et peuvent changer.",
        },
        {
          vraag: 'Puis-je commander sans abonnement ?',
          antwoord: "Oui. L'abonnement n'est pas obligatoire chez Foodprepper. Vous pouvez commander une seule fois, ou choisir une livraison chaque semaine ou toutes les deux semaines. Pause et résiliation sont libres, sans pénalité ni préavis.",
        },
        {
          vraag: 'Foodprepper livre-t-il en Wallonie ?',
          antwoord: "Non. Foodprepper livre actuellement uniquement en Flandre et dans la Région de Bruxelles-Capitale. La Wallonie n'est pas desservie. Vérifiez sur foodprepper.be si votre code postal est dans la zone de livraison.",
        },
        {
          vraag: 'Quelle est la différence avec Foodbag ?',
          antwoord: "Foodprepper et Foodbag appartiennent à la même maison mère (Smartmat NV, groupe Colruyt), mais visent un usage différent. Foodbag est un box à cuisiner classique, avec 25 à 35 minutes de préparation et un large choix de recettes, et il livre aussi en Wallonie. Foodprepper mise sur la rapidité : prêt en 15 minutes grâce à des légumes précuits, de la viande marinée et des sauces déjà préparées. Foodprepper propose aussi petit-déjeuner, lunch et snacks via le menu du jour et le marché frais.",
        },
        {
          vraag: 'En combien de temps reçois-je ma box ?',
          antwoord: 'Foodprepper livre chaque semaine le dimanche ou le lundi, au frais et à domicile. Vous commandez sur foodprepper.be avant la date limite de la semaine. La livraison est gratuite.',
        },
      ],
      intro:
        "Foodprepper est la formule la plus rapide du marché belge, mais sa zone de livraison couvre uniquement la Flandre et la Région de Bruxelles-Capitale. Pour un lecteur wallon, c'est rédhibitoire ; pour un Bruxellois pressé, c'est probablement le meilleur rapport temps-qualité.",
      testervaring:
        "Le gain de temps est réel : le travail de découpe et de marinade est déjà fait, il reste à cuire et assembler. Quinze minutes suffisent, sans planche à découper ni vaisselle en pile. La contrepartie est un menu plus restreint que chez HelloFresh, et une offre qui change d'une semaine à l'autre.",
      voorWie:
        "Pour les Bruxellois et Flamands qui disposent de peu de temps en semaine et veulent aussi couvrir le petit-déjeuner et le midi via un seul fournisseur. Sans objet si vous habitez en Wallonie.",
      hoeWerktHet:
        "Commande sur foodprepper.be sans abonnement obligatoire, avec un minimum de commande de 55 €. La livraison est gratuite. Vous commandez ponctuellement ou chaque semaine, à votre rythme.",
      vergelijking:
        "Foodprepper et Foodbag appartiennent au même groupe mais visent des usages opposés : quinze minutes contre une vraie séance de cuisine. Foodbag livre en Wallonie, Foodprepper non — ce qui tranche pour une bonne partie des lecteurs francophones.",
      eindoordeel:
        "Le choix le plus efficace pour Bruxelles et la Flandre. En Wallonie, il faut se tourner vers Factor pour du prêt-à-réchauffer ou vers Foodbag pour du frais à cuisiner.",
    },
    kenmerken: ['⚡ Prêt en 15 minutes', '⚠️ Pas de livraison en Wallonie', '✓ Sans abonnement', '✓ Livraison gratuite'],
    pros: [
      'La formule la plus rapide : 15 minutes',
      'Aucun abonnement, aucun préavis',
      'Livraison gratuite',
      'Couvre aussi petit-déjeuner et déjeuner',
    ],
    cons: [
      'Ne livre pas en Wallonie — Flandre et Bruxelles uniquement',
      'Menu plus restreint que la concurrence',
      'Minimum de commande de 55 €',
    ],
    besteVoor: 'les soirées pressées à Bruxelles et en Flandre',
    ctaSubtekst: '3 × 15 € de réduction · avec notre code promo lors du paiement',
    seoTitle: 'Foodprepper avis (2026) : livre-t-il en Wallonie ?',
    seoDescription:
      "Foodprepper prépare vos repas en 15 minutes, mais ne livre qu'en Flandre et à Bruxelles. Notre avis : prix, qualité et alternatives pour la Wallonie.",
  },

  factor: {
    kortingsCode: {
      code: null,
      bedrag: "jusqu’à 40 % de réduction + cadeaux",
      bedragKort: "jusqu’à 40 % + cadeaux",
      deal: "Jusqu’à 40 % sur votre première box, une réduction sur les box 2 à 4 et un cadeau avec les box 2 à 5",
      voorwaarden: "Réservé aux nouveaux clients · automatique via notre lien · réduction sur vos 4 premières box · cadeaux avec les box 2 à 5, dans les 9 semaines · livre dans tout le pays",
      beschrijving: "La réduction est appliquée automatiquement via notre lien — aucun code à saisir. Jusqu’à 40 % sur votre première box, puis une réduction plus petite sur les box 2 à 4 et un cadeau avec chacune des box 2 à 5 (dans les 9 semaines suivant la première livraison). Réservé aux nouveaux clients. Factor livre dans toute la Belgique, Wallonie comprise.",
    },
    tagline: 'Plats prêts à réchauffer — livrés partout en Belgique',
    beschrijving:
      "Factor livre des plats déjà cuisinés qu'il suffit de réchauffer : aucune préparation, aucune vaisselle. La livraison couvre toute la Belgique, ce qui en fait l'une des rares options prêtes à consommer accessibles en Wallonie.",
    opzegTermijn: 'résiliable chaque semaine',
    uitgebreideReview: {
      intro:
        "Factor ne relève pas vraiment du box repas classique : rien n'est à cuisiner. Les plats arrivent préparés et se réchauffent en quelques minutes. Pour un lecteur wallon, l'intérêt principal est la couverture nationale — la plupart des concurrents rapides s'arrêtent à Bruxelles.",
      testervaring:
        "Les portions sont correctes et les plats tiennent la route pour du prêt-à-réchauffer. Le choix hebdomadaire est plus limité que chez les box à cuisiner, avec une rotation par styles diététiques. Des frais de livraison de 5,99 € s'ajoutent, ce qui change le calcul par rapport au prix par portion affiché.",
      voorWie:
        "Pour qui n'a ni le temps ni l'envie de cuisiner, ou pour les semaines chargées. Moins indiqué si vous cherchez le plaisir de cuisiner ou une grande variété.",
      hoeWerktHet:
        "Vous choisissez vos plats sur le site, ils arrivent prêts. Réchauffage au micro-ondes ou au four. Résiliation ou pause possible chaque semaine.",
      vergelijking:
        "Face à Foodprepper, Factor va plus loin : il n'y a rien à assembler. Et surtout, Factor livre en Wallonie alors que Foodprepper non. Face à HelloFresh, c'est un usage différent : gain de temps maximal contre plaisir de cuisiner.",
      eindoordeel:
        "La meilleure option prête à consommer disponible partout en Belgique. Pensez à intégrer les frais de livraison dans votre comparaison.",
    },
    kenmerken: ['⚡ Aucun temps de cuisson', '✓ Livre partout en Belgique', '✓ Résiliable chaque semaine', '+ 5,99 € de livraison'],
    pros: [
      'Aucune préparation nécessaire',
      'Livre dans toute la Belgique, Wallonie comprise',
      'Résiliable chaque semaine',
      'Plusieurs styles diététiques',
    ],
    cons: [
      'Frais de livraison de 5,99 € par commande',
      'Après la première box, 9,99 € la portion pour 6 repas (8,79 € dès 14)',
      "Aucune expérience de cuisine",
    ],
    besteVoor: 'manger sans cuisiner, partout en Belgique',
    ctaSubtekst: '40 % de réduction sur votre première box · appliqué automatiquement via notre lien',
    seoTitle: 'Factor avis (2026) : des plats prêts livrés en Wallonie',
    seoDescription:
      "Notre avis sur Factor : plats prêts à réchauffer, livrés dans toute la Belgique. Prix par portion, frais de livraison et comparaison avec les box à cuisiner.",
  },

  'crowd-cooks': {
    kortingsCode: {
      code: null,
      bedrag: "60 € au total",
      bedragKort: "60 € au total",
      deal: "20 € la première semaine + 10 € par semaine pendant 4 semaines",
      voorwaarden: "Réservé aux nouveaux clients · 20 € en semaine 1 + 4 × 10 € · résiliable chaque semaine · vérifiez votre code postal",
      beschrijving: "20 € de réduction la première semaine, puis 10 € par semaine pendant quatre semaines — 60 € au total. Commandez via notre lien : Crowd Cooks affiche le code promo en haut de sa page de commande, vous n'avez donc rien à chercher.",
    },
    bioLabel: 'En partie : min. 6 plats sur 12',
    tagline: 'Plats belges préparés par des chefs — large couverture wallonne',
    beschrijving:
      "Crowd Cooks prépare des plats belges à réchauffer : viande, poisson et végétarien, dont au moins 6 sur 12 certifiés bio chaque semaine. La livraison couvre Bruxelles, les deux Brabants, Anvers, Gand, Liège, Charleroi, Namur et Mons — une couverture wallonne bien plus large que la moyenne des concurrents rapides.",
    opzegTermijn: 'résiliable chaque semaine',
    uitgebreideReview: {
      intro:
        "Crowd Cooks est un service belge de plats préparés par des chefs. Ce qui le distingue pour un lecteur francophone : la zone de livraison inclut explicitement Liège, Charleroi, Namur et le Brabant wallon, là où plusieurs concurrents s'arrêtent à Bruxelles.",
      testervaring:
        "Les portions font 400 à 450 grammes et les plats restent dans un registre belge reconnaissable. Selon Crowd Cooks, au moins 6 des 12 plats de la semaine sont entièrement bio et certifiés, au même prix que les autres. Douze nouveaux plats par semaine, livrés le dimanche ou le lundi, ce qui convient bien à qui planifie la semaine à l'avance. Les frais de livraison de 4,90 € sont à prévoir.",
      voorWie:
        "Pour qui veut du belge sans cuisiner, avec de vraies portions. Le créneau du dimanche ou lundi suppose toutefois d'anticiper : ce n'est pas une solution de dernière minute.",
      hoeWerktHet:
        "Vous composez votre commande en ligne et recevez les plats prêts le dimanche ou le lundi. Rien à cuisiner, seulement à réchauffer. Résiliable chaque semaine.",
      vergelijking:
        "Face à Factor, Crowd Cooks est belge et en partie bio, mais son créneau de livraison est plus rigide. Face à Foodbag, la différence est simple : ici, vous ne cuisinez pas.",
      eindoordeel:
        "Une bonne option pour les grandes villes wallonnes si vous cherchez du prêt-à-réchauffer belge. Vérifiez votre code postal avant de commander.",
    },
    kenmerken: ['🇧🇪 Plats belges', '✓ Portions de 400 à 450 g', '✓ Bruxelles, Anvers, Gand, Liège, Namur…', '+ 4,90 € de livraison'],
    pros: [
      'Livre à Bruxelles, dans les grandes villes wallonnes et en partie en Flandre',
      'Au moins 6 plats sur 12 certifiés bio chaque semaine',
      'Portions de 400 à 450 g',
      'Plats belges préparés par des chefs',
      'Aucune cuisson nécessaire',
    ],
    cons: [
      'Livraison le dimanche ou le lundi uniquement',
      'Frais de livraison de 4,90 €',
      'Couverture partielle — vérifiez votre code postal',
    ],
    besteVoor: 'des plats belges prêts, dans les grandes villes wallonnes',
    ctaSubtekst: "jusqu'à 60 € de réduction · le code s'affiche sur la page de commande",
    seoTitle: 'Crowd Cooks avis (2026) : livraison à Liège, Charleroi et Namur',
    seoDescription:
      "Notre avis sur Crowd Cooks : plats belges prêts à réchauffer, livrés dans les grandes villes wallonnes. Portions, prix et zone de livraison détaillée.",
  },

  foodmaker: {
    ctaSubtekst: 'Jeroen Meus · livré partout en Belgique',
    tagline: 'Qualité artisanale anversoise — livrée dans toute la Belgique',
    beschrijving:
      "Foodmaker prépare des plats à réchauffer à Anvers, avec une collaboration signée Jeroen Meus. La livraison couvre tout le pays, Wallonie comprise (5,99 €), et il n'y a pas d'abonnement obligatoire.",
    opzegTermijn: 'aucun abonnement obligatoire',
    uitgebreideReview: {
      intro:
        "Foodmaker est un acteur belge de plats préparés, basé à Anvers. Pour le lecteur francophone, deux éléments comptent : la livraison partout en Belgique et l'absence d'abonnement, ce qui permet de tester sans engagement.",
      testervaring:
        "L'offre est large pour du prêt-à-réchauffer — une trentaine de plats par semaine — et inclut une gamme entièrement végane. La qualité est constante, avec un positionnement artisanal assumé. La plupart des plats coûtent 7,90 € et la commande minimum est de 39 €.",
      voorWie:
        "Pour qui veut de la qualité belge sans cuisiner ni s'engager. Convient bien aux personnes seules et aux ménages au rythme irrégulier, puisque rien n'oblige à commander chaque semaine.",
      hoeWerktHet:
        "Vous commandez quand cela vous arrange, sans abonnement. Livraison le mardi dans toute la Belgique pour 5,99 €, minimum 39 € par commande. Les plats se réchauffent en quelques minutes.",
      vergelijking:
        "Face à Factor, Foodmaker est plus belge et moins cher par portion (7,90 € contre 9,99 € pour 6 repas), mais impose un minimum de commande. Les frais de livraison sont identiques : 5,99 €. Face à Crowd Cooks, la couverture nationale est plus large et les créneaux plus souples.",
      eindoordeel:
        "Une valeur sûre si vous cherchez du belge prêt à réchauffer sans engagement, où que vous habitiez dans le pays.",
    },
    kenmerken: ['👨‍🍳 Recettes Jeroen Meus', '🇧🇪 Artisanal belge', '✓ Sans abonnement', '✓ Partout en Belgique'],
    pros: [
      'Livraison dans toute la Belgique, Wallonie comprise',
      'Aucun abonnement obligatoire',
      'Gamme végane complète',
      'Une trentaine de plats par semaine',
    ],
    cons: ['Minimum de commande de 39 €', 'Aucune réduction de bienvenue permanente', '5,99 € de frais de livraison'],
    besteVoor: 'du belge prêt à réchauffer, sans engagement',
    seoTitle: 'Foodmaker avis (2026) : plats belges livrés partout en Belgique',
    seoDescription:
      "Notre avis sur Foodmaker : plats préparés à Anvers, livrés dans tout le pays et sans abonnement. Prix, choix et gamme végane.",
  },

  ekomenu: {
    ctaSubtekst: '100 % bio · livraison gratuite · pas en Wallonie',
    tagline: '100 % bio — Flandre et Bruxelles uniquement',
    beschrijving:
      "Ekomenu est le seul box 100 % bio de notre comparatif, avec une large offre végétarienne. La livraison se limite toutefois à la Flandre et à Bruxelles : la Wallonie n'est pas desservie.",
    opzegTermijn: 'résiliable chaque semaine',
    uitgebreideReview: {
      intro:
        "Ekomenu occupe une place à part dans notre comparatif : 100 % bio, avec une large offre végétarienne et végane. Le problème pour une partie de nos lecteurs est simple : la livraison ne dépasse pas la Flandre et Bruxelles.",
      testervaring:
        "Les ingrédients sont certifiés biologiques et la qualité des légumes s'en ressent. Pour deux personnes et trois repas, vous payez à peu près autant que chez HelloFresh (53,50 € contre 53,49 €, frais compris), ce qui surprend pour du 100 % bio. L'offre hebdomadaire (plus de 35 plats, dont du poisson et de la viande) reste plus restreinte que chez HelloFresh.",
      voorWie:
        "Pour les Bruxellois et Flamands qui tiennent au bio et mangent souvent végétarien ou végan. Sans objet en Wallonie.",
      hoeWerktHet:
        "Commande sur ekomenu.be, livraison gratuite en Flandre et à Bruxelles, résiliable chaque semaine.",
      vergelijking:
        "Aucun autre box de notre comparatif n'est entièrement bio. La vraie comparaison porte donc sur la zone de livraison : en Wallonie, il faut se rabattre sur les options végétariennes de HelloFresh ou les plats végétariens de Foodbag.",
      eindoordeel:
        "Le meilleur choix bio de notre comparatif, mais uniquement si vous habitez en Flandre ou à Bruxelles.",
    },
    kenmerken: ['🌱 100 % bio', '⚠️ Pas de livraison en Wallonie', '✓ Livraison gratuite', '✓ Résiliable chaque semaine'],
    pros: [
      'Seul box 100 % bio de notre comparatif',
      'Prix par semaine comparable à celui des box non bio',
      'Livraison gratuite',
    ],
    cons: [
      'Ne livre pas en Wallonie — Flandre et Bruxelles uniquement',
      'Moins de choix que HelloFresh',
      'Aucune réduction de bienvenue permanente',
    ],
    besteVoor: 'manger bio et végétal à Bruxelles ou en Flandre',
    seoTitle: 'Ekomenu avis (2026) : le box 100 % bio livre-t-il en Wallonie ?',
    seoDescription:
      "Ekomenu est le seul box 100 % bio de notre comparatif, mais ne livre qu'en Flandre et à Bruxelles. Notre avis et les alternatives pour la Wallonie.",
  },

  'carrefour-simply-you': {
    tagline: 'Service arrêté en 2026',
    beschrijving:
      "Carrefour a mis fin à son service Simply You Box en 2026. Cette page reste en ligne pour les lecteurs qui cherchent encore ce nom et sont redirigés vers des alternatives disponibles.",
    opzegTermijn: 'service arrêté',
    uitgebreideReview: {
      intro: "Le service Simply You Box de Carrefour n'est plus disponible en Belgique depuis 2026.",
      testervaring: "Aucune évaluation actuelle possible : le service a été arrêté.",
      voorWie: "Sans objet — voyez les alternatives ci-dessous.",
      hoeWerktHet: "Le service n'est plus proposé.",
      vergelijking:
        "Pour un profil comparable et une livraison nationale, HelloFresh et Foodbag sont les remplaçants les plus proches.",
      eindoordeel: "Service arrêté. Tournez-vous vers HelloFresh ou Foodbag.",
    },
    kenmerken: ['⚠️ Service arrêté en 2026'],
    pros: [],
    cons: ['Service arrêté — plus de commande possible'],
    besteVoor: 'service arrêté',
    seoTitle: 'Carrefour Simply You Box : service arrêté — les alternatives',
    seoDescription:
      "La Simply You Box de Carrefour a été arrêtée en 2026. Voici les box repas comparables qui livrent toujours en Belgique.",
  },
};
