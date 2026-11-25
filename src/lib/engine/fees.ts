/** Honoraires : taux horaires indicatifs (SCCO), taxe sur les services juridiques, devis. */
import { P } from './params';
export type Band = 'London 1' | 'London 2' | 'London 3' | 'National 1' | 'National 2';
export type Grade = 'A' | 'B' | 'C' | 'D';
export const GHR = P.rates.ghr as Record<Grade, number[]>;
export const BANDS = P.rates.bands as Band[];
export const ghr = (band: Band, grade: Grade) => GHR[grade][BANDS.indexOf(band)];
export type TaxZone = keyof typeof P.tax;
/** Taux de taxe sur des honoraires (TVA, GST, HST, ou GST + PST en Colombie-Britannique). */
export const taxRate = (z: TaxZone) => (P.tax[z] as { rate: number }).rate;
export function bill(hours: number, rate: number, disbursements: number, z: TaxZone) {
  const fees = Math.max(0, hours) * Math.max(0, rate);
  const tax = Math.round(fees * taxRate(z) * 100) / 100;
  return { fees, tax, disbursements: Math.max(0, disbursements), total: fees + tax + Math.max(0, disbursements) };
}
