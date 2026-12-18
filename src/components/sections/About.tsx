import { profile } from '../../data/profile';
import { Section } from '../layout/Section';

export function About() {
  return (
    <Section id="about" label="About" title="About me">
      <div className="prose">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
