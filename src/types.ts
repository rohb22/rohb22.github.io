export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  focus: string;
  location: string;
  email: string;
  summary: string;
  about: string[];
  education: { program: string; description?: string };
  socials: SocialLink[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: { src: string; alt: string };
  technologies: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}
