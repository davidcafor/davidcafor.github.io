// Interface strings for the two site languages. Page content lives in Markdown / data files.
export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];
export const defaultLang: Lang = 'en';

const ui = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    home: 'Home',
    apps: 'Apps',
    appsIntro: 'Small apps, made with care.',
    appsDesc: 'The apps I make for iOS and Android.',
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
    headline: 'Small apps, made with care.',
    role: 'Indie developer. I design and build apps for iOS and Android.',
    intro: 'This is where I show what I make and write about how it gets made.',
    greetings: ['Hello', 'Hola', 'Ola', 'Hallo', 'Bonjour', 'Ciao'],
    findMe: 'Find me on',
    or: 'or',
    contact: 'Contact support',
    notFoundLang: 'This page is not available in English.',
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    home: 'Inicio',
    apps: 'Apps',
    appsIntro: 'Apps pequeñas, hechas con cariño.',
    appsDesc: 'Las apps que hago para iOS y Android.',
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
    headline: 'Apps pequeñas, hechas con cariño.',
    role: 'Desarrollador indie. Diseño y construyo apps para iOS y Android.',
    intro: 'Aquí enseño lo que hago y escribo sobre cómo se hace.',
    greetings: ['Hola', 'Hello', 'Ola', 'Hallo', 'Bonjour', 'Ciao'],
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
