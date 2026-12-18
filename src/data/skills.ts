import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Languages I’ve used in coursework or projects.',
    skills: ['JavaScript', 'Python', 'PHP', 'C/C++'],
  },
  {
    id: 'frameworks-and-tools',
    title: 'Frameworks & Tools',
    summary: 'Tools I’ve worked with while building apps.',
    skills: ['React', 'Node.js', 'Express', 'Flask', 'CodeIgniter 4', 'MySQL'],
  },
  {
    id: 'learning',
    title: 'Currently learning',
    summary: 'Topics I’m just getting started with.',
    skills: ['Machine learning', 'AI engineering'],
  },
];
