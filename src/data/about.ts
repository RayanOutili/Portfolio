// la frise du parcours dans la section à propos

export type Step = { years: string; title: string; detail: string; highlight?: string };

export const timeline: Step[] = [
  {
    years: '2026 à 2027',
    title: 'Master MAE',
    detail: 'Double diplôme en management à l’IAE Nice, mené en parallèle de la dernière année d’ingénieur.',
  },
  {
    years: '2024 à 2027',
    title: 'Diplôme d’ingénieur',
    detail: 'Polytech Nice Sophia en alternance chez PRO BTP, spécialité Sustainable Software Engineering.',
  },
  {
    years: '2022 à 2024',
    title: 'BUT Informatique',
    detail: 'IUT Nice Côte d’Azur, parcours réalisation d’applications, terminé',
    highlight: 'major de promotion',
  },
  {
    years: '2022',
    title: 'Baccalauréat général',
    detail: 'Lycée Thierry Maulnier, spécialités Mathématiques et NSI, obtenu avec',
    highlight: 'mention très bien',
  },
];
