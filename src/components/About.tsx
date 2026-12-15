import { User } from 'lucide-react';
// Rendered at 192px (perfil) and 24px (logo) — sized for 2x/4x displays, not full res.
import perfil from '../assets/images/perfil.jpeg?w=400&quality=75&format=jpeg';
import perfilWebp from '../assets/images/perfil.jpeg?w=400&quality=75&format=webp';
import githubLogo from '../assets/images/GithubLogo.jpeg?w=96&quality=75&format=jpeg';
import githubLogoWebp from '../assets/images/GithubLogo.jpeg?w=96&quality=75&format=webp';
import { GithubIcon } from './GithubIcon';
import { LazyImage } from './LazyImage';
import { Section } from './Section';

interface AboutProps {
  t: any;
  isDark: boolean;
}

export function About({ t, isDark }: AboutProps) {
  return (
    <Section id="about" icon={User} title={t.about} subtitle={t.sectionsUi.about} isDark={isDark}>
      <div
        className={`${
          isDark
            ? 'bg-surface-dark border border-white/10'
            : 'bg-surface-light border border-neutral-200 shadow-lg'
        } p-6 sm:p-8 rounded-2xl`}
      >
        <div className="flex flex-col sm:flex-row gap-8 items-start">
          <div className="relative group shrink-0">
            <LazyImage
              src={perfil}
              webpSrc={perfilWebp}
              alt="Profile"
              className="block"
              imgClassName="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl object-cover shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <a
              href="https://github.com/luckberonne"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`absolute bottom-3 right-3 p-1 rounded-full ${
                isDark ? 'bg-neutral-900/90' : 'bg-white/90'
              } shadow-lg backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] overflow-hidden`}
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
          <div className="flex-1">
            <p
              className={`${
                isDark ? 'text-neutral-300' : 'text-neutral-600'
              } text-lg leading-relaxed mb-5`}
            >
              {t.aboutText}
            </p>
            <a
              href="https://github.com/luckberonne"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center px-4 py-2 rounded-lg ${
                isDark
                  ? 'bg-neutral-800/70 hover:bg-neutral-700/80'
                  : 'bg-neutral-200 hover:bg-neutral-300'
              } transition-colors`}
            >
              GitHub <GithubIcon size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
