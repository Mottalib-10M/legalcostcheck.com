/** Tribunal du travail (Grande-Bretagne) : délai avec la conciliation Acas, indemnité de licenciement abusif. */
import { P } from './params';

const D = (iso: string) => new Date(`${iso}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
/** Ajoute des mois civils ; un jour qui n'existe pas (31 avril) tombe au dernier jour du mois. */
export function addMonths(isoDate: string, m: number): string {
  const d = D(isoDate); const day = d.getUTCDate();
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last)); return iso(t);
}
export const addDays = (isoDate: string, n: number) => { const d = D(isoDate); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const daysBetween = (a: string, b: string) => Math.round((D(b).getTime() - D(a).getTime()) / 86400000);

/** Mois du délai selon la date de l'acte : 6 mois si le délai court depuis le 1er octobre 2026 ou après (ERA 2025), sinon 3. */
export function limitMonths(eventDate: string): number {
  const E = P.work.timeLimit;
  return eventDate >= E.sixMonthsFrom ? E.monthsNew : E.monthsOld;
}

export interface Deadline { months: number; primary: string; final: string; ecValid: boolean; paused: number; oneMonthRule: boolean }
/**
 * Délai « 6 (ou 3) mois moins un jour », puis prolongation par la conciliation (ERA 1996 s.207B) :
 * les jours du lendemain du jour A au jour B ne comptent pas ; si le délai tombe avant un mois après le jour B,
 * il expire un mois après le jour B. La conciliation ne compte que si elle commence dans le délai.
 */
export function etDeadline(eventDate: string, dayA?: string, dayB?: string): Deadline {
  const months = limitMonths(eventDate);
  const primary = addDays(addMonths(eventDate, months), -1);
  if (!dayA || !dayB || dayB < dayA) return { months, primary, final: primary, ecValid: false, paused: 0, oneMonthRule: false };
  const ecValid = dayA <= primary;
  if (!ecValid) return { months, primary, final: primary, ecValid, paused: 0, oneMonthRule: false };
  const paused = daysBetween(dayA, dayB);
  const extended = addDays(primary, paused);
  const floor = addMonths(dayB, 1);
  const oneMonthRule = extended < floor;
  return { months, primary, final: oneMonthRule ? floor : extended, ecValid, paused, oneMonthRule };
}

export interface Award { basic: number; weeksBasic: number; weekUsed: number; compensatory: number; capApplied: 'statutory' | 'pay52' | 'none' | 'uncapped'; total: number; qualifies: boolean }
/** Indemnité de base (âge, années complètes, semaine plafonnée) + compensatoire plafonnée (le plus bas des deux plafonds). */
export function unfairAward(age: number, years: number, weeklyGross: number, losses: number, dismissalDate: string): Award {
  const W = P.work.awards;
  const qualifies = years >= (dismissalDate >= W.qualifyingNewFrom ? W.qualifyingYearsNew : W.qualifyingYears);
  const yrs = Math.min(Math.floor(Math.max(0, years)), W.maxYears);
  let weeksBasic = 0;
  for (let k = 0; k < yrs; k++) { const a = Math.floor(age) - 1 - k; weeksBasic += a >= 41 ? 1.5 : a >= 22 ? 1 : 0.5; }
  const weekUsed = Math.min(weeklyGross, W.weekCap);
  const basic = Math.round(weeksBasic * weekUsed * 100) / 100;
  const uncapped = dismissalDate >= W.uncappedFrom;
  const capStat = W.compCap, cap52 = 52 * weeklyGross;
  let compensatory = Math.max(0, losses), capApplied: Award['capApplied'] = uncapped ? 'uncapped' : 'none';
  if (!uncapped) { const cap = Math.min(capStat, cap52); if (compensatory > cap) { compensatory = cap; capApplied = cap52 < capStat ? 'pay52' : 'statutory'; } }
  return { basic, weeksBasic, weekUsed, compensatory, capApplied, total: basic + compensatory, qualifies };
}

/** Ancienneté chez l'employeur, en trois tranches lisibles (testeurs naïfs : « puis-je agir ? »). */
export type Service = 'short' | 'mid' | 'long';
/** Années minimales selon la date du licenciement (2 ans, puis 6 mois pour un licenciement à partir du 1er janvier 2027, annoncé). */
export const qualifyingYears = (dismissal: string) => { const W = P.work.awards; return dismissal >= W.qualifyingNewFrom ? W.qualifyingYearsNew : W.qualifyingYears; };
/** Licenciement abusif ordinaire : l'ancienneté suffit-elle ? short < 6 mois ≤ mid < 2 ans ≤ long. */
export function canClaimUnfair(service: Service, dismissal: string): boolean {
  const W = P.work.awards;
  const years = { short: 0, mid: W.qualifyingYearsNew, long: W.qualifyingYears }[service];
  return years >= qualifyingYears(dismissal);
}
