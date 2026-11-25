/** No win no fee : ce que le client garde, avec le plafond légal du pays (paramètres : `nwnf`). */
import { P } from './params';

export type Regime = 'ew_pi' | 'ew_dba_pi' | 'ew_dba_emp' | 'ew_dba_other' | 'ie' | 'ca_on' | 'au';
export interface NwnfInput { regime: Regime; damages: number; futureLoss: number; askPct: number; extras: number; legalCosts: number }
export interface NwnfResult { capBase: number; capPct: number; cap: number; asked: number; charged: number; capped: boolean; extras: number; keep: number; keepPct: number; basis: 'damages' | 'costs' | 'none' }

/** Le prélèvement demandé est ramené au plafond ; les frais en plus (prime d'assurance, débours) se déduisent ensuite. */
export function nwnf(i: NwnfInput): NwnfResult {
  const R = (P.nwnf.regimes as Record<string, { capPct: number; basis: string; excludesFuture: boolean }>)[i.regime];
  const damages = Math.max(0, i.damages);
  const future = Math.min(Math.max(0, i.futureLoss), damages);
  let capBase = 0, asked = 0;
  const basis = R.basis as NwnfResult['basis'];
  if (basis === 'damages') { capBase = R.excludesFuture ? damages - future : damages; asked = damages * i.askPct / 100; }
  else if (basis === 'costs') { capBase = Math.max(0, i.legalCosts); asked = capBase * i.askPct / 100; }
  const cap = capBase * R.capPct;
  const charged = basis === 'none' ? 0 : Math.min(asked, cap);
  const extras = Math.max(0, i.extras);
  const keep = Math.max(0, damages - charged - extras);
  return { capBase, capPct: R.capPct, cap, asked, charged, capped: asked > cap + 0.005, extras, keep, keepPct: damages ? keep / damages : 0, basis };
}
