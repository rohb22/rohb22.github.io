import { profile } from '../../data/profile';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          &copy; {currentYear} {profile.name}
        </p>
        <a className="text-link" href="#hero">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
