import { ReactNode } from 'react';

interface SectionShellProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({ id, title, subtitle, children, className = '' }: SectionShellProps) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
