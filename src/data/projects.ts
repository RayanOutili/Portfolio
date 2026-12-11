// les projets perso mis en avant et les projets d'école

export type Capture = { id: string; label: string; caption: string };

export type Showcase = {
  id: string;
  title: string;
  kicker: string;
  // sans adresse publique la vitrine n'a ni lien ni bouton
  url?: string;
  cta?: string;
  ctaLabel?: string;
  note?: string;
  tags: string;
  // la grande image et le format commun à toutes les captures
  main: string;
  ratio: [number, number];
  paragraphs: string[];
  captures: Capture[];
};

export const atlas: Showcase = {
  id: 'atlas',
  title: 'Atlas Party',
  kicker: 'Projet personnel, en ligne sur atlas.rayan-outili.fr',
  url: 'https://atlas.rayan-outili.fr',
  cta: 'Jouer à Atlas',
  ctaLabel: 'Jouer à Atlas Party sur atlas.rayan-outili.fr',
  tags: 'TypeScript, React, Fastify, Socket.IO et PostgreSQL.',
  main: 'ecrans',
  ratio: [1400, 715],
  paragraphs: [
    'Jeu de soirée multijoueur sur la géographie. La télé affiche la partie et les téléphones servent de manette.',
    'On y trouve 11 mini-jeux pour 2 à 8 joueurs par partie, et le serveur a tenu <strong>600 joueurs en même temps</strong> au test de charge.',
    'Un serveur qui fait autorité, un acteur par salon et un moteur de jeu pur qu’on peut rejouer, le tout sur un serveur à 1 processeur.',
  ],
  captures: [
    {
      id: 'salon',
      label: 'le salon',
      caption: 'Le salon, qu’on rejoint depuis son téléphone avec le code de la partie.',
    },
    { id: 'podium', label: 'le podium', caption: 'Le podium et les scores de fin de partie.' },
    {
      id: 'coup-de-crayon',
      label: 'le coup de crayon',
      caption: 'Le coup de crayon, où l’on redessine un pays au doigt.',
    },
    {
      id: 'grand-bluff',
      label: 'le grand bluff',
      caption: 'Le grand bluff, où l’on cherche la vraie réponse parmi les mensonges des autres.',
    },
  ],
};

export const pixelebrate: Showcase = {
  id: 'pixelebrate',
  title: 'Pixelebrate',
  kicker: 'Projet personnel, en ligne sur pixelebrate.rayan-outili.fr',
  url: 'https://pixelebrate.rayan-outili.fr',
  cta: 'Voir la démo',
  ctaLabel: 'Voir la démo de Pixelebrate sur pixelebrate.rayan-outili.fr',
  note: 'Code sur demande',
  tags: 'Java 21, Spring Boot, TypeScript, Python, FFmpeg, RabbitMQ, PostgreSQL et Angular.',
  main: 'mur',
  ratio: [16, 9],
  paragraphs: [
    'L’album photo partagé d’un mariage, d’un anniversaire ou d’une remise de diplômes. Les invités scannent un QR code et envoient leurs photos depuis le navigateur, sans rien installer, et elles arrivent en direct sur le grand écran.',
    'L’organisateur modère et choisit ses coups de cœur, un <strong>film souvenir se monte tout seul</strong> à la fin et l’album se télécharge en une archive.',
    'Cinq services qui ne se parlent que par messages, une outbox avec confirmation du broker et une saga d’effacement qui délivre un reçu à l’invité.',
  ],
  captures: [
    { id: 'accueil', label: 'l’accueil', caption: 'L’accueil, où l’organisateur crée l’album de son événement.' },
    { id: 'moderation', label: 'la modération', caption: 'La modération, où l’on masque une photo ou la marque en coup de cœur.' },
    { id: 'album', label: 'l’album', caption: 'L’album de fin de soirée avec le film et l’archive à télécharger.' },
    { id: 'film', label: 'le film', caption: 'Le carton de titre du film souvenir, monté par FFmpeg.' },
  ],
};

export const sanctuaire: Showcase = {
  id: 'sanctuaire',
  title: 'Sanctuaire',
  kicker: 'Projet d’école à Polytech Nice Sophia, en équipe de trois',
  note: 'Code bientôt public',
  tags: 'Java 21, Spring Boot, NestJS, MQTT, TimescaleDB, Angular et ArchUnit.',
  main: 'soigneur',
  ratio: [16, 10],
  paragraphs: [
    'Le suivi d’un refuge de réhabilitation animalière, des capteurs des enclos jusqu’aux écrans de l’équipe. Le soigneur, le vétérinaire et la direction ont chacun leur espace, et Hulotte la chouette résume l’état du refuge.',
    'Sept modèles de capteurs simulés publient en MQTT, chacun au format de son fabricant. Une télémétrie NestJS les traduit, les vérifie et les republie par une <strong>outbox</strong>.',
    'Le backend est un monolithe modulaire Spring Boot découpé en bounded contexts, dont <strong>sept règles ArchUnit</strong> vérifient les frontières à chaque build. Les alertes arrivent en direct sur les écrans.',
  ],
  captures: [
    { id: 'connexion', label: 'la connexion', caption: 'La connexion, avec un compte de démonstration par métier.' },
    { id: 'veterinaire', label: 'l’espace vétérinaire', caption: 'L’espace vétérinaire et les dossiers des animaux suivis.' },
    { id: 'dossier', label: 'le dossier médical', caption: 'Le dossier médical de Nayla, avec son poids en direct et ses seuils.' },
    { id: 'direction', label: 'l’espace direction', caption: 'L’espace direction, qui voit tout le refuge et ses alertes.' },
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
    title: 'LetsGoBiking',
    icons: ['cs', 'dotnet'],
    description:
      'Calculateur d’itinéraires à vélo et à pied basé sur l’API JCDecaux. Des services .NET auto-hébergés (proxy, cache et routeur) communiquent par message broker.',
    tags: 'C#, .NET, ActiveMQ et systèmes distribués.',
    repo: 'https://github.com/RayanOUTILI/LetsGoBiking',
  },
  {
    title: 'SophiaEats',
    icons: ['java', 'angular'],
    description:
      'Plateforme de commande de repas réalisée en équipe de cinq. J’y tenais la qualité et le support au Product Owner, avec la stratégie de tests, les user stories et le suivi en Kanban.',
    tags: 'Java 21, Angular, Maven et Scrum.',
  },
  {
    title: 'Jeu de Nim',
    icons: ['js', 'docker'],
    description:
      'Application web où l’on joue au Nim contre une IA qui apprend par renforcement. L’API est documentée et le tout est conteneurisé avec Docker Compose.',
    tags: 'JavaScript et Docker.',
  },
  {
    title: 'Ticket to Ride',
    icons: ['java', 'maven'],
    description:
      'Adaptation des Aventuriers du Rail en Java. Des bots aux stratégies différentes sont comparés sur 2 000 parties simulées.',
    tags: 'Java et Maven.',
    repo: 'https://github.com/RayanOUTILI/TicketToRide',
  },
];
