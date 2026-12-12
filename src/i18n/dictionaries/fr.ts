import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Lykpass : la billetterie d’événements, tout simplement",
    description:
      "Trouvez des événements et réservez en une minute, sans compte. Les organisateurs vendent leurs billets, les scannent à l’entrée et sont payés dans leur propre devise. En anglais, français, allemand et espagnol.",
  },
  pagesMeta: {
    attendees: {
      title: "Pour les participants",
      description: "Trouvez où sortir, voyez le prix complet dès le départ, payez en une minute et entrez avec un QR code. Sans compte.",
    },
    organizers: {
      title: "Pour les organisateurs",
      description: "Page d’événement, paiement, billets, check-in, codes promo, e-mails et virements au même endroit. Gratuit pour commencer.",
    },
    boris: {
      title: "Boris, l’assistant IA",
      description: "Boris est l’assistant IA intégré à Lykpass. Il trouve des événements à partir de quelques mots, rédige pages d’événement et e-mails, et répond aux organisateurs à partir de leurs vrais chiffres. Chaque décision reste humaine.",
    },
    help: {
      title: "Aide",
      description: "Des réponses sur les billets, les réservations de groupe, les remboursements, les événements en ligne, les paiements et la confidentialité sur Lykpass.",
    },
    terms: { title: "Conditions d’utilisation", description: "Les règles d’utilisation de Lykpass." },
    privacy: { title: "Politique de confidentialité", description: "Comment Lykpass collecte, utilise et protège vos données personnelles." },
  },
  nav: {
    attendees: "Participants",
    organizers: "Organisateurs",
    boris: "Boris",
    help: "Aide",
    signIn: "Se connecter",
    findEvents: "Trouver des événements",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    home: "Accueil Lykpass",
    skip: "Aller au contenu",
    language: "Langue",
    toDark: "Passer en mode sombre",
    toLight: "Passer en mode clair",
    main: "Navigation principale",
  },
  common: {
    findEvents: "Trouver des événements",
    sellTickets: "Vendre des billets",
    createEvent: "Créer votre événement",
    sample: "Les écrans montrent l’application Lykpass avec des événements d’exemple.",
  },
  shots: {
    "m-discover": "La liste des événements à venir dans l’application Lykpass sur un téléphone",
    "m-event": "Une page d’événement dans l’application Lykpass sur un téléphone, avec ses types de billets et leurs prix",
    "m-checkout": "Le paiement Lykpass sur un téléphone, avec le récapitulatif de la commande et le total",
    "m-ticket": "Un billet avec son QR code dans l’application Lykpass sur un téléphone",
    "d-discover": "Le catalogue d’événements Lykpass avec la recherche et les filtres",
    "d-event": "Une page d’événement sur Lykpass avec la date, le lieu et les types de billets",
    "d-dashboard": "Le tableau de bord organisateur avec les ventes par devise et les événements à venir",
    "d-create": "La création d’un événement sur Lykpass",
    "d-attendees": "La liste d’invités d’un événement, avec les participants déjà entrés",
    "d-coupons": "Les codes promo d’un organisateur sur Lykpass",
    "d-payouts": "Les soldes et l’historique des virements d’un organisateur",
    "d-marketing": "Les abonnés et les campagnes e-mail d’un organisateur",
    "d-team": "L’équipe d’un organisateur avec ses rôles et une invitation en attente",
  },
  hero: {
    l1: "Trouvez l’événement.",
    l2: "Prenez votre billet.",
    l3: "Entrez directement.",
    sub: "Sur Lykpass, on trouve des événements et on réserve en une minute. Les organisateurs y vendent leurs billets, gèrent l’entrée et sont payés.",
    note: "Pas besoin de compte pour acheter un billet.",
    stamp: "Validé",
    strip: [
      { label: "Réservation", value: "Sans compte" },
      { label: "Prix", value: "Tout compris, affiché d’emblée" },
      { label: "Entrée", value: "Check-in par QR code sur tout téléphone" },
      { label: "Virement", value: "Dans votre propre devise" },
    ],
  },
  going: {
    eyebrow: "Pour vos sorties",
    title: "De « Qu’est-ce qu’on fait ? » à votre billet en une minute.",
    steps: [
      {
        tab: "Trouver",
        title: "Trouvez ce qui vaut le déplacement.",
        body: "Cherchez par ville, date ou catégorie, ou dites simplement à Boris ce qui vous fait envie. Chaque page d’événement se lit dans votre langue.",
      },
      {
        tab: "Choisir",
        title: "Voyez le prix complet avant de payer.",
        body: "Chaque type de billet indique ce qu’il comprend et son prix complet, frais de service et taxes inclus. Rien ne s’ajoute à la dernière étape.",
      },
      {
        tab: "Payer",
        title: "Payez sans créer de compte.",
        body: "Votre nom et votre e-mail, c’est tout. Payez par carte ou portefeuille numérique sur une page de paiement sécurisée, pendant que vos billets vous sont réservés.",
      },
      {
        tab: "Entrer",
        title: "Votre billet, sur votre téléphone.",
        body: "Un QR code dans votre boîte mail et dans Mes billets, avec un reçu PDF. Présentez le code à l’entrée et entrez.",
      },
    ],
    more: "Tout pour les participants",
  },
  run: {
    eyebrow: "Pour les organisateurs",
    title: "Tout pour afficher complet, au même endroit.",
    body: "Créez votre événement, définissez vos billets et partagez le lien. Lykpass s’occupe du paiement, des billets, des rappels et des remboursements. À vous de faire vivre la soirée.",
    tabs: [
      { tab: "Tableau de bord", body: "Billets vendus, recettes et check-ins pour chaque événement, additionnés par devise." },
      { tab: "Créer", body: "Décrivez-le en une phrase et Boris rédige la page, ou remplissez-la vous-même. Enregistrez un brouillon, publiez quand c’est prêt." },
      { tab: "Codes promo", body: "Un pourcentage de remise, un montant de remise ou des billets offerts pour un achat, avec les limites que vous fixez." },
      { tab: "Entrée", body: "Scannez les QR codes avec n’importe quel téléphone. Un billet ne passe qu’une fois, même avec deux scanners." },
      { tab: "Virements", body: "Vos recettes de billetterie versées sur votre compte bancaire, dans la devise de vente." },
      { tab: "E-mails", body: "Écrivez aux personnes qui ont demandé de vos nouvelles. Se désabonner leur prend un clic." },
      { tab: "Équipe", body: "Propriétaires, gestionnaires et équipe d’accueil : à chacun l’accès que son rôle demande." },
    ],
    more: "Tout pour les organisateurs",
  },
  details: {
    eyebrow: "Les petites lignes, bien pensées",
    title: "Ces petites choses qui se remarquent.",
    items: [
      { title: "Prix tout compris", body: "Le prix affiché sur la page de l’événement est celui du paiement : le billet plus les frais de service, taxes incluses." },
      { title: "Remboursement intégral", body: "Quand un événement est annulé, chaque acheteur est prévenu aussitôt et remboursé intégralement, frais compris. Personne n’a à le demander." },
      { title: "N° de réservation", body: "Six caractères ouvrent votre réservation sur n’importe quel appareil. Sans compte ni mot de passe." },
      { title: "Rappels", body: "Un e-mail la veille, avec l’heure et le lieu. Désactivez-les quand vous voulez." },
      { title: "Reçus", body: "Un reçu PDF numéroté pour chaque commande payée, dans la langue de votre réservation." },
      { title: "Billets de groupe", body: "Un duo, un trio ou une table entière : un seul billet peut faire entrer plusieurs personnes." },
      { title: "Événements enregistrés", body: "Gardez ceux qui vous tentent. Ils vous attendent à votre retour." },
      { title: "Votre boîte mail, votre choix", body: "Un organisateur ne vous écrit que si vous l’avez demandé, et un clic suffit pour arrêter." },
    ],
  },
  where: {
    eyebrow: "Où ça fonctionne",
    title: "Ouvert dans {count} pays.",
    titleFallback: "Ouvert en Afrique, en Europe et au-delà.",
    body: "Les billets sont vendus dans la devise locale et les organisateurs sont payés dans cette même devise, via des partenaires de paiement comme Stripe, Paystack et Xendit.",
    payouts: "Aujourd’hui, les organisateurs peuvent être payés dans {count} d’entre eux.",
    languages: "English · Français · Deutsch · Español",
  },
  faq: {
    eyebrow: "Questions",
    title: "Bon à savoir.",
    more: "Voir toutes les rubriques d’aide",
    items: [
      {
        q: "Faut-il un compte pour acheter un billet ?",
        a: "Non. Indiquez votre nom et votre e-mail au moment de payer, et votre billet vous est envoyé par e-mail. Si vous créez plus tard un compte avec cet e-mail, vos réservations y sont déjà.",
      },
      {
        q: "Que comprend le prix ?",
        a: "Tout. Le prix affiché, c’est le billet plus les frais de service de Lykpass, taxes incluses. Les billets gratuits n’ont pas de frais.",
      },
      {
        q: "Comment entrer ?",
        a: "Montrez le QR code de l’e-mail de votre billet ou de Mes billets. L’équipe le scanne à l’entrée.",
      },
      {
        q: "Que se passe-t-il si un événement est annulé ?",
        a: "Chaque détenteur de billet est prévenu aussitôt par e-mail et les commandes payées sont remboursées intégralement, frais de service compris. Vous n’avez rien à demander.",
      },
      {
        q: "Combien coûte Lykpass aux organisateurs ?",
        a: "Créer et publier des événements est gratuit, et les événements gratuits le restent. Sur les billets payants, l’acheteur paie des frais de service en plus de votre prix : vous recevez donc l’intégralité du prix de votre billet.",
      },
      {
        q: "Comment les organisateurs sont-ils payés ?",
        a: "Les recettes de billetterie sont versées sur votre compte bancaire après l’événement, dans la devise de vente des billets. Configurer les virements demande une courte vérification d’identité.",
      },
      {
        q: "Lykpass utilise-t-il l’IA ?",
        a: "Oui, sous la forme d’un assistant appelé Boris. Il vous aide à trouver des événements, rédige des pages d’événement et des e-mails pour les organisateurs et répond à leurs questions à partir de vrais chiffres. Il ne peut rien acheter, publier, envoyer ni rembourser : chaque décision est prise par une personne.",
      },
      {
        q: "Quelles langues parle Lykpass ?",
        a: "Anglais, français, allemand et espagnol. Les pages d’événement sont traduites automatiquement, et les e-mails et reçus arrivent dans la langue de votre réservation.",
      },
    ],
  },
  cta: {
    title: "Votre soirée commence ici.",
    going: { title: "Envie de sortir ?", body: "Voyez ce qui se passe et réservez en une minute.", cta: "Trouver des événements" },
    running: { title: "Vous organisez un événement ?", body: "Créez-le aujourd’hui et partagez le lien ce soir.", cta: "Créer votre événement" },
  },
  attendees: {
    eyebrow: "Pour les participants",
    title: "Une belle soirée commence par un billet facile à prendre.",
    sub: "Trouvez où sortir, voyez le vrai prix, payez en une minute et entrez avec un QR code. Sans compte.",
    rows: [
      {
        title: "Voyez ce qui se passe.",
        body: "Cherchez par ville, date et catégorie, ou tapez quelques mots. Majuscules et accents ne comptent jamais.",
        points: ["Des événements près de chez vous et en ligne", "Des filtres par date et par catégorie", "Enregistrez des événements pour plus tard"],
      },
      {
        title: "Sachez tout avant d’acheter.",
        body: "La date et l’heure sur place, la programmation, le programme, la politique de remboursement et chaque type de billet avec son prix complet.",
        points: ["Traduit dans votre langue", "Prix tout compris, sans surprise", "Ajoutez-le à votre calendrier"],
      },
      {
        title: "Payez en une minute.",
        body: "Le paiement ne demande que votre nom et votre e-mail. Vos billets vous sont réservés pendant que vous payez.",
        points: ["Sans compte", "Codes promo bienvenus", "Cartes et portefeuilles numériques sur une page de paiement sécurisée"],
      },
      {
        title: "Votre billet, toujours à portée de main.",
        body: "Dans votre boîte mail, dans Mes billets, ou ouvert avec votre numéro de réservation sur n’importe quel téléphone.",
        points: ["Un QR code pour l’entrée", "Un reçu PDF", "Un rappel la veille"],
      },
    ],
    moreTitle: "Et quand les plans changent.",
  },
  organizers: {
    eyebrow: "Pour les organisateurs",
    title: "Vendez vos billets. Gérez l’entrée. Encaissez.",
    sub: "Page d’événement, paiement, billets, check-in, e-mails et virements au même endroit. Gratuit pour commencer.",
    secondary: "Voir ce qui est inclus",
    rows: [
      {
        title: "En ligne en quelques minutes.",
        body: "Ajoutez l’essentiel, vos types de billets et une image de couverture. Enregistrez un brouillon, ou publiez et partagez le lien.",
        points: ["Des types de billets avec leur prix, leur quantité et leurs dates de vente", "Programmation, programme et FAQ sur la page", "Public, ou non répertorié pour vos invités"],
      },
      {
        title: "Sachez où en sont vos ventes.",
        body: "Billets vendus, recettes et check-ins pour chaque événement, additionnés par devise.",
        points: ["Ventes par événement et par type de billet", "Plusieurs devises, jamais mélangées", "Un journal d’activité de chaque modification"],
      },
      {
        title: "Donnez une raison de réserver maintenant.",
        body: "Des codes pour un pourcentage de remise, un montant de remise ou des billets offerts pour un achat.",
        points: ["Des limites d’utilisation, de dates et de types de billets", "Un lien qui applique le code pour l’acheteur", "Voyez ce que chaque code a rapporté"],
      },
      {
        title: "Une entrée toujours fluide.",
        body: "Scannez les billets avec n’importe quel téléphone. La liste d’invités se met à jour pour toute l’équipe à l’entrée.",
        points: ["Un billet ne passe qu’une fois", "Retrouvez un invité par son nom ou son numéro de réservation", "L’équipe d’accueil voit le nombre d’entrées, jamais les recettes"],
      },
      {
        title: "Soyez payé dans votre propre devise.",
        body: "Les recettes arrivent sur votre compte bancaire après chaque événement. Vendez dans plusieurs pays : chacun vous paie localement.",
        points: ["Soldes et historique par devise", "Les remboursements gérés pour vous", "Vos coordonnées bancaires restent chez le prestataire de paiement"],
      },
      {
        title: "Faites-les revenir.",
        body: "Écrivez aux personnes qui ont demandé de vos nouvelles. Chaque message permet de se désabonner en un clic.",
        points: ["Uniquement des abonnés qui ont dit oui", "Un brouillon pour votre prochain événement, prêt à modifier", "Aucun pixel de suivi"],
      },
      {
        title: "Venez avec votre équipe.",
        body: "Invitez des gestionnaires et votre équipe d’accueil. Chacun a exactement ce que son rôle demande.",
        points: ["Rôles propriétaire, gestionnaire et accueil", "Invitations par e-mail", "Voyez qui a modifié quoi, et quand"],
      },
    ],
    fees: {
      eyebrow: "Tarifs",
      title: "Ce que ça coûte.",
      items: [
        { title: "Événements gratuits", value: "Gratuit", body: "Aucuns frais, ni pour vous ni pour vos invités." },
        { title: "Billets payants", value: "Votre prix vous revient", body: "Les acheteurs paient des frais de service en plus, affichés avant le paiement. Ils ne sont jamais prélevés sur le prix de votre billet." },
        { title: "Pour commencer", value: "Gratuit", body: "Ni frais d’installation, ni abonnement mensuel. Créez, publiez, partagez." },
      ],
    },
  },
  help: {
    eyebrow: "Aide",
    title: "Comment pouvons-nous vous aider ?",
    sub: "Des réponses sur les billets, les remboursements, les paiements et vos données.",
    search: "Rechercher dans les réponses",
    all: "Toutes les rubriques",
    empty: "Aucun résultat pour « {q} ». Essayez d’autres mots.",
    contactTitle: "Toujours pas de réponse ?",
    contactBody: "Dans l’application, Boris répond tout de suite et une personne de l’assistance prend le relais quand il le faut. Vous pouvez aussi nous écrire.",
    contactCta: "Contacter l’assistance",
  },
  legal: {
    eyebrow: "Mentions juridiques",
    inForce: "En vigueur depuis le {date}",
    version: "Version {version}",
    minutes: "{count} min de lecture",
    contents: "Sur cette page",
    upcoming: "Une nouvelle version entre en vigueur le {date}.",
    versions: "Voir toutes les versions dans l’application",
    terms: "Conditions d’utilisation",
    privacy: "Politique de confidentialité",
    alsoRead: "À lire aussi",
    unavailableTitle: "Impossible de charger ce document pour le moment.",
    unavailableBody: "Il est toujours disponible dans l’application Lykpass.",
    open: "L’ouvrir dans l’application",
  },
  boris: {
    eyebrow: "Boris · Assistant IA",
    title: "Demandez à Boris.",
    body: "Boris est l’assistant IA intégré à Lykpass. Dites-lui ce qui vous fait envie et il trouve la soirée. Décrivez votre événement en une phrase et il rédige la page. Demandez où en sont les ventes et il répond à partir de vos vrais chiffres. Il rédige et explique. Vous décidez.",
    more: "Découvrir Boris",
    alt: "Boris, l’assistant IA de Lykpass : un visage orange coiffé d’un chapeau de fête",
    demo: {
      label: "Un exemple de conversation avec Boris",
      ai: "Assisté par IA",
      thinking: "Boris réfléchit",
      basedOn: "Source :",
      understood: "Boris a compris :",
      suggestions: "Questions suggérées",
      sample: "Une conversation d’exemple, avec des événements d’exemple.",
      sides: [
        {
          tab: "Vous sortez",
          title: "Dites à Boris ce qui vous fait envie.",
          body: "Quelques mots suffisent. Boris montre ce qu’il a compris et trouve les événements qui correspondent. Après la réservation, il retrouve votre billet et prépare une demande de remboursement, sur laquelle une personne décide.",
          status: "Trouve des événements et consulte vos réservations",
          note: "Boris peut se tromper. Les prix, les dates et vos billets viennent des données de Lykpass, pas de l’IA.",
          asks: [
            {
              q: "De l’amapiano à Berlin ce week-end",
              a: "",
              tags: [
                "Berlin",
                "Ce week-end",
                "Amapiano",
              ],
              event: "Sunbird Sessions : Berlin",
              eventMeta: "sam. · 22:00 · Halle am Ufer",
              basis: "",
              action: "Voir l’événement",
            },
            {
              q: "Où est mon billet ?",
              a: "La réservation 7Q4MX2 est confirmée : 2 billets pour Sunbird Sessions : Berlin. Ils sont dans Mes billets et dans votre boîte mail.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "vos réservations",
              action: "Ouvrir Mes billets",
            },
            {
              q: "Je veux un remboursement",
              a: "Je peux préparer la demande pour la réservation 7Q4MX2. Une personne l’examine : vous n’êtes pas remboursé automatiquement, et vos billets restent valides jusqu’à l’approbation.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "la politique de remboursement de l’événement",
              action: "Préparer la demande",
            }
          ],
        },
        {
          tab: "Vous organisez",
          title: "Demandez à Boris où vous en êtes.",
          body: "Boris lit vos événements, vos ventes et votre liste d’invités, et répond à partir de ces données en indiquant sa source. Il rédige aussi votre page d’événement et votre prochain e-mail. Vous relisez tout, et c’est vous qui appuyez sur le bouton.",
          status: "Lit vos événements et vos ventes",
          note: "Boris répond à partir de vos données et ne peut rien publier, envoyer ni modifier.",
          asks: [
            {
              q: "Sunbird Sessions : Berlin affichera-t-il complet ?",
              a: "Sunbird Sessions : Berlin : 319 billets vendus sur 480. J’en prévois entre 410 et 460 d’ici l’événement, environ 436 (confiance moyenne). C’est une estimation.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "prévision selon le rythme des ventes de Sunbird Sessions : Berlin",
              action: "Voir la prévision",
            },
            {
              q: "Quelle catégorie se vend le mieux ?",
              a: "Standard pour Afrobeats sur la lagune est votre meilleure vente avec 874 billets.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "billets vendus par catégorie, classés",
              action: "",
            },
            {
              q: "Rédiger une campagne",
              a: "Je peux rédiger objets, textes et audiences pour Sunbird Sessions : Berlin. Vous modifiez et validez chaque envoi.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "",
              action: "Rédiger une campagne",
            }
          ],
        }
      ],
    },
    notes: {
      attendees: {
        title: "Vous ne savez pas quoi chercher ?",
        body: "Dites à Boris ce qui vous fait envie. Il montre ce qu’il a compris et trouve les événements qui correspondent.",
      },
      organizers: {
        title: "Pas le temps ?",
        body: "Décrivez votre événement en une phrase et Boris rédige la page. Vous la modifiez et vous la publiez vous-même.",
      }
    },
    page: {
      title: "Voici Boris.",
      sub: "L’assistant IA intégré à Lykpass. Il aide chacun à trouver sa soirée, et les organisateurs à remplir la leur. Boris rédige, explique et montre le chemin. Vous décidez.",
      hello: "Bonjour, je suis Boris.",
      helloMeta: "Assistant IA · EN · FR · DE · ES",
      demoEyebrow: "En action",
      demoTitle: "Posez-lui une question.",
      doesEyebrow: "Ce que fait Boris",
      doesTitle: "Un assistant, des deux côtés de l’entrée.",
      going: {
        title: "Quand vous sortez",
        items: [
          {
            title: "Trouve votre soirée",
            body: "Écrivez ce qui vous fait envie. Boris montre ce qu’il a compris, pour que vous puissiez le corriger.",
          },
          {
            title: "Répond sur un événement",
            body: "Demandez les prix, le parking ou la politique de remboursement. Il répond à partir de la page de l’événement et cite sa source.",
          },
          {
            title: "Explique ses choix",
            body: "Activez la personnalisation et Boris vous dit pourquoi chaque événement apparaît. Elle reste désactivée tant que vous ne l’activez pas.",
          },
          {
            title: "Aide après la réservation",
            body: "Il retrouve votre billet, explique la politique de remboursement et prépare une demande. Une personne décide, et peut reprendre la conversation.",
          }
        ],
      },
      running: {
        title: "Quand vous organisez",
        items: [
          {
            title: "Rédige votre page d’événement",
            body: "Décrivez l’événement en une phrase. Boris rédige le titre, la description, les tags, la catégorie et l’âge conseillé, que vous modifiez ensuite.",
          },
          {
            title: "Connaît vos chiffres",
            body: "Les ventes, le billet le plus vendu, ce qui est épuisé et qui figure sur la liste d’invités, à partir de vos propres données.",
          },
          {
            title: "Prévoit avec prudence",
            body: "Une estimation des ventes à venir et du nombre de personnes qui viendront. Si l’historique est trop mince, il le dit au lieu de deviner.",
          },
          {
            title: "Rédige votre prochain e-mail",
            body: "Objets et textes pour les personnes qui ont demandé de vos nouvelles. Vous modifiez et validez chaque envoi.",
          }
        ],
      },
      rules: {
        eyebrow: "Règles de la maison",
        title: "Serviable, et à sa place.",
        items: [
          {
            title: "C’est vous qui validez",
            body: "Boris ne peut rien acheter, publier, envoyer ni modifier. Il rédige, répond et vous emmène à la bonne page.",
          },
          {
            title: "Il cite sa source",
            body: "Chaque réponse indique sur quoi elle repose : vos ventes, votre liste d’invités, la page de l’événement.",
          },
          {
            title: "Les faits viennent des données",
            body: "Les prix, les dates, les disponibilités et l’état d’une commande viennent des données de Lykpass, pas de l’IA.",
          },
          {
            title: "Il ne devine pas",
            body: "Quand il manque d’éléments, Boris le dit. Il peut quand même se tromper : vérifiez l’essentiel sur la page de l’événement.",
          },
          {
            title: "Les remboursements restent humains",
            body: "Boris peut préparer une demande de remboursement. Une personne examine chacune d’elles, et chaque virement.",
          },
          {
            title: "Une personne n’est jamais loin",
            body: "À l’assistance, Boris passe la main à un membre de l’équipe, et votre conversation peut suivre.",
          },
          {
            title: "Pas de matière à entraînement",
            body: "Les fournisseurs d’IA derrière Boris agissent uniquement sur nos instructions et ne peuvent pas entraîner leurs modèles avec vos données.",
          },
          {
            title: "Vous pouvez tout couper",
            body: "La personnalisation est facultative, vos données d’IA peuvent être supprimées à tout moment, et tout fonctionne sans Boris.",
          }
        ],
      },
      faq: {
        eyebrow: "Questions",
        title: "À propos de l’IA.",
        items: [
          {
            q: "Boris est-il une personne ?",
            a: "Non. Boris est un assistant IA, et ce qu’il écrit est signalé « Assisté par IA ». Si vous voulez parler à une personne, l’équipe d’assistance est dans l’application.",
          },
          {
            q: "Boris peut-il se tromper ?",
            a: "Oui. Les prix, les dates, les disponibilités et l’état de vos billets viennent de nos données, pas de l’IA, mais Boris peut mal comprendre une question. Vérifiez les points importants sur la page de l’événement ou au moment de payer.",
          },
          {
            q: "Boris peut-il agir à ma place ?",
            a: "Non. Il ne peut rien acheter, publier, envoyer, rembourser ni modifier. Il rédige, répond et vous emmène à la bonne page ; chaque décision vous revient.",
          },
          {
            q: "Que devient ce que je dis à Boris ?",
            a: "Nous l’utilisons pour vous répondre. Les fournisseurs d’IA derrière Boris agissent sur nos instructions et ne peuvent pas entraîner leurs modèles avec vos données. Vous pouvez supprimer vos données d’IA sur la page Confidentialité et données IA de l’application.",
          },
          {
            q: "Suis-je obligé d’utiliser Boris ?",
            a: "Non. La recherche, le paiement, les billets et le tableau de bord fonctionnent sans lui, et la personnalisation reste désactivée tant que vous ne l’activez pas.",
          }
        ],
      }
    },
  },
  notFound: {
    title: "Cette page n’est pas sur la liste.",
    body: "Le lien est peut-être ancien, ou la page a été déplacée.",
    cta: "Retour à l’accueil",
  },
  card: {
    bar: "Concerts, soirées, conférences et plus",
    left: "Réservez en une minute",
    right: "Prix tout compris",
  },
  footer: {
    tagline: "Des billets pour les soirées qui méritent qu’on sorte.",
    site: "Lykpass",
    app: "Application",
    legal: "Mentions juridiques",
    myTickets: "Mes billets",
    createEvent: "Créer un événement",
    rights: "Tous droits réservés.",
  },
};

export default fr;
