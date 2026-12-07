// Short labels of the app pages (/apps/<app>/…). The overviews are in English and Spanish; Hue9's
// privacy policy and terms also exist in German, French, Japanese and Chinese.
export const APP_LANGS: Record<string, { name: string; html: string }> = {
  en: { name: 'English', html: 'en' },
  es: { name: 'Español', html: 'es' },
  de: { name: 'Deutsch', html: 'de' },
  fr: { name: 'Français', html: 'fr' },
  ja: { name: '日本語', html: 'ja' },
  'zh-hans': { name: '简体中文', html: 'zh-Hans' },
};

const labels = {
  en: { privacy: 'Privacy', terms: 'Terms', contact: 'Contact support', appStore: 'App Store', soon: 'Coming soon', facts: 'At a glance' },
  es: { privacy: 'Privacidad', terms: 'Condiciones', contact: 'Contactar con soporte', appStore: 'App Store', soon: 'Próximamente', facts: 'De un vistazo' },
  de: { privacy: 'Datenschutz', terms: 'Bedingungen', contact: 'Support kontaktieren', appStore: 'App Store', soon: 'Demnächst', facts: 'Auf einen Blick' },
  fr: { privacy: 'Confidentialité', terms: 'Conditions', contact: 'Contacter l’assistance', appStore: 'App Store', soon: 'Bientôt', facts: 'En bref' },
  ja: { privacy: 'プライバシー', terms: '利用規約', contact: 'サポートに連絡', appStore: 'App Store', soon: '近日公開', facts: '概要' },
  'zh-hans': { privacy: '隐私', terms: '条款', contact: '联系支持', appStore: 'App Store', soon: '即将推出', facts: '概览' },
};

export const appLabels = (lang: string) => labels[lang as keyof typeof labels] ?? labels.en;
