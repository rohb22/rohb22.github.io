import { projects } from '../../data/projects';
import { Section } from '../layout/Section';
import { ProjectCard } from '../ui/ProjectCard';

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="A selection of things I have built across mobile apps, web tools, and interactive simulations."
    >
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
