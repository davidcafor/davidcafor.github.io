// Interface strings for the two site languages. Page content lives in Markdown / data files.
export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];
export const defaultLang: Lang = 'en';

const ui = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    apps: 'Apps',
    blog: 'Blog',
    bio: 'About',
    writing: 'Writing',
    allPosts: 'All posts',
    switchTheme: 'Switch light or dark theme',
    switchLang: 'Cambiar a español',
    langShort: 'EN',
    skip: 'Skip to content',
    privacy: 'Privacy',
    appStore: 'App Store',
    comingSoon: 'Coming soon',
    sample: 'Sample',
    sampleNote: 'This is a sample post, written to preview the blog layout. It is not a real article.',
    updated: 'Updated',
    back: 'All posts',
    blogIntro: 'Notes on building small apps: design, code, shipping and the business around them.',
    blogDesc: 'Notes on building small apps: design, SwiftUI, shipping and the indie business.',
    role: 'Indie developer. I design and build small, careful apps for iOS and Android.',
    intro: 'Quiet puzzles, daily rituals and tools that respect your attention. This is where I show them and write about how they are made.',
    greetings: ['Hello', 'Hola', 'Ola', 'Hallo', 'Bonjour', 'Ciao'],
    clockDay: 'in A Coruña, probably awake',
    clockNight: 'in A Coruña, probably asleep',
    timeline: 'Timeline',
    now: 'now',
    findMe: 'Find me on',
    or: 'or',
    contact: 'Contact support',
    notFoundLang: 'This page is not available in English.',
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    apps: 'Apps',
    blog: 'Blog',
    bio: 'Sobre mí',
    writing: 'Escritos',
    allPosts: 'Todos los artículos',
    switchTheme: 'Cambiar entre tema claro y oscuro',
    switchLang: 'Switch to English',
    langShort: 'ES',
    skip: 'Saltar al contenido',
    privacy: 'Privacidad',
    appStore: 'App Store',
    comingSoon: 'Próximamente',
    sample: 'Ejemplo',
    sampleNote: 'Este es un artículo de ejemplo, escrito para ver el diseño del blog. No es un artículo real.',
    updated: 'Actualizado',
    back: 'Todos los artículos',
    blogIntro: 'Notas sobre cómo hacer apps pequeñas: diseño, código, publicar y el negocio que las rodea.',
    blogDesc: 'Notas sobre cómo hacer apps pequeñas: diseño, SwiftUI, publicar y el negocio indie.',
    role: 'Desarrollador indie. Diseño y construyo apps pequeñas y cuidadas para iOS y Android.',
    intro: 'Puzles tranquilos, rituales diarios y herramientas que respetan tu atención. Aquí las enseño y escribo sobre cómo se hacen.',
    greetings: ['Hola', 'Hello', 'Ola', 'Hallo', 'Bonjour', 'Ciao'],
    clockDay: 'en A Coruña, seguramente despierto',
    clockNight: 'en A Coruña, seguramente dormido',
    timeline: 'Cronología',
    now: 'ahora',
    findMe: 'Encuéntrame en',
    or: 'o en',
    contact: 'Contactar con soporte',
    notFoundLang: 'Esta página no está disponible en español.',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** Root-relative path for a language: English at /, Spanish under /es. */
export const localePath = (lang: Lang, path = '/') => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/es${clean === '/' ? '/' : clean}`;
};

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');
