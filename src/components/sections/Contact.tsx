import { profile } from '../../data/profile';
import { Section } from '../layout/Section';
import { ButtonLink } from '../ui/ButtonLink';

export function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="Have a role, project, or idea you would like to discuss? Reach out by email or connect with me online."
    >
      <div className="contact-panel">
        <div>
          <p className="contact-panel__label">Email</p>
          <a className="contact-panel__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="button-group">
          {profile.socials.map((social) => (
            <ButtonLink key={social.label} href={social.href} variant="secondary" external>
              {social.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </Section>
  );
}
