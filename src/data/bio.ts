// About page copy, in both languages. Only things that are already public on this site.
// TODO(david): add the real story (where you are from, studies, jobs, milestones with years).
import type { Lang } from '../i18n/ui';

export type Segment = string | { pill: PillId; label: string };
export type PillId = 'coruna' | 'hue9' | 'oraia' | 'secret' | 'access' | 'blog';

export interface TimelineItem {
  id: string;
  /** Short label on the timeline button. */
  label: string;
  year?: string;
  title: string;
  text: string;
  href?: string;
  hrefLabel?: string;
}

interface Bio {
  title: string;
  description: string;
  paragraphs: Segment[][];
  pills: Record<PillId, { title: string; text: string; href?: string; hrefLabel?: string }>;
  timeline: TimelineItem[];
  closing: string;
}

const APP_STORE_HUE9 = 'https://apps.apple.com/app/hue9-sudoku-de-colores/id6758043250';
const APP_STORE_ORAIA = 'https://apps.apple.com/app/id6819606251';

export const bio: Record<Lang, Bio> = {
  en: {
    title: 'About',
    description: 'Indie developer in A Coruña, Spain. Small, careful apps for iOS and Android.',
    paragraphs: [
      ["I'm davidcafor. I design and build small, careful apps for iOS and Android from ", { pill: 'coruna', label: 'A Coruña' }, ', Spain.'],
      ['Out now: ', { pill: 'hue9', label: 'Hue9' }, ', a Sudoku played with nine colors instead of digits, and ', { pill: 'oraia', label: 'Oraia' }, ', a few quiet minutes of prayer each day. ', { pill: 'secret', label: 'Two more' }, " are already out too, just not announced yet."],
      ['I care about ', { pill: 'access', label: 'accessibility' }, ': color should never be the only way to play, and an app should be calm enough to open every day. I write about how it all gets made on ', { pill: 'blog', label: 'the blog' }, '.'],
    ],
    pills: {
      coruna: { title: 'A Coruña', text: 'A port city in Galicia, north-west Spain. Home to the Tower of Hercules, the oldest Roman lighthouse still in use.' },
      hue9: { title: 'Hue9', text: 'Sudoku with nine colors instead of digits. Symbol Mode, VoiceOver and calmer motion make sure color is never the only way to play.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      oraia: { title: 'Oraia', text: 'A prayer ready for you every day, the Rosary and the Stations of the Cross step by step, guided paths and a private prayer diary.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      secret: { title: 'Secret apps', text: 'Two more apps, still behind the mist. Their names are shuffled on the home page. Try clicking one.', href: '/#apps', hrefLabel: 'See them' },
      access: { title: 'Accessibility', text: 'A second channel for anything that carries meaning: symbols next to colors, real VoiceOver labels, motion that respects your settings.' },
      blog: { title: 'Blog', text: 'Short notes on design, SwiftUI, shipping and the indie business, in English and Spanish.', href: '/blog/', hrefLabel: 'Read it' },
    },
    timeline: [
      { id: 'hue9', label: 'Hue9', title: 'Hue9', text: 'A Sudoku with nine colors instead of digits, built so color is never the only way to play.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      { id: 'oraia', label: 'Oraia', title: 'Oraia', text: 'A calm daily prayer app: a prayer ready every day, the Rosary and the Stations of the Cross, and a private diary.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      { id: 'secret', label: 'Secret apps', title: 'Two secret apps', text: "Already out, not announced here yet. Their names are in the mist for now." },
      { id: 'site', label: 'This site', year: '2026', title: 'This site', text: 'Rebuilt from scratch in Astro: Markdown, no trackers, English and Spanish, a light and a dark theme.' },
    ],
    closing: 'More coming. Say hello through the support button on any app.',
  },
  es: {
    title: 'Sobre mí',
    description: 'Desarrollador indie en A Coruña, España. Apps pequeñas y cuidadas para iOS y Android.',
    paragraphs: [
      ['Soy davidcafor. Diseño y construyo apps pequeñas y cuidadas para iOS y Android desde ', { pill: 'coruna', label: 'A Coruña' }, ', España.'],
      ['Ya publicadas: ', { pill: 'hue9', label: 'Hue9' }, ', un Sudoku que se juega con nueve colores en lugar de números, y ', { pill: 'oraia', label: 'Oraia' }, ', unos minutos de oración tranquila cada día. ', { pill: 'secret', label: 'Otras dos' }, ' también están ya publicadas, solo que aún no las anuncio.'],
      ['Me importa la ', { pill: 'access', label: 'accesibilidad' }, ': el color nunca debería ser la única forma de jugar, y una app debería ser lo bastante tranquila como para abrirla cada día. Escribo sobre cómo se hace todo esto en ', { pill: 'blog', label: 'el blog' }, '.'],
    ],
    pills: {
      coruna: { title: 'A Coruña', text: 'Ciudad portuaria de Galicia, en el noroeste de España. Allí está la Torre de Hércules, el faro romano más antiguo que sigue en uso.' },
      hue9: { title: 'Hue9', text: 'Sudoku con nueve colores en lugar de números. El modo símbolos, VoiceOver y un movimiento más tranquilo hacen que el color nunca sea la única forma de jugar.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      oraia: { title: 'Oraia', text: 'Una oración lista cada día, el Rosario y el Via Crucis paso a paso, caminos guiados y un diario de oración privado.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      secret: { title: 'Apps secretas', text: 'Dos apps más, todavía tras la niebla. Sus nombres aparecen desordenados en la portada. Prueba a pulsar uno.', href: '/es/#apps', hrefLabel: 'Verlas' },
      access: { title: 'Accesibilidad', text: 'Un segundo canal para todo lo que transmite significado: símbolos junto a los colores, etiquetas reales de VoiceOver, movimiento que respeta tus ajustes.' },
      blog: { title: 'Blog', text: 'Notas breves sobre diseño, SwiftUI, publicar y el negocio indie, en español e inglés.', href: '/es/blog/', hrefLabel: 'Leerlo' },
    },
    timeline: [
      { id: 'hue9', label: 'Hue9', title: 'Hue9', text: 'Un Sudoku con nueve colores en lugar de números, pensado para que el color nunca sea la única forma de jugar.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      { id: 'oraia', label: 'Oraia', title: 'Oraia', text: 'Una app de oración diaria y tranquila: una oración lista cada día, el Rosario, el Via Crucis y un diario privado.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      { id: 'secret', label: 'Apps secretas', title: 'Dos apps secretas', text: 'Ya publicadas, aún sin anunciar aquí. Por ahora sus nombres están entre la niebla.' },
      { id: 'site', label: 'Esta web', year: '2026', title: 'Esta web', text: 'Reconstruida desde cero con Astro: Markdown, sin rastreadores, en español e inglés, con tema claro y oscuro.' },
    ],
    closing: 'Habrá más. Saluda con el botón de soporte de cualquier app.',
  },
};
