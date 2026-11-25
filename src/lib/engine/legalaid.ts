/** Premier test de ressources de l'aide juridictionnelle civile, par pays (paramètres : `legalAid`). */
import { P } from './params';

export interface AidInput {
  couple: boolean; children: number; gross: number; tax: number; housing: number; childcare: number;
  capital: number; passported: boolean; employed: boolean;
}
export type AidVerdict = 'free' | 'contribution' | 'no' | 'passported';
export interface AidResult { verdict: AidVerdict; disposable: number; grossLimit: number; disposableLimit: number; capitalLimit: number; contribution: number; reason: string; period: 'month' | 'year'; housingCounted?: number }

const r2 = (x: number) => Math.round(x * 100) / 100;

/** Angleterre et pays de Galles, aide civile « licensed work », montants mensuels (Keycard de la LAA). */
export function aidEW(i: AidInput): AidResult {
  const E = P.legalAid.ew;
  const grossLimit = E.grossMonthly + Math.max(0, i.children - E.childrenIncluded) * E.grossPerExtraChild;
  const base = { grossLimit, disposableLimit: E.disposableMonthly, capitalLimit: E.capital, period: 'month' as const };
  // Logement plafonné seulement pour une personne seule sans personne à charge.
  const housing = !i.couple && i.children === 0 ? Math.min(i.housing, E.housingCapSingle) : i.housing;
  Object.assign(base, { housingCounted: housing });
  const disposable = r2(Math.max(0, i.gross - i.tax - housing - i.childcare - (i.employed ? E.employmentAllowance : 0) - (i.couple ? E.partnerAllowance : 0) - i.children * E.childAllowance));
  if (i.passported) return { ...base, verdict: i.capital > E.capital ? 'no' : 'passported', disposable, contribution: 0, reason: i.capital > E.capital ? 'capital' : 'passported' };
  if (i.gross > grossLimit) return { ...base, verdict: 'no', disposable, contribution: 0, reason: 'gross' };
  if (disposable > E.disposableMonthly) return { ...base, verdict: 'no', disposable, contribution: 0, reason: 'disposable' };
  if (i.capital > E.capital) return { ...base, verdict: 'no', disposable, contribution: 0, reason: 'capital' };
  const contribution = contributionEW(disposable);
  return { ...base, verdict: contribution > 0 ? 'contribution' : 'free', disposable, contribution, reason: contribution > 0 ? 'band' : 'under' };
}
/** Contribution mensuelle sur le revenu disponible (bandes A, B, C de la Keycard). */
export function contributionEW(d: number): number {
  const bands = P.legalAid.ew.bands;
  if (d < bands[0].from) return 0;
  const b = [...bands].reverse().find((x) => d >= x.from)!;
  return r2(b.fixed + b.rate * (d - b.over));
}

/** Irlande, Legal Aid Board : montants annuels ; la contribution au-delà du minimum n'est pas publiée. */
export function aidIE(i: AidInput): AidResult {
  const E = P.legalAid.ie;
  const disposable = r2(Math.max(0, i.gross - i.tax - Math.min(i.housing, E.housingCap) - Math.min(i.childcare, i.children * E.childcarePerChild) - (i.couple ? E.partnerAllowance : 0) - i.children * E.dependantAllowance));
  const base = { grossLimit: 0, disposableLimit: E.disposableLimit, capitalLimit: E.capitalLimit, period: 'year' as const, disposable };
  if (disposable >= E.disposableLimit) return { ...base, verdict: 'no', contribution: 0, reason: 'disposable' };
  if (i.capital >= E.capitalLimit) return { ...base, verdict: 'no', contribution: 0, reason: 'capital' };
  return { ...base, verdict: 'contribution', contribution: E.minAid, reason: 'minimum' };
}

/** Nouvelle-Zélande : revenu brut annuel du ménage comparé au seuil du ministère de la Justice. */
export function nzThreshold(couple: boolean, dependants: number): number {
  const T = P.legalAid.nz;
  const row = couple ? T.partnered : T.single;
  return dependants < row.length ? row[dependants] : row[row.length - 1] + (dependants - row.length + 1) * T.extra;
}
export function aidNZ(i: AidInput): AidResult {
  const limit = nzThreshold(i.couple, i.children);
  const ok = i.gross <= limit;
  return { verdict: ok ? 'free' : 'no', disposable: i.gross, grossLimit: limit, disposableLimit: limit, capitalLimit: 0, contribution: 0, reason: ok ? 'loan' : 'gross', period: 'year' };
}

/** Ontario, certificat famille (Legal Aid Ontario) : revenu brut annuel de la famille selon sa taille. */
export function onLimit(couple: boolean, children: number): number {
  const T = P.legalAid.on.family;
  const size = 1 + (couple ? 1 : 0) + Math.max(0, children);
  return T[Math.min(size, T.length) - 1];
}
export function aidON(i: AidInput): AidResult {
  const limit = onLimit(i.couple, i.children);
  const ok = i.gross < limit;
  return { verdict: ok ? 'free' : 'no', disposable: i.gross, grossLimit: limit, disposableLimit: limit, capitalLimit: 0, contribution: 0, reason: ok ? 'onTable' : 'gross', period: 'year' };
}
/** Nouvelle-Galles du Sud : revenu net hebdomadaire ; le test des actifs (exemptions) n'est pas calculé ici. */
export function aidNSW(i: AidInput): AidResult {
  const limit = P.legalAid.nsw.weeklyIncome;
  const ok = i.gross <= limit;
  return { verdict: ok ? 'free' : 'no', disposable: i.gross, grossLimit: limit, disposableLimit: limit, capitalLimit: 0, contribution: 0, reason: ok ? 'nswTest' : 'gross', period: 'year' };
}
