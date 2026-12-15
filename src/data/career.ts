/** First job in IT (QA Tester at PlanexWare). Every "years of experience" figure derives from it. */
export const CAREER_START_YEAR = 2019;

export const careerYears = (): number => new Date().getFullYear() - CAREER_START_YEAR;

/** Replaces the {years} placeholder in translated copy with the current years of experience. */
export const withYears = (text: string): string => text.replace('{years}', String(careerYears()));
