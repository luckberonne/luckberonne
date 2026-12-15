import { useEffect, useState } from 'react';

const STATUS: Record<'es' | 'en', string[]> = {
  es: [
    'compilando café',
    'revisando PRs',
    'peleando con un merge',
    'esperando que termine el deploy',
    'leyendo logs ajenos',
    'refactorizando lo de ayer',
  ],
  en: [
    'compiling coffee',
    'reviewing PRs',
    'fighting a merge',
    'waiting for the deploy',
    'reading other people’s logs',
    'refactoring yesterday’s code',
  ],
};

/** Hero badge with a rotating, tongue-in-cheek status line. */
export function StatusBadge({ isDark, lang }: { isDark: boolean; lang: 'es' | 'en' }) {
  const list = STATUS[lang];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((v) => v + 1), 7000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`mt-8 inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm px-3 py-1.5 rounded border ${
        isDark ? 'border-white/15 text-neutral-300' : 'border-neutral-300 text-neutral-700'
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400" />
      status: {list[index % list.length]}
    </div>
  );
}
