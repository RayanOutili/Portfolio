// le projet perso mis en avant et les projets d'école

export type Capture = { id: string; label: string; caption: string };

export const atlas = {
  title: 'Atlas Party',
  kicker: 'Projet personnel, en ligne sur atlas.rayan-outili.fr',
  url: 'https://atlas.rayan-outili.fr',
  tags: 'TypeScript, React, Fastify, Socket.IO et PostgreSQL.',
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
  ] satisfies Capture[],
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
