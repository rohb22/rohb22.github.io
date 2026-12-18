import { useState } from 'react';
import type { Project } from '../../types';
import { Tag } from './Tag';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [failedImage, setFailedImage] = useState<string>();
  const image = project.image;
  return (
    <article className="card project-card">
      {image && (
        <div className="project-card__visual">
          {failedImage === image.src ? (
            <p className="project-placeholder">Screenshot unavailable</p>
          ) : (
            <img src={image.src} alt={image.alt} loading="lazy" onError={() => setFailedImage(image.src)} />
          )}
        </div>
      )}
      <div className="project-card__content">
        <p className="eyebrow">{project.category}</p>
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
              <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label}: ${project.title} (opens in a new tab)`}>
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
