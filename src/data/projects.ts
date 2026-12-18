import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'project-manager',
    title: 'Project Manager',
    description:
      'A mobile app to quickly capture and organize project ideas, so no good concept gets forgotten.',
    technologies: ['React Native', 'Expo'],
    links: [
      {
        label: 'View source',
        href: 'https://github.com/rohb22/Project-Manager',
      },
    ],
  },
  {
    id: 'thermal-expansion-simulator',
    title: 'Thermal Expansion Simulator',
    description:
      'A physics-based simulation built with Godot that visually demonstrates thermal expansion as an interactive, accessible educational tool.',
    technologies: ['Godot'],
    links: [
      {
        label: 'View source',
        href: 'https://github.com/rohb22/thermal-expansion-simulator',
      },
    ],
  },
  {
    id: 'ayanon-timer',
    title: 'Ayanon Timer',
    description:
      'A minimalist productivity tool that helps students manage study sessions with a clean countdown interface, session tracking, and optional break reminders.',
    technologies: ['React'],
    links: [
      {
        label: 'View source',
        href: 'https://github.com/rohb22/ayanontimer',
      },
    ],
  },
  {
    id: 'bookmark',
    title: 'Bookmark',
    description: 'A personal bookmarking tool for PDF books.',
    technologies: ['JavaScript'],
    links: [
      {
        label: 'View source',
        href: 'https://github.com/rohb22/bookmark',
      },
    ],
  },
];
