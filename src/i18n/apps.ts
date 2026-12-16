// Short labels of the app pages (/apps/<app>/…), in the two languages of the site.
export const APP_LANGS: Record<string, { name: string; html: string }> = {
  en: { name: 'English', html: 'en' },
  es: { name: 'Español', html: 'es' },
};

const labels = {
  en: { privacy: 'Privacy', terms: 'Terms', contact: 'Contact support', appStore: 'App Store', download: 'Download on the App Store', soon: 'Coming soon', facts: 'At a glance' },
  es: { privacy: 'Privacidad', terms: 'Condiciones', contact: 'Contactar con soporte', appStore: 'App Store', download: 'Descargar en App Store', soon: 'Próximamente', facts: 'De un vistazo' },
};

export const appLabels = (lang: string) => labels[lang as keyof typeof labels] ?? labels.en;
