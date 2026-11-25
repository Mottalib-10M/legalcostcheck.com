/** État d'un outil : valeurs par défaut au premier rendu, puis lien partagé lu au montage (RECETTE §17.5),
 *  puis écrit dans l'adresse après une action du lecteur seulement (url-state.ts, §18.1). */
import { useEffect, useState } from 'react';
import { readParams, updateURL } from '../../lib/url-state';

export type Vals = Record<string, string>;
export function useVals(defaults: Vals, keys: string[] = Object.keys(defaults)): [Vals, (k: string, v: string) => void, Record<string, boolean>] {
  const [v, setV] = useState<Vals>(defaults);
  const [touched, setT] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const sp = readParams(window.location.search);
    const lu: Vals = {};
    for (const k of keys) { const x = sp.get(k); if (x !== null) lu[k] = x; }
    if (Object.keys(lu).length) { setV((o) => ({ ...o, ...lu })); setT(Object.fromEntries(Object.keys(lu).map((k) => [k, true]))); }
  }, []);
  const set = (k: string, x: string) => { setT((t) => ({ ...t, [k]: true })); setV((o) => { const n = { ...o, [k]: x }; updateURL(n); return n; }); };
  return [v, set, touched];
}
export const n = (s: string | undefined) => { const x = parseFloat(String(s ?? '').replace(/,/g, '')); return Number.isFinite(x) ? x : 0; };
