/**
 * Une page = UN fichier de `src/content/pages/`. Il porte le texte, la FAQ, les sources, l'outil et
 * les liens ; le cœur du site (routes, menus, pied de page, sitemap, schémas, maillage) le lit seul.
 */
import type { SourceKey, Params } from './engine/params';
import type { Cur } from './money';

export type Lang = 'en';
export type Group = 'court' | 'aid' | 'nwnf' | 'work' | 'lawyers';
/** Outil principal de la page (composants de `components/lc/`). */
export type Tool = 'claim' | 'compare' | 'aid' | 'nwnf' | 'award' | 'deadline' | 'rates' | 'quote' | 'divorce';
export interface FAQ { q: string; a: string; open?: boolean }

/** Outils d'écriture passés au texte : liens internes, montants dans la devise du pays, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  m: (n: number, cur: Cur, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  /** Bloc replié (testeurs naïfs : les autres pays noyaient le lecteur britannique). */
  repli: (summary: string, html: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  tool: Tool;
  /** Réglages de l'outil propres à la page (pays verrouillé, matière, valeur par défaut). */
  outil?: Record<string, string | number | boolean>;
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
