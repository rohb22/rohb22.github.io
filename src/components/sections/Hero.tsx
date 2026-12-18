import { profile } from '../../data/profile';
import { ButtonLink } from '../ui/ButtonLink';

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {profile.name}<span aria-hidden="true">.</span>
          </h1>
          <p className="hero__lead">{profile.focus}</p>
          <p className="hero__summary">{profile.summary}</p>
          <div className="button-group">
            <ButtonLink href="#projects">View selected work <span aria-hidden="true">↓</span></ButtonLink>
            <a className="text-link hero__contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
