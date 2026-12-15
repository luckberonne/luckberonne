import type { ReactNode } from 'react';

const INDEX: Record<string, string> = {
  about: '01',
  experience: '02',
  projects: '03',
  skills: '04',
  education: '05',
};

interface SectionProps {
  id: string;
  /** Nombre de la sección en el idioma activo (igual al del menú / encabezado). Por defecto el id. */
  label?: string;
  title: string;
  subtitle?: string;
  isDark: boolean;
  /** Alternate background band. */
  alt?: boolean;
  /** "split": sticky title column + content. "wide": title row above full-width content. */
  layout?: 'split' | 'wide';
  /** Extra content under the title (split) or at the right of the title (wide). */
  aside?: ReactNode;
  children: ReactNode;
}

/** Shared shell so every section has the same spacing, heading and layout rhythm. */
export function Section({
  id,
  label,
  title,
  subtitle,
  isDark,
  alt = false,
  layout = 'split',
  aside,
  children,
}: SectionProps) {
  const heading = (
    <div>
      <p
        className={`font-mono text-xs tracking-wider mb-4 ${
          isDark ? 'text-primary-300' : 'text-primary-700'
        }`}
      >
        {INDEX[id] ?? '00'} <span className="opacity-50">/</span> {label ?? id}
      </p>
      <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className={`mt-3 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>{subtitle}</p>
      )}
    </div>
  );

  return (
    <section
      id={id}
      className={`py-16 px-4 ${
        alt ? (isDark ? 'bg-surface-dark-alt' : 'bg-surface-light-alt') : ''
      }`}
    >
      <div
        className={`max-w-6xl mx-auto border-t pt-10 ${
          isDark ? 'border-white/15' : 'border-neutral-300'
        }`}
      >
        {layout === 'split' ? (
          <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start space-y-6">
              {heading}
              {aside}
            </div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              {heading}
              {aside}
            </div>
            {children}
          </>
        )}
      </div>
    </section>
  );
}
