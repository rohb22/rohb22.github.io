import { navigation } from '../../data/navigation';
import { profile } from '../../data/profile';

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          className="site-header__brand"
          href="#hero"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="brand-mark" aria-hidden="true">rp<span>.</span></span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="site-nav">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="site-nav__link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="header-contact" href="#contact">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
