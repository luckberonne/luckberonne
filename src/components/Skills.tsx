import { SKILL_CATEGORIES } from '../data/skills';
import { Section } from './Section';
import { slugify } from '../lib/sections';

interface SkillsProps {
  t: any;
  isDark: boolean;
}

export function Skills({ t, isDark }: SkillsProps) {
  return (
    <Section
      id="skills"
      slug={slugify(t.nav.skills)}
      title={t.skills.title}
      subtitle={t.sectionsUi.skills}
      isDark={isDark}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {Object.entries(SKILL_CATEGORIES).map(([category, skills]) => (
          <div
            key={category}
            className={`skill-card ${category === 'ai' ? 'sm:col-span-2' : ''} ${
              isDark
                ? 'bg-surface-dark border border-white/10'
                : 'bg-surface-light border border-neutral-200 '
            } p-5 rounded-lg  transition-all`}
          >
            <h3 className="text-lg font-display font-semibold text-primary-300 mb-4">
              {t.skills[category]}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <a
                  key={skill.name}
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    isDark
                      ? 'bg-neutral-800/70 hover:bg-primary-500/15 text-neutral-100'
                      : 'bg-neutral-100 hover:bg-primary-50 text-neutral-800'
                  } px-3 py-1.5 rounded-lg text-sm font-medium transition-colors`}
                >
                  {skill.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
