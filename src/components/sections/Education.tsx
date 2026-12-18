import { profile } from '../../data/profile';
import { Section } from '../layout/Section';

export function Education() {
  return (
    <Section id="education" label="Education" title="My studies">
      <article className="education-entry">
        <div>
          <p className="eyebrow">In progress</p>
          <h3 className="card__title">{profile.education.program}</h3>
          <p className="card__text">{profile.location}</p>
        </div>
        {profile.education.description && <p className="card__text">{profile.education.description}</p>}
      </article>
    </Section>
  );
}
