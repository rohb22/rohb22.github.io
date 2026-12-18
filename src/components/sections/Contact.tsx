import { profile } from '../../data/profile';
import { Section } from '../layout/Section';
import { ButtonLink } from '../ui/ButtonLink';

export function Contact() {
  return (
    <Section
      id="contact"
      label="05 / Contact"
      title="Let’s talk."
      intro="I’m interested in software engineering opportunities and in meeting people who like building useful things."
    >
      <div className="contact-panel">
        <div>
          <a className="contact-panel__email" href={`mailto:${profile.email}`}>
            {profile.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="button-group">
          {profile.socials.map((social) => (
            <ButtonLink key={social.label} href={social.href} variant="secondary" external>
              {social.label} <span aria-hidden="true">↗</span>
            </ButtonLink>
          ))}
        </div>
      </div>
    </Section>
  );
}
