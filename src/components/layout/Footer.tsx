import { profile } from '../../data/profile';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          &copy; {currentYear} {profile.name}
        </p>
      </div>
    </footer>
  );
}
