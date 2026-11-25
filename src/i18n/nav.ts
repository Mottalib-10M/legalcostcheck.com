import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Court fee calculator', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Intitulés courts du menu du haut (une ligne, RECETTE §10.3) ; l'intitulé complet est en pied de page. */
const GROUP_LABEL: Record<Group, string> = { court: 'Courts', aid: 'Legal aid & family', nwnf: 'No win no fee', work: 'Lost your job', lawyers: 'Lawyers' };
const GROUP_FULL: Record<Group, string> = { court: 'Court and small claims fees', aid: 'Legal aid, divorce and family', nwnf: 'No win no fee', work: 'Lost your job: employment tribunal', lawyers: 'Lawyer and solicitor fees' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, short = true): NavCategory[] => GROUPS.map((g) => ({ label: (short ? GROUP_LABEL : GROUP_FULL)[g], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
