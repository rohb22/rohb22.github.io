import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  label: string;
  intro?: string;
  children: ReactNode;
}

export function Section({ id, title, label, intro, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <header className="section__header">
          <p className="eyebrow">{label}</p>
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {intro && <p className="section__intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
