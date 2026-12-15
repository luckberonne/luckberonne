import { useState, useEffect } from 'react';
import { Sun, Moon, Languages, Terminal } from 'lucide-react';
import { scrollToSection } from '../lib/sections';
import { useActiveSection } from '../lib/useActiveSection';

const NAV_IDS = ['about', 'experience', 'projects', 'skills', 'education'] as const;

interface HeaderProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  lang: 'en' | 'es';
  setLang: (value: 'en' | 'es') => void;
  onOpenTerminal: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any;
}

export function Header({ isDark, setIsDark, lang, setLang, onOpenTerminal, t }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const active = useActiveSection([...NAV_IDS]);
  const navLabels: Record<(typeof NAV_IDS)[number], string> = {
    experience: t.nav.experience,
    projects: t.nav.projects,
    skills: t.nav.skills,
    education: t.nav.training,
    about: t.nav.about,
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? isDark
            ? 'bg-neutral-950/80 border-b border-white/5'
            : 'bg-surface-light/85 border-b border-neutral-200'
          : 'bg-transparent'
      } backdrop-blur-md`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="min-w-0">
          <h2
            onClick={scrollToTop}
            className={`text-lg sm:text-xl leading-tight font-display font-semibold tracking-tight bg-linear-to-r text-transparent bg-clip-text cursor-pointer hover:opacity-80 transition-opacity ${
              isDark
                ? 'from-primary-200 via-primary-400 to-primary-300'
                : 'from-primary-700 via-primary-600 to-primary-500'
            }`}
          >
            Lucas Ariel Beronne
          </h2>
          {/* En pantallas chicas el menú se oculta: se muestra la sección actual bajo el nombre. */}
          <button
            type="button"
            tabIndex={active ? 0 : -1}
            aria-hidden={!active}
            onClick={() => active && scrollToSection(active)}
            aria-label={active ? navLabels[active as (typeof NAV_IDS)[number]] : undefined}
            className={`md:hidden block max-w-full text-left font-mono text-[11px] leading-none py-1 truncate transition-all duration-200 ${
              active ? 'max-h-5 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
            } ${isDark ? 'text-primary-300 active:text-primary-100' : 'text-primary-700 active:text-primary-900'}`}
          >
            {active && (
              <>
                {String(NAV_IDS.indexOf(active as (typeof NAV_IDS)[number]) + 1).padStart(2, '0')}
                <span className="opacity-50"> / </span>
                {navLabels[active as (typeof NAV_IDS)[number]]}
              </>
            )}
          </button>
        </div>
        <nav className="hidden md:flex items-center gap-1" aria-label="Sections">
          {NAV_IDS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-current={active === id ? 'true' : undefined}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                active === id
                  ? isDark
                    ? 'bg-primary-400/15 text-primary-300'
                    : 'bg-primary-600/10 text-primary-700'
                  : isDark
                  ? 'text-neutral-300 hover:text-white hover:bg-white/5'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-900/5'
              }`}
            >
              {navLabels[id]}
            </button>
          ))}
        </nav>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            aria-label={lang === 'en' ? 'EN · switch language to Spanish' : 'ES · cambiar idioma a inglés'}
            className={`p-1.5 rounded-lg flex items-center ${
              isDark
                ? 'bg-white/5 hover:bg-white/10 ring-1 ring-white/10'
                : 'bg-neutral-900/5 hover:bg-neutral-900/10 ring-1 ring-neutral-200'
            } transition-colors backdrop-blur-xs`}
          >
            <Languages size={16} />
            <span className="ml-1 text-xs sm:text-sm">{lang.toUpperCase()}</span>
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label={
              lang === 'en'
                ? isDark ? 'Switch to light theme' : 'Switch to dark theme'
                : isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
            }
            className={`p-1.5 rounded-lg ${
              isDark
                ? 'bg-white/5 hover:bg-white/10 ring-1 ring-white/10'
                : 'bg-neutral-900/5 hover:bg-neutral-900/10 ring-1 ring-neutral-200'
            } transition-colors backdrop-blur-xs`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={onOpenTerminal}
            aria-label="Open terminal"
            title="Open terminal (T)"
            className={`p-1.5 rounded-lg flex ${
              isDark
                ? 'bg-white/5 hover:bg-white/10 ring-1 ring-white/10'
                : 'bg-neutral-900/5 hover:bg-neutral-900/10 ring-1 ring-neutral-200'
            } transition-colors backdrop-blur-xs`}
          >
            <Terminal size={16} />
          </button>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-0 h-0.5 bg-primary-400 origin-left transition-transform duration-150"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
      />
    </header>
  );
}