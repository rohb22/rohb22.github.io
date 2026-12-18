import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Rohb Paloma',
  role: 'Software developer',
  focus: 'Software developer',
  location: 'Philippines',
  email: 'rohbpaloma@gmail.com',
  summary:
    'I’m a Computer Engineering student from the Philippines. I’m interested in software development and AI.',
  about: [
    'I built most of the projects here while I was learning to program and trying out different tools. Project Manager, Ayanon Timer, and Bookmark were personal projects I worked on outside class.',
    'I’m currently learning machine learning and starting to explore AI engineering.',
  ],
  education: {
    program: 'Computer Engineering',
    description: 'C++ was part of my first-year coursework. I used it with Godot for the thermal expansion simulator, a group assignment for class.',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/rohb22' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohb22/' },
  ],
};
