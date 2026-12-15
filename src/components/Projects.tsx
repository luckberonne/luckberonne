import { useState } from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { LazyImage } from './LazyImage';
import { getProjects, type Project, type ProjectCategory } from '../data/projects';

interface ProjectsProps {
  t: any;
  isDark: boolean;
}

type Filter = 'all' | ProjectCategory;

const FILTERS: Filter[] = ['all', 'web', 'ai', 'dotnet', 'linux', 'other'];
const PAGE_SIZE = 9;
const MAX_TECH = 4;

export function Projects({ t, isDark }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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
    setVisibleCount(PAGE_SIZE);
  };

  const renderCard = (project: Project) => {
    const techs = project.technologies.slice(0, MAX_TECH);
    const extra = project.technologies.length - techs.length;
    return (
      <article
        key={project.title}
        className={`project-card relative ${
          project.featured ? 'lg:col-span-3' : 'lg:col-span-2'
        } sm:col-span-1 ${
          isDark
            ? 'bg-surface-dark border border-white/10 hover:border-primary-400/50'
            : 'bg-surface-light border border-neutral-200 hover:border-primary-500/50'
        } rounded-2xl shadow-lg overflow-hidden group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
      >
        <div className="relative aspect-video overflow-hidden">
          <LazyImage
            src={project.image}
            webpSrc={project.imageWebp}
            alt={project.title}
            className="block w-full h-full"
            imgClassName="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          <span
            className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full border backdrop-blur ${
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
                className={`px-2.5 py-0.5 rounded-full text-xs ${
                  isDark ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {tech}
              </span>
            ))}
            {extra > 0 && (
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs ${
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
    <section
      id="projects"
      className={`py-24 px-4 ${isDark ? 'bg-surface-dark-alt' : 'bg-surface-light-alt'}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center space-x-4 mb-2">
              <Code2 className="text-primary-300" size={32} />
              <h2 className="text-4xl font-bold">{t.projects}</h2>
            </div>
            <p className={isDark ? 'text-neutral-300' : 'text-neutral-600'}>
              {t.projectsUi.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.projects}>
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(f)}
                  className={`px-3.5 py-2 rounded-full text-sm border transition-colors ${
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
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
          {visible.map(renderCard)}
        </div>

        {remaining > 0 && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-colors ${
                isDark
                  ? 'bg-neutral-900/70 border-white/10 hover:border-primary-400/60'
                  : 'bg-white border-neutral-300 hover:border-primary-500'
              }`}
            >
              {t.projectsUi.showMore} ({remaining} {t.projectsUi.remaining})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
