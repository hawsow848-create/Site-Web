import type { TranslationDictionary } from '../i18n/types';

export type AppRoutePath =
  | '/'
  | '/a-propos'
  | '/expertises'
  | '/solutions'
  | '/realisations'
  | '/actualites'
  | '/carrieres'
  | '/contact'
  | '/politique-confidentialite'
  | '/mentions-legales'
  | '/admin';

export type RouteMetaKey = keyof TranslationDictionary['routes'];

export const ROUTE_TO_META_KEY: Record<AppRoutePath, RouteMetaKey> = {
  '/': 'home',
  '/a-propos': 'about',
  '/expertises': 'expertises',
  '/solutions': 'solutions',
  '/realisations': 'realisations',
  '/actualites': 'actualites',
  '/carrieres': 'carrieres',
  '/contact': 'contact',
  '/politique-confidentialite': 'privacy',
  '/mentions-legales': 'legal',
  '/admin': 'admin',
};

export interface NavItem {
  readonly labelKey: keyof TranslationDictionary['nav'];
  readonly to: AppRoutePath;
}

/**
 * Barre de navigation demandée :
 * Accueil · À propos · Expertises · Solutions · Réalisations · Actualités · Contact
 * (+ sélecteur FR / EN et bouton "Demander un devis")
 */
export const HEADER_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: 'home', to: '/' },
  { labelKey: 'about', to: '/a-propos' },
  { labelKey: 'expertises', to: '/expertises' },
  { labelKey: 'solutions', to: '/solutions' },
  { labelKey: 'realisations', to: '/realisations' },
  { labelKey: 'actualites', to: '/actualites' },
  { labelKey: 'contact', to: '/contact' },
];

export const FOOTER_PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: 'home', to: '/' },
  { labelKey: 'about', to: '/a-propos' },
  { labelKey: 'expertises', to: '/expertises' },
  { labelKey: 'solutions', to: '/solutions' },
  { labelKey: 'realisations', to: '/realisations' },
  { labelKey: 'actualites', to: '/actualites' },
  { labelKey: 'careers', to: '/carrieres' },
  { labelKey: 'contact', to: '/contact' },
];
