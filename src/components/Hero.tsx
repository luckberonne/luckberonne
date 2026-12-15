import React, { useEffect, lazy, Suspense } from 'react';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { GithubIcon } from './GithubIcon';
import { getProjects } from '../data/projects';
import { scrollToSection } from '../lib/sections';

// three.js is ~800 KB of the bundle and this is a decorative backdrop — split it
// out so it never blocks first paint or interactivity.
const MedusaeBackdrop = lazy(() =>
  import('./MedusaeBackdrop').then((m) => ({ default: m.MedusaeBackdrop })),
);

interface HeroProps {
  isDark: boolean;
  isVisible: boolean;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any;
}

const Hero: React.FC<HeroProps> = ({ isDark, isVisible, setIsVisible, t }) => {
  useEffect(() => {
    setIsVisible(true);
  }, [setIsVisible]);

  const projectsCount = getProjects(t).length;
  const stats = [
    { value: '5+', label: t.hero.statYears },
    { value: `${projectsCount}`, label: t.hero.statProjects },
    { value: '.NET · React', label: t.hero.statStack },
  ];

  const secondaryButton = `inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-colors ${
    isDark
      ? 'bg-neutral-900/70 border-white/10 text-neutral-100 hover:border-primary-400/60'
      : 'bg-white/80 border-neutral-300 text-neutral-800 hover:border-primary-500'
  }`;

  return (
    <section className="min-h-screen flex items-center relative px-4 pt-24 pb-16 overflow-hidden">
      <Suspense fallback={null}>
        <MedusaeBackdrop isDark={isDark} className="absolute inset-0 z-0" />
      </Suspense>
      <div
        className={`absolute inset-0 z-0 ${
          isDark
            ? 'bg-gradient-to-b from-neutral-950/70 via-neutral-950/40 to-neutral-950/30'
            : 'bg-gradient-to-b from-white/80 via-white/55 to-white/40'
        }`}
      ></div>

      <div
        className={`relative z-10 w-full max-w-6xl mx-auto grid md:grid-cols-[1.25fr_0.75fr] gap-10 md:gap-12 items-center transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <div>
          <span
            className={`inline-flex items-center gap-2 text-xs sm:text-sm px-3 py-1.5 rounded-full mb-6 ${
              isDark ? 'bg-primary-400/10 text-primary-300' : 'bg-primary-600/10 text-primary-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
            {t.hero.eyebrow}
          </span>

          <h1
            className={`font-display font-semibold tracking-tight leading-[1.05] text-4xl sm:text-5xl lg:text-7xl ${
              isDark ? 'text-neutral-50' : 'text-neutral-900'
            }`}
          >
            {t.hero.titleStart}{' '}
            <span
              className={`bg-gradient-to-r bg-clip-text text-transparent ${
                isDark
                  ? 'from-primary-200 via-primary-400 to-primary-600'
                  : 'from-primary-600 via-primary-500 to-primary-700'
              }`}
            >
              {t.hero.titleEmph}
            </span>{' '}
            {t.hero.titleEnd}
          </h1>

          <p
            className={`mt-6 text-lg md:text-xl max-w-[52ch] ${
              isDark ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            {t.hero.lead}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-primary-400 text-neutral-950 hover:bg-primary-300 transition-colors"
            >
              {t.hero.ctaProjects} <ArrowRight size={18} />
            </a>
            <a href={t.linkCV} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
              <Download size={18} /> {t.hero.ctaCV}
            </a>
            <a
              href="https://www.linkedin.com/in/lucas-beronne/"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <LinkedInIcon size={18} /> LinkedIn
            </a>
            <a
              href="https://github.com/luckberonne"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <GithubIcon size={18} /> GitHub
            </a>
            <a href="mailto:lucasberonne@gmail.com" className={secondaryButton}>
              <Mail size={18} /> Email
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-1 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border px-4 py-4 md:px-6 md:py-5 ${
                isDark
                  ? 'bg-neutral-900/70 border-white/10'
                  : 'bg-white/85 border-neutral-200'
              }`}
            >
              <div
                className={`font-display font-semibold text-xl md:text-3xl leading-tight ${
                  isDark ? 'text-primary-300' : 'text-primary-700'
                }`}
              >
                {stat.value}
              </div>
              <div className={`text-xs md:text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
