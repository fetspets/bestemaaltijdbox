import type { Gids } from '../gidsen';

/**
 * Franse teksten per gids.
 *
 * Marley Spoon, Ekomenu en Foodprepper leveren niet in Wallonië. Voor een groot
 * deel van de Franstalige lezers valt een deel van de goedkoopste boxen dus af.
 * De Franse tabel toont daarom eerst wie er levert.
 */
export const gidsenFr: Record<string, Partial<Gids>> = {
  'goedkoopste-maaltijdbox-belgie': {
    titel: 'Box repas le moins cher en Belgique 2026 — le vrai prix par semaine',
    metaTitle: 'Box repas pas cher en Belgique 2026 — prix réel par semaine comparé',
    metaDescription:
      "Quel box repas est réellement le moins cher ? Prix par semaine pour 8 fournisseurs, frais de livraison inclus — et lesquels livrent en Wallonie.",
    broodkruimel: 'Box repas le moins cher',
    introParagrafen: [
      "Le prix par portion est une façon trompeuse de comparer les box repas. Factor attire avec 5,27 € la portion dans la première box — mais ensuite, pour 6 repas, vous payez 9,99 € la portion plus 5,99 € de livraison. Foodmaker n'affiche que 7,90 € par portion, mais il faut y ajouter 5,99 € de livraison. La vraie formule :",
    ],
    formule: 'prix par semaine = (portions × prix/portion) + frais de livraison',
    slotIntro:
      "Nous avons calculé le prix hebdomadaire pour deux personnes et trois repas (soit six portions) chez les huit fournisseurs, frais de livraison compris. Nous avons relevé les prix nous-mêmes le 22 décembre 2026, dans le panier ou sur la page de commande de chaque fournisseur. La colonne « Livre en Wallonie » indique lesquels sont réellement accessibles chez vous.",
    winnaar: {
      kop: '🏆 Le moins cher qui livre partout en Belgique',
      slug: 'hellofresh',
      naam: 'HelloFresh',
      prijsRegel: '53,49 €/semaine · livraison 5,99 € incluse · livre en Wallonie',
      dealRegel: "Jusqu'à 70 € de réduction sur vos 3 premières box",
      alternatiefInleiding: 'Vous ne voulez pas cuisiner ? →',
      alternatiefSlug: 'foodmaker',
      alternatiefLabel: 'Foodmaker : plats prêts, le plus souvent à 7,90 €',
    },
    prijsTabel: {
      kop: 'Comparatif : 2 personnes, 3 repas par semaine',
      subkop:
        'Calcul : 6 portions × prix/portion + frais de livraison. Classé par pertinence, pas uniquement par prix.',
      portiesPerWeek: 6,
      rijen: [
        { slug: 'hellofresh', badge: '⭐ Meilleur choix national' },
        { slug: 'ekomenu', badge: '🌱 Meilleur bio', noot: 'pas de livraison en Wallonie · 1,00 € de frais de commande inclus' },
        { slug: 'marley-spoon', badge: '👨‍🍳 Le plus de recettes', noot: 'pas de livraison en Wallonie · + 6,99 € de livraison' },
        { slug: 'foodprepper', badge: '⚡ Prêt en 15 min', noot: 'pas de livraison en Wallonie · min. 55 €' },
        { slug: 'foodbag' },
        { slug: 'foodmaker', badge: '🍽️ Le moins cher sans cuisiner', noot: '+ 5,99 € de livraison, dès 39 €' },
        { slug: 'factor', noot: '+ 5,99 € de livraison' },
        { slug: 'crowd-cooks', noot: '+ 4,90 € de livraison · grandes villes wallonnes' },
      ],
      voetnoot:
        "Prix indicatifs — vérifiez les tarifs actuels sur le site du fournisseur. Prix hebdomadaire calculé pour 2 personnes et 3 repas au tarif standard, hors réduction de bienvenue. Trois fournisseurs ne livrent pas en Wallonie : vérifiez votre code postal avant de comparer les prix.",
    },
    topKeuzes: {
      kop: 'Top 3 avec et sans offre de bienvenue',
      intro:
        "Les offres de bienvenue sont temporaires : elles ne valent que pour les nouveaux clients, sur les premières box. Voici la comparaison honnête — ce que vous payez avec l'offre, et ce que vous payez ensuite. Seul le premier de cette liste livre en Wallonie.",
      items: [
        {
          slug: 'hellofresh',
          badge: '⭐ Meilleur choix pour la plupart des gens',
          accent: '#1B4332',
          metDeal: "jusqu'à 70 € de réduction sur vos 3 premières box",
          naDeal: '53,49 €/semaine (tarif standard, livraison 5,99 € comprise)',
          uitleg:
            "HelloFresh combine un grand choix (80+ recettes par semaine), une première livraison offerte, une offre de bienvenue solide et — ce qui compte ici — une livraison dans les trois régions. Répartition : 45 € sur la box 1, 15 € sur la box 2, 10 € sur la box 3. Aucun code à saisir. Résiliable chaque semaine, de 1 à 6 personnes.",
          dealOpmerking: "Jusqu'à 70 € sur vos 3 premières box · nouveaux clients · automatique via le lien · livre en Wallonie.",
        },
        {
          slug: 'ekomenu',
          badge: '🌱 Meilleur choix bio',
          accent: '#15803D',
          metDeal: 'pas de réduction de bienvenue fixe via notre site',
          naDeal: '53,50 €/semaine (tarif standard, 1,00 € de frais de commande inclus)',
          uitleg:
            "Ekomenu est le seul box entièrement bio de notre comparatif. Pour deux personnes et trois repas, comptez 52,50 € plus 1,00 € de frais de commande : autant que chez HelloFresh au tarif normal, mais en bio. Les 6,42 € par portion affichés par Ekomenu sont un prix « à partir de », que vous n'atteignez pas avec cette box. Résiliable chaque semaine. Réserve importante : la livraison s'arrête à la Flandre et à Bruxelles.",
          dealOpmerking: '100 % bio · résiliable chaque semaine · pas de livraison en Wallonie.',
        },
        {
          slug: 'marley-spoon',
          badge: '👨‍🍳 Le meilleur choix pour les passionnés de cuisine',
          accent: '#7C3AED',
          metDeal: "jusqu'à 100 € de réduction, répartis sur 12 box",
          naDeal: '53,73 €/semaine (tarif standard, livraison 6,99 € comprise)',
          uitleg:
            "Marley Spoon offre un grand choix, avec plus de 80 recettes par semaine et des recettes de chef qui sortent de l'ordinaire. Au tarif normal, vous payez 46,74 € par semaine plus 6,99 € de livraison. Les nouveaux clients reçoivent de Marley Spoon lui-même jusqu'à 100 € de réduction, répartis sur les 12 premières box. Livraison en Flandre et à Bruxelles uniquement.",
          dealOpmerking: "Jusqu'à 100 € sur 12 box · Flandre et Bruxelles uniquement.",
        },
      ],
    },
    verborgenKosten: {
      kop: 'Les coûts cachés à prendre en compte',
      items: [
        {
          icon: '📍',
          titel: 'La zone de livraison',
          tekst:
            "Le coût le plus élevé, c'est un box que vous ne pouvez pas commander. Marley Spoon, Foodprepper et Ekomenu ne livrent pas en Wallonie. Crowd Cooks couvre les grandes villes mais pas tout le territoire. Vérifiez votre code postal avant de comparer les prix.",
        },
        {
          icon: '📦',
          titel: 'Les frais de livraison',
          tekst:
            "Factor et Foodmaker facturent 5,99 € par livraison, Crowd Cooks 4,90 €, Marley Spoon 6,99 € et HelloFresh 5,99 € à partir de la deuxième box — cela pèse sur une commande hebdomadaire. Foodbag et Foodprepper livrent gratuitement ; chez Ekomenu, comptez 1,00 € de frais de commande. Comparez toujours le prix par semaine, pas le prix par portion seul.",
        },
        {
          icon: '📈',
          titel: 'Le tarif après la période de bienvenue',
          tekst:
            "Les offres de bienvenue valent pour les nouveaux clients, sur les 3 à 5 premières box. Ensuite, le prix passe au tarif standard. Anticipez : mettez un rappel pour mettre en pause ou résilier si le tarif normal vous paraît élevé.",
        },
        {
          icon: '⏰',
          titel: 'Le délai de résiliation',
          tekst:
            "HelloFresh, Foodbag et Marley Spoon permettent de résilier ou mettre en pause jusqu'à 5 jours avant la livraison suivante. Passé ce délai, la box part quand même. Foodprepper et Foodmaker n'imposent aucun abonnement — donc aucun préavis.",
        },
      ],
    },
    faqKop: 'Questions fréquentes sur le prix',
    faq: [
      {
        q: 'Quel est le box repas le moins cher qui livre en Wallonie ?',
        a: "HelloFresh, à 53,49 € par semaine pour deux personnes et trois repas, livraison de 5,99 € comprise, et avec une réduction de bienvenue allant jusqu'à 70 €. Factor ne coûte que 5,27 € la portion dans la première box ; ensuite, pour 6 repas, vous payez 9,99 € la portion et 5,99 € de livraison, soit 65,93 € par semaine. Si vous ne voulez pas cuisiner, Foodmaker revient moins cher : environ 53,39 € pour 6 plats à 7,90 €, livraison comprise, partout en Belgique.",
      },
      {
        q: 'Foodprepper est-il vraiment le moins cher ?',
        a: "Non. Trois dîners pour deux personnes reviennent à 58,00 € (environ 9,67 € la portion, panier du 22 décembre 2026), livraison gratuite. C'est un peu plus que HelloFresh (53,49 €) et moins que Foodbag (62,27 €). En échange, le repas est prêt en quinze minutes et il n'y a pas d'abonnement. Foodprepper ne livre qu'en Flandre et à Bruxelles, avec une commande minimum de 55 €.",
      },
      {
        q: 'Combien coûte un box repas par mois en Belgique ?',
        a: "Pour un couple avec trois repas par semaine, comptez environ 214 € par mois chez HelloFresh, Marley Spoon ou Ekomenu (4 semaines au tarif standard, livraison comprise). La réduction de bienvenue HelloFresh, jusqu'à 70 € sur les trois premières box, allège nettement les premières semaines. Foodbag est plus cher : environ 249 € par mois au tarif normal.",
      },
      {
        q: 'Quand un box repas devient-il moins cher que les courses ?',
        a: "Si vous jetez régulièrement des ingrédients, faites des achats impulsifs au supermarché ou commandez souvent à emporter. Les quantités exactes suppriment presque tout le gaspillage. En comptant aussi les trajets et le temps, l'écart se resserre encore.",
      },
    ],
    perSituatie: {
      kop: 'Le moins cher selon votre situation',
      items: [
        {
          situatie: 'Vous habitez en Wallonie',
          winnaarNaam: 'HelloFresh',
          slug: 'hellofresh',
          detail:
            "53,49 €/semaine au tarif standard, livraison de 5,99 € comprise, et jusqu'à 70 € de réduction sur les trois premières box. C'est le box à cuisiner le moins cher qui dessert réellement le sud du pays. Foodbag est l'alternative si vous voulez du belge et local.",
          achtergrond: '#F0FDF4',
          rand: '#BBF7D0',
        },
        {
          situatie: 'Vous habitez en Flandre ou à Bruxelles',
          winnaarNaam: 'HelloFresh',
          slug: 'hellofresh',
          detail:
            "53,49 €/semaine, livraison comprise. Ekomenu (53,50 €) et Marley Spoon (53,73 €) coûtent presque autant au tarif normal : c'est la réduction de bienvenue qui fait la différence. Foodprepper (58,00 €) est prêt en quinze minutes et sans abonnement.",
          achtergrond: '#EEF2FF',
          rand: '#C7D2FE',
        },
        {
          situatie: 'Vous cherchez du bio au meilleur prix',
          winnaarNaam: 'Ekomenu',
          slug: 'ekomenu',
          detail:
            "53,50 €/semaine, tout certifié biologique : autant que HelloFresh au tarif normal. Uniquement en Flandre et à Bruxelles ; en Wallonie, aucun box entièrement bio n'est disponible.",
          achtergrond: '#FFF7ED',
          rand: '#FED7AA',
        },
        {
          situatie: 'Vous ne voulez aucun abonnement',
          winnaarNaam: 'Foodmaker',
          slug: 'foodmaker',
          detail:
            "Plats prêts, le plus souvent à 7,90 €, livrés dans tout le pays pour 5,99 €, à partir de 39 €. Aucun abonnement. Vous préférez cuisiner ? Foodbag permet aussi la commande ponctuelle et livre gratuitement partout.",
          achtergrond: '#F5F3FF',
          rand: '#DDD6FE',
        },
      ],
    },
  },
};
