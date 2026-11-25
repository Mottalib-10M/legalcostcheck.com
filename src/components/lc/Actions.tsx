/** Copier le résultat, copier le lien, imprimer (RECETTE §17.2). Rien ne part vers un serveur. */
import { useState } from 'react';
export default function Actions({ text }: { text: string }) {
  const [ok, setOk] = useState('');
  const copy = async (s: string, what: string) => { try { await navigator.clipboard.writeText(s); setOk(what); } catch { setOk(''); } };
  const b = 'min-h-11 rounded-lg border border-navy-300 bg-white px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50';
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2" data-actions>
      <button type="button" className={b} onClick={() => copy(text, 'Result copied')}>Copy result</button>
      <button type="button" className={b} onClick={() => copy(window.location.href, 'Link copied')}>Copy link</button>
      <button type="button" className={b} onClick={() => window.print()}>Print</button>
      {ok && <span role="status" className="text-sm text-navy-700">{ok}</span>}
    </div>
  );
}
