// les infos de base reprises un peu partout sur la page

export const site = {
  name: 'Rayan Outili',
  title: 'Rayan Outili, ingénieur logiciel back-end',
  description:
    'Élève ingénieur logiciel à Polytech Nice Sophia, en alternance chez PRO BTP. Je conçois des API et des services back-end en Java et Spring Boot, et je cherche un CDI à partir de septembre 2027.',
  email: 'rayan.outili@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayan-outili',
  github: 'https://github.com/RayanOUTILI',
  cv: '/cv-rayan-outili.pdf',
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
    when: 'Depuis février 2026',
    title: 'PRO BTP Groupe, concepteur développeur',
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
