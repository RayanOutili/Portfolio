// les compétences par domaine

export type Skill = { icon: string; label: string };
export type SkillRow = { title: string; items: Skill[] };

export const skillRows: SkillRow[] = [
  {
    title: 'Back-end',
    items: [
      { icon: 'java', label: 'Java' },
      { icon: 'spring', label: 'Spring Boot' },
      { icon: 'python', label: 'Python' },
      { icon: 'cs', label: 'C#' },
    ],
  },
  {
    title: 'Front-end',
    items: [
      { icon: 'angular', label: 'Angular' },
      { icon: 'ts', label: 'TypeScript' },
      { icon: 'js', label: 'JavaScript' },
    ],
  },
  {
    title: 'DevOps et observabilité',
    items: [
      { icon: 'docker', label: 'Docker' },
      { icon: 'kubernetes', label: 'Kubernetes' },
      { icon: 'githubactions', label: 'GitHub Actions' },
      { icon: 'grafana', label: 'Grafana' },
    ],
  },
  {
    title: 'Outils',
    items: [
      { icon: 'git', label: 'Git' },
      { icon: 'maven', label: 'Maven' },
      { icon: 'idea', label: 'IntelliJ IDEA' },
      { icon: 'linux', label: 'Linux' },
    ],
  },
  {
    title: 'Agents IA',
    items: [
      { icon: 'claudecode', label: 'Claude Code' },
      { icon: 'copilot', label: 'GitHub Copilot' },
      { icon: 'openspec', label: 'OpenSpec' },
      { icon: 'mcp', label: 'MCP' },
    ],
  },
];
