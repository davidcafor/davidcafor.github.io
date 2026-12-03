// About page copy, in both languages. Only things that are already public on this site.
// TODO(david): add the real story (where you are from, studies, jobs, milestones with years).
import type { Lang } from '../i18n/ui';

export type Segment = string | { pill: PillId; label: string };
export type PillId = 'coruna' | 'hue9' | 'oraia' | 'secret' | 'access' | 'blog';

interface Bio {
  title: string;
  description: string;
  paragraphs: Segment[][];
  pills: Record<PillId, { title: string; text: string; href?: string; hrefLabel?: string }>;
  closing: string;
}

const APP_STORE_HUE9 = 'https://apps.apple.com/app/hue9-sudoku-de-colores/id6758043250';
const APP_STORE_ORAIA = 'https://apps.apple.com/app/id6819606251';

export const bio: Record<Lang, Bio> = {
  en: {
    title: 'About',
    description: 'Indie developer making small apps for iOS and Android, with a soft spot for accessibility and calm design.',
    paragraphs: [
      ['Hi! I make apps for a living, for fun, and sometimes at hours I really should not, from ', { pill: 'coruna', label: 'A Coruña' }, ', where it rains just enough to remove any excuse for going out.'],
      ['I like small ideas done properly. ', { pill: 'hue9', label: 'Hue9' }, ' turns Sudoku into a game of colors, ', { pill: 'oraia', label: 'Oraia' }, ' is a quiet corner for daily prayer, and ', { pill: 'secret', label: 'a couple more' }, ' are cooking behind the fog.'],
      ["I'm a bit obsessive about ", { pill: 'access', label: 'accessibility' }, ' and about apps that do not shout for your attention. When I figure something out the hard way, I write it down on ', { pill: 'blog', label: 'the blog' }, ' so you do not have to.'],
    ],
    pills: {
      coruna: { title: 'A Coruña', text: 'A port city in Galicia, north-west Spain. Home to the Tower of Hercules, the oldest Roman lighthouse still in use.' },
      hue9: { title: 'Hue9', text: 'Sudoku with nine colors instead of digits. Symbol Mode, VoiceOver and calmer motion make sure color is never the only way to play.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      oraia: { title: 'Oraia', text: 'A prayer ready for you every day, the Rosary and the Stations of the Cross step by step, guided paths and a private prayer diary.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      secret: { title: 'Secret apps', text: 'Two more apps, still behind the mist. Their names get shuffled on the apps page. Try clicking one.', href: '/apps/', hrefLabel: 'See them' },
      access: { title: 'Accessibility', text: 'A second channel for anything that carries meaning: symbols next to colors, real VoiceOver labels, motion that respects your settings.' },
      blog: { title: 'Blog', text: 'Short notes on design, SwiftUI, shipping and the indie business, in English and Spanish.', href: '/blog/', hrefLabel: 'Read it' },
    },
    closing: 'If you got this far, say hi through the support button on any app. I will be glad to hear from you.',
  },
  es: {
    title: 'Sobre mí',
    description: 'Desarrollador indie que hace apps pequeñas para iOS y Android, con debilidad por la accesibilidad y el diseño tranquilo.',
    paragraphs: [
      ['¡Hola! Hago apps para ganarme la vida, por gusto y, a veces, a horas a las que no debería, desde ', { pill: 'coruna', label: 'A Coruña' }, ', donde llueve lo justo para quitarte cualquier excusa para salir.'],
      ['Me gustan las ideas pequeñas bien hechas. ', { pill: 'hue9', label: 'Hue9' }, ' convierte el Sudoku en un juego de colores, ', { pill: 'oraia', label: 'Oraia' }, ' es un rincón tranquilo para la oración diaria, y ', { pill: 'secret', label: 'un par más' }, ' se están cocinando detrás de la niebla.'],
      ['Soy un poco maniático con la ', { pill: 'access', label: 'accesibilidad' }, ' y con las apps que no te gritan para llamar tu atención. Cuando averiguo algo por las malas, lo apunto en ', { pill: 'blog', label: 'el blog' }, ' para que tú no tengas que hacerlo.'],
    ],
    pills: {
      coruna: { title: 'A Coruña', text: 'Ciudad portuaria de Galicia, en el noroeste de España. Allí está la Torre de Hércules, el faro romano más antiguo que sigue en uso.' },
      hue9: { title: 'Hue9', text: 'Sudoku con nueve colores en lugar de números. El modo símbolos, VoiceOver y un movimiento más tranquilo hacen que el color nunca sea la única forma de jugar.', href: APP_STORE_HUE9, hrefLabel: 'App Store ↗' },
      oraia: { title: 'Oraia', text: 'Una oración lista cada día, el Rosario y el Via Crucis paso a paso, caminos guiados y un diario de oración privado.', href: APP_STORE_ORAIA, hrefLabel: 'App Store ↗' },
      secret: { title: 'Apps secretas', text: 'Dos apps más, todavía tras la niebla. Sus nombres aparecen desordenados en la página de apps. Prueba a pulsar uno.', href: '/es/apps/', hrefLabel: 'Verlas' },
      access: { title: 'Accesibilidad', text: 'Un segundo canal para todo lo que transmite significado: símbolos junto a los colores, etiquetas reales de VoiceOver, movimiento que respeta tus ajustes.' },
      blog: { title: 'Blog', text: 'Notas breves sobre diseño, SwiftUI, publicar y el negocio indie, en español e inglés.', href: '/es/blog/', hrefLabel: 'Leerlo' },
    },
    closing: 'Si has llegado hasta aquí, saluda con el botón de soporte de cualquier app. Me hará ilusión.',
  },
};
