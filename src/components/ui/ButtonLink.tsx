import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
}: ButtonLinkProps) {
  const className = `button button--${variant}`;

  if (external) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
