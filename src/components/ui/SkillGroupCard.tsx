import type { SkillGroup } from '../../types';
import { Tag } from './Tag';

interface SkillGroupCardProps {
  group: SkillGroup;
}

export function SkillGroupCard({ group }: SkillGroupCardProps) {
  return (
    <article className="card">
      <h3 className="card__title">{group.title}</h3>
      <p className="card__text">{group.summary}</p>
      <ul className="tag-list" aria-label={`${group.title} skills`}>
        {group.skills.map((skill) => (
          <li key={skill}>
            <Tag>{skill}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
