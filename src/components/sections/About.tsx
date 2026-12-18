import { profile } from '../../data/profile';
import { Section } from '../layout/Section';

export function About() {
  return (
    <Section id="about" label="02 / About" title="A little about me">
      <div className="prose">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
