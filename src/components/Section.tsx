import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  icon: LucideIcon;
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
  icon: Icon,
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
      <div
        className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${
          isDark ? 'bg-primary-400/10 text-primary-300' : 'bg-primary-600/10 text-primary-700'
        }`}
      >
        <Icon size={22} />
      </div>
      <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className={`mt-2 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>{subtitle}</p>
      )}
    </div>
  );

  return (
    <section
      id={id}
      className={`py-20 px-4 ${
        alt ? (isDark ? 'bg-surface-dark-alt' : 'bg-surface-light-alt') : ''
      }`}
    >
      <div className="max-w-6xl mx-auto">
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
