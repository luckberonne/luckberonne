import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { Section } from './Section';
import { ShowMoreButton } from './ShowMoreButton';
import { LazyImage } from './LazyImage';
import { getProjects, defaultImageUrl, type Project, type ProjectCategory } from '../data/projects';
import { ProjectCover } from './ProjectCover';
import { slugify } from '../lib/sections';

interface ProjectsProps {
  t: any;
  isDark: boolean;
}

type Filter = 'all' | ProjectCategory;

const FILTERS: Filter[] = ['all', 'web', 'ai', 'dotnet', 'linux', 'other'];

/** Columnas de la grilla según el ancho (mismos cortes que sm / lg de Tailwind). */
function useColumns(): 1 | 2 | 3 {
  const get = (): 1 | 2 | 3 =>
    typeof window === 'undefined' ? 3 : window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1;
  const [cols, setCols] = useState<1 | 2 | 3>(get);
  useEffect(() => {
    const update = () => setCols(get());
    const queries = [window.matchMedia('(min-width: 640px)'), window.matchMedia('(min-width: 1024px)')];
    queries.forEach((q) => q.addEventListener('change', update));
    return () => queries.forEach((q) => q.removeEventListener('change', update));
  }, []);
  return cols;
}

// Siempre filas completas mientras haya "Ver más": 2 filas al inicio en escritorio y
// 2 filas por clic (6); en tablet 4 tarjetas (2 filas) y en celular 3 tarjetas.
const INITIAL = { 1: 6, 2: 8, 3: 6 } as const;
const STEP = { 1: 3, 2: 4, 3: 6 } as const;
const MAX_TECH = 4;

export function Projects({ t, isDark }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const cols = useColumns();
  const [pages, setPages] = useState(0);
  const visibleCount = INITIAL[cols] + pages * STEP[cols];

  const all = getProjects(t);
  const filtered = all.filter((p) => filter === 'all' || p.category === filter);
  // Featured projects first, keeping the original order inside each group.
  const sorted = [...filtered.filter((p) => p.featured), ...filtered.filter((p) => !p.featured)];
  const visible = sorted.slice(0, visibleCount);
  const remaining = sorted.length - visible.length;

  const countFor = (f: Filter) =>
    f === 'all' ? all.length : all.filter((p) => p.category === f).length;

  const selectFilter = (f: Filter) => {
    setFilter(f);
    setPages(0);
  };

  const renderCard = (project: Project) => {
    const techs = project.technologies.slice(0, MAX_TECH);
    const extra = project.technologies.length - techs.length;
    return (
      <article
        key={project.title}
        className={`project-card relative ${
          isDark
            ? 'bg-surface-dark border border-white/10 hover:border-primary-400/50'
            : 'bg-surface-light border border-neutral-200 hover:border-primary-500/50'
        } rounded-lg  overflow-hidden group flex flex-col h-full transition-all duration-300 hover:border-primary-400/60`}
      >
        <div className="relative aspect-video overflow-hidden">
          {project.image === defaultImageUrl ? (
            <ProjectCover
              title={project.title}
              technologies={project.technologies}
              isDark={isDark}
            />
          ) : (
            <LazyImage
              src={project.image}
              webpSrc={project.imageWebp}
              alt={project.title}
              className="block w-full h-full"
              imgClassName="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          )}
          <span
            className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full border backdrop-blur-sm ${
              isDark
                ? 'bg-neutral-950/75 text-neutral-100 border-white/10'
                : 'bg-white/85 text-neutral-800 border-neutral-200'
            }`}
          >
            {project.featured ? `${t.projectsUi.featured} · ` : ''}
            {t.projectsUi[project.category]}
          </span>
          {project.unmaintained && (
            <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-red-600 text-white">
              {t.unmaintained}
            </span>
          )}
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
          <h3 className="text-lg sm:text-xl font-display font-semibold">{project.title}</h3>
          <p
            className={`text-sm line-clamp-3 ${
              isDark ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {techs.map((tech) => (
              <span
                key={tech}
                className={`px-2 py-0.5 text-xs font-mono rounded text-xs ${
                  isDark ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {tech}
              </span>
            ))}
            {extra > 0 && (
              <span
                className={`px-2 py-0.5 text-xs font-mono rounded text-xs ${
                  isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-500'
                }`}
              >
                +{extra}
              </span>
            )}
          </div>
          <div className="mt-auto pt-2 flex flex-wrap gap-4 text-sm font-semibold">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${
                  isDark ? 'text-primary-300 hover:text-primary-200' : 'text-primary-700 hover:text-primary-600'
                }`}
              >
                {t.viewProject} <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${
                  isDark ? 'text-neutral-200 hover:text-white' : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                {t.viewCode} <GithubIcon size={15} />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <Section
      id="projects"
      slug={slugify(t.nav.projects)}
      title={t.projects}
      subtitle={t.projectsUi.subtitle}
      isDark={isDark}
      alt
      layout="wide"
      aside={
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.projects}>
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => selectFilter(f)}
                className={`px-3 py-1.5 rounded font-mono text-sm border transition-colors ${
                  active
                    ? 'bg-primary-400 text-neutral-950 border-transparent font-semibold'
                    : isDark
                    ? 'border-white/10 text-neutral-300 hover:border-primary-400/60'
                    : 'border-neutral-300 text-neutral-700 hover:border-primary-500'
                }`}
              >
                {t.projectsUi[f]} <span className="opacity-70">{countFor(f)}</span>
              </button>
            );
          })}
        </div>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">{visible.map(renderCard)}</div>

      {remaining > 0 && (
        <ShowMoreButton
          isDark={isDark}
          onClick={() => setPages((n) => n + 1)}
          label={`${t.projectsUi.showMore} (${remaining} ${t.projectsUi.remaining})`}
        />
      )}
    </Section>
  );
}
