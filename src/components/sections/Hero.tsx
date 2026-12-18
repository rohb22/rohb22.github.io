import { profile } from '../../data/profile';
import { ButtonLink } from '../ui/ButtonLink';

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <p className="eyebrow">
          {profile.role} <span aria-hidden="true">&middot;</span> {profile.location}
        </p>
        <h1 id="hero-title" className="hero__title">
          {profile.name}
        </h1>
        <p className="hero__lead">
          {profile.focus}. {profile.goal}.
        </p>
        <p className="hero__summary">{profile.summary}</p>
        <div className="button-group">
          <ButtonLink href="#projects">View projects</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
