interface ProjectCoverProps {
  title: string;
  technologies: string[];
  isDark: boolean;
}

const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Typographic cover for projects without a screenshot: reads like a terminal, not a stock photo. */
export function ProjectCover({ title, technologies, isDark }: ProjectCoverProps) {
  const slug = slugify(title.split('—')[0]);
  return (
    <div
      className={`w-full h-full px-5 pt-14 pb-4 flex flex-col justify-between font-mono text-xs sm:text-sm overflow-hidden ${
        isDark ? 'bg-neutral-950 text-neutral-400' : 'bg-neutral-900 text-neutral-400'
      }`}
      style={{
        backgroundImage:
          'linear-gradient(rgba(34,211,238,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.06) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      aria-hidden="true"
    >
      <div>
        <span className="text-primary-300">~/luckberonne/</span>
        <span className="text-neutral-100">{slug}</span>
      </div>
      <div className="space-y-1">
        <div>
          <span className="text-primary-400">$</span> cat stack
        </div>
        <div className="text-neutral-200 leading-snug">
          {technologies.slice(0, 3).join(' · ')}
        </div>
      </div>
      <div className="flex justify-end">
        <span className="inline-block w-2 h-4 bg-primary-400/80" />
      </div>
    </div>
  );
}
