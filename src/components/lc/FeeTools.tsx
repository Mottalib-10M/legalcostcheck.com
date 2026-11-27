/**
 * Honoraires : (1) taux horaires indicatifs du SCCO (Angleterre et pays de Galles) × heures + TVA ;
 * (2) devis d'avocat ou de notaire immobilier avec la taxe de la province ou du pays ; (3) frais de divorce
 * au tribunal par juridiction, plus des heures d'avocat facultatives. Moteur : lib/engine/fees.ts.
 */
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import SelectField from '../ui/SelectField';
import MentionExemple from '../calc/MentionExemple';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Actions from './Actions';
import { useVals, n } from './state';
import { ghr, bill, BANDS, taxRate, type Band, type Grade, type TaxZone } from '../../lib/engine/fees';
import { P } from '../../lib/engine/params';
import { money, moneyExact, SYMBOL, type Cur } from '../../lib/money';

const GRADES: Record<Grade, string> = { A: 'A: solicitor or legal executive, 8+ years’ experience', B: 'B: solicitor or legal executive, 4+ years', C: 'C: other solicitors and legal executives', D: 'D: trainees, paralegals, other fee earners' };
const BAND_HELP: Record<Band, string> = {
  'London 1': 'Very heavy commercial work, central London',
  'London 2': 'City and central London, other work',
  'London 3': 'Outer London',
  'National 1': 'Major cities and parts of the South East (list on GOV.UK)',
  'National 2': 'Rest of England and Wales',
};

export function RatesTool({ id, methodHref }: { id: string; methodHref?: string }) {
  const [v, set, touched] = useVals({ b: 'National 2', g: 'B', h: '10', x: '0' });
  const band = (BANDS.includes(v.b as Band) ? v.b : 'National 2') as Band;
  const grade = (v.g in GRADES ? v.g : 'B') as Grade;
  const rate = ghr(band, grade);
  const b = bill(n(v.h), rate, n(v.x), 'uk');
  return (
    <Shell id={id}
      form={<>
        <SelectField id={`${id}-b`} label="Where the solicitor’s office is" value={band} onChange={(x) => set('b', x)} options={BANDS.map((x) => ({ value: x, label: x }))} help={BAND_HELP[band]} />
        <SelectField id={`${id}-g`} label="Who does the work" value={grade} onChange={(x) => set('g', x)} options={(Object.keys(GRADES) as Grade[]).map((x) => ({ value: x, label: GRADES[x] }))} />
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-h`} label="Hours of work" value={n(v.h)} onChange={(x) => set('h', String(x))} unit="h" max={10000} decimals={1} />
          <NumberField id={`${id}-x`} label="Other costs paid for you (court fees, experts)" value={n(v.x)} onChange={(x) => set('x', String(x))} unit="£" max={10_000_000} />
        </div>
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose="Example for 10 hours by a grade B solicitor outside London" />
        {/* Trame 2026-11-27 : l'argent dans les lignes, le tarif de référence (barème) sous le gros chiffre. */}
        <Head label="Cost at the guideline rate, VAT included" value={money(b.total, 'GBP')} sub={`${n(v.h)} hours at the guideline rate of ${money(rate, 'GBP')} an hour`} />
        <Rows rows={[['Fees', money(b.fees, 'GBP')], [`VAT ${Math.round(taxRate('uk') * 100)}%`, money(b.tax, 'GBP')], ...(b.disbursements ? [['Disbursements', money(b.disbursements, 'GBP')] as [string, string]] : []), ['Total', money(b.total, 'GBP'), true]]} />
        <Note>Guideline rates from {displayIso(P.rates.from)} are what courts start from when one side is ordered to pay the other’s costs. Your own solicitor may charge more or less: the rate in your client care letter is the one that binds you.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={`${grade} grade, ${band}: ${money(rate, 'GBP')}/h; ${n(v.h)} h = ${money(b.total, 'GBP')} incl. VAT.`} />
      </>} />
  );
}
const displayIso = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const ZONES: Record<TaxZone, string> = { uk: 'United Kingdom', ie: 'Ireland', on: 'Ontario', bc: 'British Columbia', ab: 'Alberta', au: 'Australia', nz: 'New Zealand' };
const curOf = (z: TaxZone) => (P.tax[z] as { cur: Cur }).cur;
const labelOf = (z: TaxZone) => (P.tax[z] as { label: string }).label;

export function QuoteTool({ id, zone = 'uk', fixed = 1200, hours = 0, rate = 0, disb = 400, zones, methodHref }: { id: string; zone?: string; fixed?: number; hours?: number; rate?: number; disb?: number; zones?: string; methodHref?: string }) {
  const list = (zones ? zones.split(',') : Object.keys(ZONES)).filter((z) => z in P.tax) as TaxZone[];
  const [v, set, touched] = useVals({ z: zone, f: String(fixed), h: String(hours), r: String(rate), x: String(disb), y: String(fixed ? 0 : 0) });
  const z = (list.includes(v.z as TaxZone) ? v.z : list[0]) as TaxZone;
  const cur = curOf(z);
  const fees = n(v.f) + n(v.h) * n(v.r);
  const t = Math.round(fees * taxRate(z) * 100) / 100;
  const total = fees + t + n(v.x);
  return (
    <Shell id={id}
      form={<>
        <SelectField id={`${id}-z`} label="Where the lawyer works" value={z} onChange={(x) => set('z', x)} options={list.map((x) => ({ value: x, label: `${ZONES[x]} (${labelOf(x)} ${Math.round(taxRate(x) * 100)}%)` }))} />
        <NumberField id={`${id}-f`} label="Flat fee quoted" value={n(v.f)} onChange={(x) => set('f', String(x))} unit={SYMBOL[cur]} max={10_000_000} help="Put 0 if you are quoted by the hour." />
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-h`} label="Hours, if billed by the hour" value={n(v.h)} onChange={(x) => set('h', String(x))} unit="h" max={10000} decimals={1} />
          <NumberField id={`${id}-r`} label="Hourly rate quoted" value={n(v.r)} onChange={(x) => set('r', String(x))} unit={SYMBOL[cur]} max={100000} />
        </div>
        <NumberField id={`${id}-x`} label="Other costs the lawyer pays for you (searches, court fees)" value={n(v.x)} onChange={(x) => set('x', String(x))} unit={SYMBOL[cur]} max={10_000_000} help="Paid out on your behalf. Tax on them depends on the item: ask which ones carry it." />
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose={`Example for a ${money(fixed, cur)} flat fee in ${ZONES[zone as TaxZone] ?? ''}`} />
        <Head label="What the bill comes to" value={money(total, cur)} sub={`${labelOf(z)} at ${Math.round(taxRate(z) * 100)}% on the fees`} />
        <Rows rows={[['Fees', money(fees, cur)], [`${labelOf(z)} on fees`, moneyExact(t, cur)], ['Disbursements', money(n(v.x), cur)], ['Total', money(total, cur), true]]} />
        <Note>Tax is added to the lawyer’s fees at the official rate; disbursements are shown as entered. Compare two quotes on the total, not the headline fee.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={`Legal bill in ${ZONES[z]}: ${money(total, cur)} including ${labelOf(z)}.`} />
      </>} />
  );
}

type Dv = keyof typeof P.divorce;
export function DivorceTool({ id, juris = 'ew', methodHref }: { id: string; juris?: string; methodHref?: string }) {
  const D = P.divorce as Record<string, { name: string; cur: Cur; fee: number; consent?: number; contested?: number; hearing?: number; reduced?: number; fee2027?: number; separation?: string }>;
  const [v, set, touched] = useVals({ j: juris, fin: '0', law: '0', h: '0', r: '0', pc: '0' });
  const j = (v.j in D ? v.j : juris) as Dv;
  const K = D[j];
  const fin = v.fin === '1' && K.consent ? K.consent : v.fin === '2' && K.contested ? K.contested : 0;
  const court = K.fee + (K.hearing ?? 0) + fin;
  const lawyer = v.law === '1' ? n(v.h) * n(v.r) : 0;
  // Pension Credit (Guarantee Credit) est un avantage ouvrant droit à Help with Fees (EX160) : remise totale si l'épargne passe le test.
  const hwf = j === 'ew' && v.pc === '1';
  // Seuils d'épargne lus sur GOV.UK le 2026-11-27 (params helpWithFees) ; même phrase que la FAQ de divorce-cost.
  const H = P.helpWithFees, epargne = `savings under ${money(H.savings, 'GBP')} (${money(H.savings66, 'GBP')} if you or your partner are 66 or over)`;
  const total = (hwf ? 0 : court) + lawyer;
  const finOpts = [{ value: '0', label: 'No, nothing to share' }, ...(K.consent ? [{ value: '1', label: 'Yes, and we agree' }] : []), ...(K.contested ? [{ value: '2', label: 'Yes, and we don’t agree' }] : [])];
  const rows: Array<[string, string] | [string, string, boolean]> = [['Application fee', K.fee ? money(K.fee, K.cur) : 'No court fee']];
  if (K.hearing) rows.push([j === 'on' ? 'Fee to place it on the list for hearing' : 'Hearing fee', money(K.hearing, K.cur)]);
  if (fin) rows.push(['Fee to make the money deal official (financial order)', money(fin, K.cur)]);
  if (hwf) rows.push(['Help with Fees (Pension Credit)', `− ${money(court, K.cur)}`]);
  if (lawyer) rows.push(['Lawyer (hours × rate)', money(lawyer, K.cur)]);
  rows.push(['Total', money(total, K.cur), true]);
  return (
    <Shell id={id}
      form={<>
        <SelectField id={`${id}-j`} label="Where you divorce" value={j} onChange={(x) => set('j', x)} options={Object.keys(D).map((x) => ({ value: x, label: D[x].name }))} />
        {j === 'ew' && <Toggle id={`${id}-pc`} label="Do you get Pension Credit? (If your letter mentions Guarantee Credit, tap Yes)" value={v.pc} onChange={(x) => set('pc', x)} options={[{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }]} help={`With it and ${epargne}, Help with Fees usually brings the court fee to £0.`} />}
        {finOpts.length > 1 && <SelectField id={`${id}-fin`} label="Is there a house, savings or a pension to share?" value={v.fin} onChange={(x) => set('fin', x)} options={finOpts} help="Your State Pension is not shared; a work or private pension can be." />}
        <Toggle id={`${id}-law`} label="Who does the paperwork?" value={v.law} onChange={(x) => set('law', x)} options={[{ value: '0', label: 'Myself' }, { value: '1', label: 'A solicitor' }]} help="Most people apply online. Not online? Ask for the paper divorce form (called D8); Citizens Advice can help you fill it in." />
        {v.law === '1' && <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-h`} label="Solicitor hours" value={n(v.h)} onChange={(x) => set('h', String(x))} unit="h" max={10000} decimals={1} />
          <NumberField id={`${id}-r`} label="Lawyer’s hourly rate" help={<>Not sure? A simple agreed divorce is often a fixed fee; see <a href="/en/solicitor-costs/" className="underline">typical solicitor rates</a>.</>} value={n(v.r)} onChange={(x) => set('r', String(x))} unit={SYMBOL[K.cur]} max={100000} />
        </div>}
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose={`Example for a divorce in ${D[juris]?.name ?? ''} without a lawyer`} />
        <Head label={hwf ? 'What you would pay, with Help with Fees' : (lawyer ? 'Court fees, plus your lawyer' : j === 'ew' ? 'Court fee to divorce (usually £0 on Pension Credit)' : 'Court fee to divorce')} value={money(total, K.cur)} sub={hwf ? `If you have ${epargne}. Without Help with Fees: ${money(court, K.cur)}.` : (j === 'ew' ? undefined : K.name)} />
        {j === 'ew' && !hwf && <p className="mt-2 text-sm font-semibold text-navy-900">Low income, Pension Credit (Guarantee Credit) or Universal Credit, and {epargne}? You may pay less, often nothing: <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="underline">check Help with Fees (GOV.UK)</a>.</p>}
        <Rows rows={rows} />
        {hwf ? <>
          <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: apply for Help with Fees (GOV.UK) →</a>
          <p className="mt-2 text-sm text-navy-900">Online, you get a reference number: put it on your divorce application and you pay nothing upfront. On paper (form EX160), send it with a paper divorce application.</p>
        </> : <a href="https://www.citizensadvice.org.uk/" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: free advice from Citizens Advice →</a>}
        {!fin && (K.consent || K.contested) ? <p className="mt-2 text-sm text-navy-900">Only if the court must split a house, savings or a work pension: add {K.consent ? money(K.consent, K.cur) : ''}{K.consent && K.contested ? ' if you both agree, ' : ''}{K.contested ? `${money(K.contested, K.cur)} if not` : ''}, plus any solicitor. Nothing to share? Nothing more to pay.</p> : null}
        {K.reduced && <Note>Reduced fee of {money(K.reduced, K.cur)} if you hold a concession card or show financial hardship (both spouses, for a joint application).</Note>}
        {K.fee2027 && <Note>From 1 April 2027 this fee becomes {money(K.fee2027, K.cur)}.</Note>}
        {K.separation && <Note>Separation required first: {K.separation}.</Note>}
        <Note>Court fees in force today. Can’t afford it? In England and Wales, <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="underline">Help with Fees</a> can cut or remove the fee on a low income or certain benefits; other countries have their own fee help. Free advice: Citizens Advice, law centres. No win no fee is not used for divorce.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={`Divorce in ${K.name}: ${money(total, K.cur)}.`} />
      </>} />
  );
}
