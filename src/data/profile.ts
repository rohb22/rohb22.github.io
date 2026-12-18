import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Rohb Paloma',
  role: 'Software Engineer',
  focus: 'Software Development & AI',
  location: 'Philippines',
  email: 'rohbpaloma@gmail.com',
  summary:
    'I’m a Computer Engineering student from the Philippines. I build software, and I’m learning how to make machine learning useful in real applications.',
  about: [
    'Most of my projects start with something small I want to fix: an idea I keep forgetting, a study session that needs structure, or a physics concept that’s easier to understand when I can play with it.',
    'Right now I’m working on my software engineering fundamentals and exploring how to build and evaluate machine learning models. I like projects that let me see the whole thing through, from the first sketch to a tool someone can actually use.',
  ],
  education: {
    program: 'Computer Engineering',
    description: 'My coursework spans programming, computer systems, and engineering fundamentals. I use side projects to practice what doesn’t always fit into a lab exercise: designing an interface, making trade-offs, and getting a tool ready for someone else to try.',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/rohb22' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohb22/' },
  ],
};
