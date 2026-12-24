// les projets perso mis en avant et les projets d'école

export type Capture = { id: string; label: string; caption: string };

// les couleurs viennent de l'appli elle-même et habillent toute la scène
export type Colors = { bg: string; ink: string; accent: string; surface: string; rule: string };

export type Showcase = {
  id: string;
  // le dessin est dans public/mascottes sous le nom du projet
  mascot?: boolean;
  title: string;
  // une phrase courte pour la tuile de l'accueil
  pitch: string;
  colors: Colors;
  kicker: string;
  // sans adresse publique la vitrine n'a ni lien ni bouton
  url?: string;
  cta?: string;
  ctaLabel?: string;
  // le lien vers le code quand il est public
  repo?: string;
  note?: string;
  tags: string;
  // la grande image et le format commun à toutes les captures
  main: string;
  mainCaption: string;
  ratio: [number, number];
  // ce que fait le produit en mots simples
  paragraphs: string[];
  // la partie technique s'ouvre avec le bouton en savoir plus
  details: string[];
  captures: Capture[];
};

export const atlas: Showcase = {
  id: "atlas",
  mascot: true,
  title: "Atlas Party",
  pitch: "Le jeu de géographie pour les soirées",
  colors: { bg: "#fbe3d6", ink: "#17162b", accent: "#b83a12", surface: "#f6d2bf", rule: "#e3b49c" },
  kicker: "Projet personnel, en ligne sur atlas.rayan-outili.fr",
  url: "https://atlas.rayan-outili.fr",
  cta: "Jouer à Atlas",
  ctaLabel: "Jouer à Atlas Party sur atlas.rayan-outili.fr",
  tags: "TypeScript, React, Fastify, Socket.IO et PostgreSQL.",
  main: "ecrans",
  mainCaption: "La télé affiche la partie, les téléphones servent de manette.",
  ratio: [1400, 715],
  paragraphs: [
    "Un jeu de géographie pour les soirées entre amis. La télé affiche la partie et chacun joue depuis son téléphone.",
    "Il y a 11 mini-jeux, de 2 à 8 joueurs par partie.",
  ],
  details: [
    "Le serveur fait autorité et les téléphones ne font qu’envoyer les réponses. Chaque salon est géré par son propre acteur, et le moteur de jeu est assez pur pour qu’on puisse rejouer une partie à l’identique.",
    "Le tout tourne sur un serveur à un seul processeur, qui a tenu <strong>600 joueurs en même temps</strong> au test de charge.",
  ],
  captures: [
    {
      id: "salon",
      label: "le salon",
      caption:
        "Le salon, qu’on rejoint depuis son téléphone avec le code de la partie.",
    },
    {
      id: "podium",
      label: "le podium",
      caption: "Le podium et les scores de fin de partie.",
    },
    {
      id: "coup-de-crayon",
      label: "le coup de crayon",
      caption: "Le coup de crayon, où l’on redessine un pays au doigt.",
    },
    {
      id: "grand-bluff",
      label: "le grand bluff",
      caption:
        "Le grand bluff, où l’on cherche la vraie réponse parmi les mensonges des autres.",
    },
  ],
};

export const pixelebrate: Showcase = {
  id: "pixelebrate",
  mascot: true,
  title: "Pixelebrate",
  pitch: "L’album photo rempli par les invités",
  colors: { bg: "#0b0b0f", ink: "#ffffff", accent: "#c6ff2e", surface: "#19191f", rule: "#3a3a45" },
  kicker: "Projet personnel, en ligne sur pixelebrate.com",
  url: "https://pixelebrate.com",
  cta: "Voir le site",
  ctaLabel: "Voir le site de Pixelebrate sur pixelebrate.com",
  note: "Code sur demande",
  tags: "Java 21, Spring Boot, TypeScript, Python, FFmpeg, RabbitMQ, PostgreSQL et Angular.",
  main: "moderation",
  mainCaption: "L’espace de l’organisateur, où il masque une photo ou la marque en coup de cœur.",
  ratio: [16, 9],
  paragraphs: [
    "L’album photo d’un mariage ou d’un anniversaire, rempli par les invités. Ils scannent un QR code, envoient leurs photos sans rien installer, et elles arrivent en direct sur le grand écran.",
    "À la fin, l’organisateur récupère l’album complet et un film souvenir monté tout seul.",
  ],
  details: [
    "Cinq services qui ne se parlent que par messages, avec une <strong>outbox</strong> qui attend la confirmation du broker.",
    "Quand un invité demande l’effacement de ses photos, une <strong>saga</strong> le mène à bien dans chaque service puis lui délivre un reçu. Le film est monté par FFmpeg.",
  ],
  captures: [
    {
      id: "accueil",
      label: "l’accueil",
      caption: "L’accueil, où l’organisateur crée l’album de son événement.",
    },
    {
      id: "mur",
      label: "le grand écran",
      caption: "Le grand écran de la soirée, où les photos arrivent en direct.",
    },
    {
      id: "album",
      label: "l’album",
      caption:
        "L’album de fin de soirée avec le film et l’archive à télécharger.",
    },
    {
      id: "film",
      label: "le film",
      caption: "Le carton de titre du film souvenir, monté par FFmpeg.",
    },
  ],
};

export const sanctuaire: Showcase = {
  id: "sanctuaire",
  mascot: true,
  title: "Sanctuaire",
  pitch: "Le suivi d’un refuge d’animaux",
  colors: { bg: "#0b2b3b", ink: "#f3f8fa", accent: "#f5b921", surface: "#12394d", rule: "#2d566b" },
  kicker: "Projet d’école à Polytech Nice Sophia, en équipe de trois",
  repo: "https://github.com/RayanOutili/pns-si5-ial-sanctuaire",
  tags: "Java 21, Spring Boot, NestJS, MQTT, TimescaleDB, Angular et ArchUnit.",
  main: "soigneur",
  mainCaption: "L’espace du soigneur, avec les alertes à traiter.",
  ratio: [16, 10],
  paragraphs: [
    "Le suivi d’un refuge qui soigne des animaux sauvages. Des capteurs surveillent les enclos et l’équipe est prévenue en direct quand quelque chose ne va pas.",
    "Le soigneur, le vétérinaire et la direction ont chacun leur espace, et Hulotte la chouette résume l’état du refuge.",
  ],
  details: [
    "Sept modèles de capteurs simulés publient en MQTT, chacun au format de son fabricant. Une télémétrie NestJS les traduit, les vérifie et les republie par une <strong>outbox</strong>.",
    "Le backend est un monolithe modulaire Spring Boot découpé en bounded contexts, dont <strong>sept règles ArchUnit</strong> vérifient les frontières à chaque build.",
  ],
  captures: [
    {
      id: "connexion",
      label: "la connexion",
      caption: "La connexion, avec un compte de démonstration par métier.",
    },
    {
      id: "veterinaire",
      label: "l’espace vétérinaire",
      caption: "L’espace vétérinaire et les dossiers des animaux suivis.",
    },
    {
      id: "dossier",
      label: "le dossier médical",
      caption:
        "Le dossier médical de Nayla, avec son poids en direct et ses seuils.",
    },
    {
      id: "direction",
      label: "l’espace direction",
      caption: "L’espace direction, qui voit tout le refuge et ses alertes.",
    },
  ],
};

export type SchoolProject = {
  title: string;
  icons: [string, string];
  description: string;
  tags: string;
  repo?: string;
};

export const schoolProjects: SchoolProject[] = [
  {
    title: "LetsGoBiking",
    icons: ["cs", "dotnet"],
    description:
      "Calculateur d’itinéraires à vélo et à pied basé sur l’API JCDecaux. Des services .NET auto-hébergés (proxy, cache et routeur) communiquent par message broker.",
    tags: "C#, .NET, ActiveMQ et systèmes distribués.",
    repo: "https://github.com/RayanOUTILI/LetsGoBiking",
  },
  {
    title: "SophiaEats",
    icons: ["java", "angular"],
    description:
      "Plateforme de commande de repas réalisée en équipe de cinq. J’y tenais la qualité et le support au Product Owner, avec la stratégie de tests, les user stories et le suivi en Kanban.",
    tags: "Java 21, Angular, Maven et Scrum.",
  },
  {
    title: "Jeu de Nim",
    icons: ["js", "docker"],
    description:
      "Application web où l’on joue au Nim contre une IA qui apprend par renforcement. L’API est documentée et le tout est conteneurisé avec Docker Compose.",
    tags: "JavaScript et Docker.",
  },
  {
    title: "Ticket to Ride",
    icons: ["java", "maven"],
    description:
      "Adaptation des Aventuriers du Rail en Java. Des bots aux stratégies différentes sont comparés sur 2 000 parties simulées.",
    tags: "Java et Maven.",
    repo: "https://github.com/RayanOUTILI/TicketToRide",
  },
];
