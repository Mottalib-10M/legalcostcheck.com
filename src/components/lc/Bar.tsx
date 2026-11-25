/** Barre horizontale proportionnelle du résultat (RECETTE §17.2), sans dépendance. */
const SHADES = ['bg-accent-700', 'bg-navy-800', 'bg-navy-400', 'bg-accent-300'];
export function StackedBarLite({ parts }: { parts: Array<{ v: number; label: string }> }) {
  const shown = parts.filter((p) => p.v > 0);
  const total = shown.reduce((s, p) => s + p.v, 0) || 1;
  return (
    <div className="mt-3" aria-hidden="true">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-navy-100">
        {shown.map((p, i) => <div key={p.label} className={SHADES[i % SHADES.length]} style={{ width: `${(p.v / total) * 100}%` }} />)}
      </div>
      <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-navy-700">{shown.map((p, i) => <span key={p.label}><span className={`mr-1 inline-block h-2 w-2 rounded-full ${SHADES[i % SHADES.length]}`} />{p.label}</span>)}</p>
    </div>
  );
}
