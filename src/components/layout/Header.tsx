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
          {profile.name}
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
      </div>
    </header>
  );
}
