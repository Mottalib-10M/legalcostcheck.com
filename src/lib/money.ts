/** Montants dans la devise de chaque pays, à la façon du pays (RECETTE §4.1 : entiers, séparateur de la langue). */
export type Cur = 'GBP' | 'EUR' | 'CAD' | 'AUD' | 'NZD';
const TAG: Record<Cur, string> = { GBP: 'en-GB', EUR: 'en-IE', CAD: 'en-CA', AUD: 'en-AU', NZD: 'en-NZ' };
const cache = new Map<string, Intl.NumberFormat>();
/** « £1,250 », « €2,000 », « $108 » (dollar seul : le pays est toujours dit à côté). */
export function money(n: number, cur: Cur, decimals = 0): string {
  const k = cur + decimals;
  if (!cache.has(k)) cache.set(k, new Intl.NumberFormat(TAG[cur], { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol', minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
  return cache.get(k)!.format(n);
}
/** Deux décimales seulement si le montant officiel en a (barème cité, RECETTE §4.1). */
export const moneyExact = (n: number, cur: Cur) => money(n, cur, Number.isInteger(n) ? 0 : 2);
export const SYMBOL: Record<Cur, string> = { GBP: '£', EUR: '€', CAD: '$', AUD: '$', NZD: '$' };
