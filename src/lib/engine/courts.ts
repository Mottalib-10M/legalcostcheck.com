/** Frais de justice et petite créance, par juridiction (paramètres : `params-2026.json` → `juris`). */
import { P } from './params';
import type { Cur } from '../money';

/** Tranche de barème : jusqu'à `upTo` inclus (null = sans plafond), frais fixe ou pourcentage plafonné. */
export interface Band { upTo: number | null; fee?: number; pct?: number; min?: number; cap?: number }
export interface Juris {
  name: string; short: string; country: 'UK' | 'IE' | 'CA' | 'AU' | 'NZ'; cur: Cur; forum: string;
  limit: number | null; issue: Band[]; issueOnline?: Band[]; hearing?: Band[]; hearingLabel?: string;
  lawyers: string; costsRule: string; sources: string[]; note?: string; overOk?: boolean;
  /** Page officielle pour déposer la demande (étape suivante) ; sinon la première source. */ start?: string; startLabel?: string;
}
export type JurisId = keyof typeof P.juris;
export const JURIS = P.juris as unknown as Record<JurisId, Juris>;
export const JURIS_IDS = Object.keys(P.juris) as JurisId[];

/** Frais d'une tranche pour un montant (arrondi au centime, puis plancher et plafond de la tranche). */
export function bandFee(bands: Band[], amount: number): number {
  const a = Math.max(0, amount);
  const b = bands.find((x) => x.upTo === null || a <= x.upTo) ?? bands[bands.length - 1];
  if (b.fee !== undefined) return b.fee;
  let f = Math.round(a * (b.pct ?? 0) * 100) / 100;
  if (b.min !== undefined) f = Math.max(f, b.min);
  if (b.cap !== undefined) f = Math.min(f, b.cap);
  return f;
}

export interface ClaimCost { issue: number; issueOnline: number | null; hearing: number | null; total: number; overLimit: boolean; cheapest: number }
/** Ce que coûte une demande : introduction (papier et en ligne), audience, total au moins cher. */
export function claimCost(id: JurisId, amount: number): ClaimCost {
  const j = JURIS[id];
  const issue = bandFee(j.issue, amount);
  const issueOnline = j.issueOnline ? bandFee(j.issueOnline, amount) : null;
  const hearing = j.hearing ? bandFee(j.hearing, amount) : null;
  const cheapest = Math.min(issue, issueOnline ?? issue);
  return { issue, issueOnline, hearing, cheapest, total: cheapest + (hearing ?? 0), overLimit: j.limit !== null && amount > j.limit };
}
/** Montant d'exemple d'une petite créance, le même sur toutes les pages (testeurs naïfs : 296 puis 551 £ d'une page à l'autre). */
export const EXAMPLE_CLAIM = 2000;
/** Juridictions d'un pays, dans l'ordre du fichier. */
export const jurisOf = (c: Juris['country']) => JURIS_IDS.filter((i) => JURIS[i].country === c);
