// Rendered at 192px (perfil) and 24px (logo) — sized for 2x/4x displays, not full res.
import perfil from '../assets/images/perfil.jpeg?w=400&quality=75&format=jpeg';
import perfilWebp from '../assets/images/perfil.jpeg?w=400&quality=75&format=webp';
import githubLogo from '../assets/images/GithubLogo.jpeg?w=96&quality=75&format=jpeg';
import githubLogoWebp from '../assets/images/GithubLogo.jpeg?w=96&quality=75&format=webp';
import { Download } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { LinkedInIcon } from './LinkedInIcon';
import { LazyImage } from './LazyImage';
import { Section } from './Section';
import { careerYears, withYears } from '../data/career';
import { slugify } from '../lib/sections';

interface AboutProps {
  t: any;
  isDark: boolean;
}

export function About({ t, isDark }: AboutProps) {
  const f = t.aboutFacts ?? t.sectionsUi.aboutFacts;
  const years = careerYears();
  const facts = [
    { label: f.experience, value: `${years}+ ${f.experienceUnit}` },
    { label: f.stack, value: f.stackValue },
    { label: f.location, value: f.locationValue },
    { label: f.role, value: f.roleValue },
  ];
  const muted = isDark ? 'text-neutral-300' : 'text-neutral-600';
  const button = `inline-flex items-center gap-2 px-3.5 py-2 rounded font-mono text-sm border transition-colors ${
    isDark
      ? 'border-white/20 text-neutral-100 hover:border-primary-400/70 hover:text-primary-300'
      : 'border-neutral-400 text-neutral-800 hover:border-primary-600 hover:text-primary-700'
  }`;

  return (
    <Section id="about" slug={slugify(t.nav.about)} title={t.about} subtitle={t.sectionsUi.about} isDark={isDark}>
      <div
        className={`${
          isDark ? 'bg-surface-dark border border-white/10' : 'bg-surface-light border border-neutral-200'
        } rounded-lg overflow-hidden`}
      >
        <div className="p-5 sm:p-8 grid sm:grid-cols-[auto_1fr] gap-x-8 gap-y-6">
          <div className="flex items-center gap-4 sm:block">
            <div className="relative shrink-0">
              <LazyImage
                src={perfil}
                webpSrc={perfilWebp}
                alt="Lucas Ariel Beronne"
                className="block"
                imgClassName="w-24 h-24 sm:w-44 sm:h-44 rounded-lg object-cover"
              />
              <a
                href="https://github.com/luckberonne"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`absolute -bottom-2 -right-2 p-0.5 rounded-full ring-2 ${
                  isDark ? 'bg-neutral-900 ring-neutral-900' : 'bg-white ring-white'
                } overflow-hidden`}
              >
                <LazyImage
                  src={githubLogo}
                  webpSrc={githubLogoWebp}
                  alt="GitHub"
                  className="block"
                  imgClassName="w-6 h-6 object-cover rounded-full"
                />
              </a>
            </div>
            <div className="sm:hidden">
              <p className="font-display font-semibold text-lg leading-tight">Lucas Ariel Beronne</p>
              <p className={`text-sm mt-1 ${muted}`}>{t.role}</p>
            </div>
          </div>

          <div className="min-w-0">
            <p className={`${muted} text-base sm:text-lg leading-relaxed`}>{withYears(t.aboutText)}</p>

            <dl className={`mt-6 grid gap-x-6 gap-y-3 font-mono text-sm border-t pt-5 ${
              isDark ? 'border-white/10' : 'border-neutral-200'
            }`}>
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className={isDark ? 'text-primary-300' : 'text-primary-700'}>{fact.label}</dt>
                  <dd className={isDark ? 'text-neutral-200' : 'text-neutral-800'}>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={t.linkCV} target="_blank" rel="noopener noreferrer" className={button}>
                <Download size={15} /> {f.cv}
              </a>
              <a
                href="https://www.linkedin.com/in/lucas-beronne/"
                target="_blank"
                rel="noopener noreferrer"
                className={button}
              >
                <LinkedInIcon size={15} /> LinkedIn
              </a>
              <a
                href="https://github.com/luckberonne"
                target="_blank"
                rel="noopener noreferrer"
                className={button}
              >
                <GithubIcon size={15} /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
