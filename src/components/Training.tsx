import { useState } from 'react';
import { GraduationCap, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { getEducations, type EducationSource } from '../data/education';
import { COURSES as courses } from '../data/courses';
import { Section } from './Section';

interface TrainingProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any;
  isDark: boolean;
}

export function Training({ t, isDark }: TrainingProps) {
  const [showAll, setShowAll] = useState(false);
  const educations = getEducations(t as EducationSource);
  const shown = showAll ? courses : courses.slice(0, 4);

  const card = isDark
    ? 'bg-surface-dark border border-white/10'
    : 'bg-surface-light border border-neutral-200 shadow-lg';
  const muted = isDark ? 'text-neutral-300' : 'text-neutral-600';
  const link = `${muted} hover:text-primary-300 transition-colors inline-flex items-center gap-1 animated-underline`;

  return (
    <Section
      id="education"
      icon={GraduationCap}
      title={t.sectionsUi.trainingTitle}
      subtitle={t.sectionsUi.trainingSubtitle}
      isDark={isDark}
      alt
    >
      <div className="grid xl:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            {t.education}
          </h3>
          {educations.map((edu, index) => (
            <div key={index} className={`${card} p-5 rounded-2xl`}>
              <h4 className="text-lg font-display font-semibold text-primary-300">{edu.title}</h4>
              <div className="flex flex-wrap items-center gap-x-2 mb-2">
                <a
                  href={edu.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  {edu.institution}
                  <ExternalLink size={14} />
                </a>
                <span className={muted}>| {edu.period}</span>
              </div>
              <p className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>{edu.description}</p>
            </div>
          ))}
        </div>

        <div id="courses" className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            {t.sectionsUi.coursesTitle}
          </h3>
          {shown.map((course, index) => (
            <div key={index} className={`${card} p-5 rounded-2xl`}>
              <h4 className="text-lg font-display font-semibold text-primary-300">{course.name}</h4>
              <div className="flex flex-wrap items-center gap-x-2 mb-2">
                {course.platformUrl ? (
                  <a
                    href={course.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    {course.platform}
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className={muted}>{course.platform}</span>
                )}
                <span className={muted}>| {course.date}</span>
              </div>
              {course.description && (
                <p className={`${isDark ? 'text-neutral-400' : 'text-neutral-500'} mb-3`}>
                  {course.description}
                </p>
              )}
              {course.certificateUrl && (
                <a
                  href={course.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-primary-300 hover:text-primary-200"
                >
                  {t.courseDetails.certificate} <ExternalLink size={14} className="ml-1.5" />
                </a>
              )}
            </div>
          ))}
          {courses.length > 4 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isDark ? 'bg-neutral-800/70 hover:bg-neutral-700/80' : 'bg-neutral-200 hover:bg-neutral-300'
              }`}
            >
              {showAll ? (
                <>
                  {t.showLess} <ChevronUp size={18} />
                </>
              ) : (
                <>
                  {t.showMore} <ChevronDown size={18} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}
