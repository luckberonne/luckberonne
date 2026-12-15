export type PageLang = 'es' | 'en';

const META: Record<PageLang, { title: string; description: string; ogTitle: string }> = {
  es: {
    title: 'Lucas Beronne · Desarrollador Fullstack Senior · .NET, React y agentes de IA',
    description:
      'Lucas Beronne, Desarrollador Fullstack Senior y Analista en Sistemas (Argentina, remoto). .NET, React, TypeScript y agentes de IA. Experiencia, proyectos y habilidades.',
    ogTitle: 'Lucas Beronne · Desarrollador Fullstack Senior',
  },
  en: {
    title: 'Lucas Beronne · Senior Fullstack Developer · .NET, React and AI agents',
    description:
      'Lucas Beronne, Senior Fullstack Developer and Systems Analyst (Argentina, remote). .NET, React, TypeScript and AI agents. Experience, projects and skills.',
    ogTitle: 'Lucas Beronne · Senior Fullstack Developer',
  },
};

const OG_LOCALE: Record<PageLang, string> = { es: 'es_AR', en: 'en_US' };

const setMeta = (selector: string, value: string) =>
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value);

/** Keeps <title> and the description / social tags in the visitor's language. */
export function applyPageMeta(lang: PageLang) {
  const m = META[lang];
  document.title = m.title;
  setMeta('meta[name="description"]', m.description);
  setMeta('meta[property="og:title"]', m.ogTitle);
  setMeta('meta[property="og:description"]', m.description);
  setMeta('meta[property="og:locale"]', OG_LOCALE[lang]);
  setMeta('meta[name="twitter:title"]', m.ogTitle);
  setMeta('meta[name="twitter:description"]', m.description);
}
