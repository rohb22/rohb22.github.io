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
  goal: string;
  location: string;
  email: string;
  summary: string;
  about: string[];
  socials: SocialLink[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}
