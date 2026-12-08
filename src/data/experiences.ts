// les expériences pro avec un ou plusieurs postes chacune

export type Role = {
  title: string;
  when: string;
  context: string;
  missions: string;
};

export type Experience = {
  id: string;
  company: string;
  where: string;
  kind: string;
  kindDetail: string;
  roles: Role[];
  tags: string;
  open?: boolean;
};

export const experiences: Experience[] = [
  {
    id: 'pro-btp',
    company: 'PRO BTP',
    where: 'Cagnes-sur-Mer, de septembre 2024 à septembre 2027',
    kind: 'Alternance',
    kindDetail: 'Deux postes en trois ans, du développement full stack à la conception.',
    open: true,
    roles: [
      {
        title: 'Concepteur Développeur',
        when: 'De février 2026 à aujourd’hui',
        context:
          'Conception d’un service Spring Boot qui route les flux entre systèmes d’information pour le tiers payant santé.',
        missions:
          'Je conçois l’API REST du service et je la présente en comités techniques. J’ai mené les tests de charge avant la mise en production, sur une base de plusieurs millions de lignes. Je prends en compte le RGPD, puisque le service traite des données de santé.',
      },
      {
        title: 'Développeur Full Stack',
        when: 'De septembre 2024 à janvier 2026',
        context: 'Applications internes en Java et Angular pour les équipes du groupe.',
        missions:
          'J’ai développé des applications internes pour les congés payés des salariés du BTP et pour les schémas comptables. J’ai mené la migration technologique de l’application d’envoi automatique de SMS du groupe. J’ai aussi construit des tableaux de bord Grafana pour les métriques d’audit, des événements applicatifs aux appels API.',
      },
    ],
    tags: 'Java, Spring Boot, Angular, API REST, SOAP, AOP et Grafana.',
  },
  {
    id: 'monaco-telecom',
    company: 'Monaco Telecom',
    where: 'Monaco, de mai à août 2026',
    kind: 'Stage',
    kindDetail: 'Ingénieur logiciel',
    roles: [
      {
        title: 'Plateforme de provisioning',
        when: 'Quatre mois',
        context: 'Plateforme qui active les abonnements mobile, fibre et TV.',
        missions:
          'J’ai travaillé sur des microservices Spring Boot et Quarkus qui communiquent de façon asynchrone par message broker et se déploient sur Kubernetes. J’ai écrit des mocks d’équipements réseau pour tester les parcours d’activation. J’ai orchestré des processus métier en BPMN et livré des fonctionnalités Angular en production.',
      },
    ],
    tags: 'Spring Boot, Quarkus, microservices, BPMN, Kubernetes et Angular.',
  },
  {
    id: 'i3s',
    company: 'i3S / CNRS',
    where: 'Biot, d’avril à juin 2024',
    kind: 'Stage',
    kindDetail: 'Recherche et développement',
    roles: [
      {
        title: 'Réalité augmentée sur HoloLens',
        when: 'Trois mois',
        context: 'Stage de recherche et développement au laboratoire i3S.',
        missions: 'J’ai développé une bibliothèque de réalité augmentée pour le casque HoloLens.',
      },
    ],
    tags: 'C# et Unity.',
  },
];
