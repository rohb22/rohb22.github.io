import type { Project } from '../../types';
import { ButtonLink } from './ButtonLink';
import { Tag } from './Tag';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card project-card">
      <div className="project-card__content">
        <h3 className="card__title">{project.title}</h3>
        <p className="card__text">{project.description}</p>
      </div>
      <div className="project-card__footer">
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Tag>{technology}</Tag>
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="project-card__links">
            {project.links.map((link) => (
              <ButtonLink key={link.href} href={link.href} variant="secondary" external>
                {link.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
