/**
 * Frais d'une demande en justice (petite créance ou procédure ordinaire) dans une juridiction, ou comparaison des
 * mêmes frais dans toutes les juridictions (mode « compare »). Moteur : lib/engine/courts.ts.
 */
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import MentionExemple from '../calc/MentionExemple';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Actions from './Actions';
import { useVals, n } from './state';
import { JURIS, JURIS_IDS, claimCost, EXAMPLE_CLAIM, type JurisId, type Juris } from '../../lib/engine/courts';
import { money, moneyExact, SYMBOL } from '../../lib/money';
import { P } from '../../lib/engine/params';

const COUNTRY: Record<Juris['country'], string> = { UK: 'United Kingdom', IE: 'Ireland', CA: 'Canada', AU: 'Australia', NZ: 'New Zealand' };

interface Props { id: string; country?: Juris['country']; juris?: string; amount?: number; mode?: 'claim' | 'compare'; methodHref?: string }

export default function ClaimTool({ id, country, juris, amount = EXAMPLE_CLAIM, mode = 'claim', methodHref }: Props) {
  const ids = country ? JURIS_IDS.filter((j) => JURIS[j].country === country) : JURIS_IDS;
  const def = (juris && ids.includes(juris as JurisId) ? juris : ids[0]) as string;
  const [v, set, touched] = useVals({ j: def, amt: String(amount) });
  const j = (ids.includes(v.j as JurisId) ? v.j : def) as JurisId;
  const J = JURIS[j];
  const amt = n(v.amt);
  const c = claimCost(j, amt);
  const options = ids.map((x) => ({ value: x, label: JURIS[x].short }));

  if (mode === 'compare') {
    // Même montant saisi dans la devise de chaque pays : on compare les barèmes, pas un taux de change.
    const rows = JURIS_IDS.map((x) => ({ x, J: JURIS[x], c: claimCost(x, amt) }));
    const eligibles = rows.filter((r) => !r.c.overLimit);
    return (
      <Shell id={id}
        form={<>
          <NumberField id={`${id}-amt`} label="Amount you are claiming" value={amt} onChange={(x) => set('amt', String(x))} unit="£ € $" max={5_000_000}
            help="The same figure is read in each country’s own currency: £ in the UK, € in Ireland, $ in Canada, Australia and New Zealand." />
          <div className="overflow-x-auto"><table className="w-full text-sm" data-comparatif>
            <thead><tr><th scope="col" className="border-b border-navy-300 px-2 py-2 text-left">Court or tribunal</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">To file</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">Hearing</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.x} className="border-b border-navy-100">
                <td className="px-2 py-2 text-navy-900">{r.J.short}{r.c.overLimit && !r.J.overOk && <span className="block text-xs text-navy-700">above its {money(r.J.limit ?? 0, r.J.cur)} limit</span>}</td>
                <td className="tabular-nums px-2 py-2 text-right">{(r.c.overLimit && !r.J.overOk) ? '—' : moneyExact(r.c.cheapest, r.J.cur)}</td>
                <td className="tabular-nums px-2 py-2 text-right">{(r.c.overLimit && !r.J.overOk) ? '—' : r.c.hearing === null ? 'none' : moneyExact(r.c.hearing, r.J.cur)}</td>
              </tr>))}</tbody>
          </table></div>
        </>}
        result={<>
          <MentionExemple lang="en" touched={touched} suppose={`Example for a claim of ${amount.toLocaleString('en-GB')}`} />
          <Head label="Courts and tribunals that take a claim this size" value={`${eligibles.length} of ${rows.length}`} sub="Each one’s fees are in the table above." />
          <Note>“Over the limit” in the table means the amount is above that court’s small-claims limit: the claim would go to a higher court with its own fees.{methodHref && <> <a href={methodHref} className="underline">How we read the fees</a>.</>}</Note>
        </>} />
    );
  }

  const lines: Array<[string, string] | [string, string, boolean]> = [];
  if (c.issueOnline !== null && c.issueOnline !== c.issue) { lines.push(['Filing fee online', moneyExact(c.issueOnline, J.cur)]); lines.push(['Filing fee on paper', moneyExact(c.issue, J.cur)]); }
  else lines.push(['Fee to start the claim (pay now)', moneyExact(c.issue, J.cur)]);
  if (c.hearing !== null) lines.push([`${J.hearingLabel ?? 'Hearing fee'} (only if the other side defends)`, moneyExact(c.hearing, J.cur)]);
  lines.push(['Most you would pay the court', moneyExact(c.total, J.cur), true]);
  lines.push(['A lawyer', J.lawyers]);
  lines.push(['If you lose', J.costsRule]);
  const blocked = c.overLimit && !J.overOk;
  const texte = `${J.name}: claim of ${money(amt, J.cur)}, court fees ${moneyExact(c.total, J.cur)}.`;
  return (
    <Shell id={id}
      form={<>
        <SelectField id={`${id}-j`} label={country ? 'Where the claim is filed' : 'Country and court'} value={j} onChange={(x) => set('j', x)} options={options}
          help={J.forum} />
        <NumberField id={`${id}-amt`} label="Amount you are claiming" value={amt} onChange={(x) => set('amt', String(x))} unit={SYMBOL[J.cur]} max={5_000_000}
          help="What they owe you. You can add interest, but you don’t have to. The fee depends on this amount." />
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose={`Example for a claim of ${money(amount, J.cur)}`} />
        {blocked
          ? <Head label={`Above the ${J.short} limit`} value={`Limit ${money(J.limit ?? 0, J.cur)}`} sub="Above this amount the claim leaves the small-claims forum. You can usually give up the excess to stay in it." />
          : <Head label={`Court fees for a ${money(amt, J.cur)} claim, at most`} value={moneyExact(c.total, J.cur)} sub={c.hearing !== null ? `${moneyExact(c.cheapest, J.cur)} now, the rest only if it goes to a hearing` : J.short} />}
        {!blocked && <Rows rows={lines} />}
        {!blocked && <p className="mt-2 text-sm font-semibold text-navy-900">Win, and the court usually orders them to pay these fees back.{j === 'ew' ? ' If they ignore your claim, you can ask for judgment without a hearing and pay no hearing fee.' : ''}</p>}
        {c.overLimit && J.overOk && <Note><strong>Above the {money(J.limit ?? 0, J.cur)} small-claims limit:</strong> the claim is allocated to a higher track, with the hearing fee shown and costs that can be ordered against the loser.</Note>}
        {j === 'ew' && <p className="mt-3 text-sm font-semibold text-navy-900">First, send a letter asking them to pay within 14 days (30 if you are a business chasing a private person). Then:</p>}
        <a href={J.start ?? P.sources[J.sources[0] as keyof typeof P.sources].url} target="_blank" rel="nofollow noopener" data-etape-suivante className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">{J.startLabel ?? `Next step: how to file with ${J.short} (official site)`} →</a>
        {J.note && <Note>{J.note}</Note>}
        <Note>Fees in force today, read on the official schedule. Low income? Ask the court about a fee waiver before paying{J.country === 'UK' && j === 'ew' ? <> (in England and Wales: <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="underline">Help with Fees, on GOV.UK</a>)</> : null}.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={texte} />
      </>} />
  );
}
