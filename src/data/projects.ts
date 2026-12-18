import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'project-manager',
    title: 'Project Manager',
    category: 'Mobile app',
    description:
      'A React Native app built with Expo for writing down and organizing project ideas.',
    technologies: ['React Native', 'Expo'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/rohb22/Project-Manager',
      },
    ],
  },
  {
    id: 'thermal-expansion-simulator',
    title: 'Thermal Expansion Simulator',
    category: 'Academic group project',
    description:
      'My group built this simulator in Godot and C++ for a class requirement. You can enter values like the starting length and temperature to see how a material expands or contracts.',
    technologies: ['Godot', 'C++'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/rohb22/thermal-expansion-simulator',
      },
    ],
  },
  {
    id: 'ayanon-timer',
    title: 'Ayanon Timer',
    category: 'Web app',
    description:
      'A study timer built with React. It alternates between study sessions and breaks, with adjustable durations and optional background music.',
    technologies: ['React'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/rohb22/ayanontimer',
      },
    ],
  },
  {
    id: 'bookmark',
    title: 'Bookmark',
    category: 'PDF reader',
    description: 'A JavaScript PDF reader that remembers your last page in the browser. The file itself isn’t saved, so you open the PDF again to pick up where you left off.',
    technologies: ['JavaScript'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/rohb22/bookmark',
      },
    ],
  },
];
