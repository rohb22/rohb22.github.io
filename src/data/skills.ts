import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Languages I use for software development.',
    skills: ['JavaScript', 'Python', 'PHP', 'C/C++'],
  },
  {
    id: 'frameworks-and-tools',
    title: 'Frameworks & Tools',
    summary: 'Web, backend, and database technologies I have worked with.',
    skills: ['React', 'Node.js', 'ExpressJS', 'Flask', 'CodeIgniter 4', 'MySQL'],
  },
  {
    id: 'learning',
    title: 'Currently learning',
    summary: 'Areas I’m exploring through small experiments.',
    skills: ['Machine learning', 'Model evaluation', 'AI engineering'],
  },
];
