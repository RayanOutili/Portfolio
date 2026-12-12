// les infos de base reprises un peu partout sur la page

export const site = {
  name: 'Rayan Outili',
  title: 'Rayan Outili, ingénieur logiciel full-stack',
  description:
    'Élève ingénieur logiciel à Polytech Nice Sophia, en alternance chez PRO BTP. Je développe en full-stack avec Java, Spring Boot et Angular, et je cherche un CDI à partir de septembre 2027.',
  email: 'rayan.outili@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayan-outili',
  github: 'https://github.com/RayanOUTILI',
  // le bouton reste gris tant que le pdf n'est pas dans public
  cv: null as string | null,
  formAction: 'https://formsubmit.co/rayan.outili@gmail.com',
  formAjax: 'https://formsubmit.co/ajax/rayan.outili@gmail.com',
};

export type NavLink = { id: string; label: string };

export const navLinks: NavLink[] = [
  { id: 'apropos', label: 'À propos' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
];

export type NowItem = { when: string; title: string; detail?: string; thumb?: boolean };

export const now: NowItem[] = [
  {
    when: 'Depuis septembre 2024',
    title: 'Alternance chez PRO BTP Groupe',
    detail: 'Trois ans, développeur full-stack puis concepteur développeur.',
  },
  {
    when: 'Dernière année',
    title: 'Polytech Nice Sophia',
    detail: 'Spécialité Sustainable Software Engineering.',
  },
  {
    when: 'En double diplôme',
    title: 'Master MAE à l’IAE Nice',
    detail: 'Management et administration des entreprises.',
  },
  {
    when: 'Projet personnel en ligne',
    title: 'Atlas Party',
    detail: '600 joueurs en même temps au test de charge.',
    thumb: true,
  },
];

export type Tech = { icon: string; label: string };

export const technos: Tech[] = [
  { icon: 'java', label: 'Java' },
  { icon: 'spring', label: 'Spring' },
  { icon: 'angular', label: 'Angular' },
  { icon: 'ts', label: 'TypeScript' },
  { icon: 'docker', label: 'Docker' },
  { icon: 'kubernetes', label: 'Kubernetes' },
];
