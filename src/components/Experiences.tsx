import React, { useState } from 'react';
import { Briefcase, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Section } from './Section';

type Experience = {
  title: string;
  company: string;
  companyUrl: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
};

type TranslationExperienceData = {
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
};

type ExperiencesProps = {
  isDark: boolean;
  t: {
    experience: string;
    experienceDetails: {
      company: string;
      period: string;
    };
    experiencesData?: TranslationExperienceData[];
    showMore?: string;
    showLess?: string;
    sectionsUi?: { experience: string };
  };
  setSelectedExperience: (experience: Experience) => void;
};

export const Experiences: React.FC<ExperiencesProps> = ({
  isDark,
  t,
  setSelectedExperience,
}) => {
  const [showAll, setShowAll] = useState(false);
  
  const experiences: Experience[] = [
    {
      title: 'SR Developer',
      company: 'Banco Galicia',
      companyUrl: 'https://www.galicia.ar/personas/',
      period: t.experiencesData?.[0]?.period!,
      description: t.experiencesData?.[0]?.description!,
      responsibilities: t.experiencesData?.[0]?.responsibilities!,
      technologies: ['.NET', 'SQL Server', 'REST APIs', 'React', 'Jenkins', 'NestJS'],
    },
    {
      title: 'SSr Fullstack Developer',
      company: 'PlanexWare S.A.',
      companyUrl: 'https://www.planexware.com/',
      period: t.experiencesData?.[1]?.period!,
      description: t.experiencesData?.[1]?.description!,
      responsibilities: t.experiencesData?.[1]?.responsibilities!,
      technologies: ['.NET', 'REST APIs', 'SQL Server', 'Angular'],
    },
    {
      title: 'Jr Fullstack Developer',
      company: 'PlanexWare S.A.',
      companyUrl: 'https://www.planexware.com/',
      period: t.experiencesData?.[2]?.period!,
      description: t.experiencesData?.[2]?.description!,
      responsibilities: t.experiencesData?.[2]?.responsibilities!,
      technologies: ['.NET', 'Angular', 'SQL Server', 'APIs REST'],
    },
    {
      title: 'QA Tester',
      company: 'PlanexWare S.A.',
      companyUrl: 'https://www.planexware.com/',
      period: t.experiencesData?.[3]?.period!,
      description: t.experiencesData?.[3]?.description!,
      responsibilities: t.experiencesData?.[3]?.responsibilities!,
      technologies: ['Azure DevOps', 'Testing', 'Planificación de pruebas'],
    },
  ];

  const displayedExperiences = showAll ? experiences : experiences.slice(0, 4);

  return (
    <Section
      id="experience"
      icon={Briefcase}
      title={t.experience}
      subtitle={t.sectionsUi?.experience}
      isDark={isDark}
    >
      <ol className={`relative border-l-2 ml-3 space-y-6 ${isDark ? 'border-white/10' : 'border-neutral-200'}`}>
        {displayedExperiences.map((exp, index) => (
          <li key={index} className="relative pl-8">
            <span
              className={`absolute -left-[9px] top-7 w-4 h-4 rounded-full ring-4 ${
                index === 0
                  ? 'bg-primary-400 ring-primary-400/20'
                  : isDark
                  ? 'bg-neutral-600 ring-neutral-900'
                  : 'bg-neutral-400 ring-white'
              }`}
            />
            <div
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              className={`${
                isDark
                  ? 'bg-surface-dark border border-white/10'
                  : 'bg-surface-light border border-neutral-200 shadow-lg'
              } p-6 rounded-2xl transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400`}
              onClick={() => setSelectedExperience(exp)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedExperience(exp);
                }
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-display font-semibold text-primary-300">{exp.title}</h3>
                <span className={`text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                  {exp.period}
                </span>
              </div>
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${
                  isDark ? 'text-neutral-200' : 'text-neutral-700'
                } hover:text-primary-300 transition-colors inline-flex items-center gap-1 animated-underline mb-3`}
                onClick={(e) => e.stopPropagation()}
              >
                {exp.company}
                <ExternalLink size={14} />
              </a>
              <p className={`${isDark ? 'text-neutral-300' : 'text-neutral-600'} mb-4`}>
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.slice(0, 4).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className={`px-2.5 py-0.5 text-xs rounded-full ${
                      isDark ? 'bg-neutral-800 text-neutral-200' : 'bg-neutral-100 text-neutral-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
                {exp.technologies.length > 4 && (
                  <span
                    className={`px-2.5 py-0.5 text-xs rounded-full ${
                      isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    +{exp.technologies.length - 4}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
      {experiences.length > 4 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg ${
              isDark ? 'bg-primary-500 hover:bg-primary-600' : 'bg-primary-600 hover:bg-primary-700'
            } text-white font-semibold transition-colors`}
          >
            {showAll ? (
              <>
                {t.showLess || 'Show Less'} <ChevronUp size={20} />
              </>
            ) : (
              <>
                {t.showMore || 'Show More'} <ChevronDown size={20} />
              </>
            )}
          </button>
        </div>
      )}
    </Section>
  );
};

export default Experiences;
