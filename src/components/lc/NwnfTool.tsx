/**
 * No win no fee : ce que garde le client sur une indemnité donnée, avec le plafond légal du régime choisi
 * (CFA ou DBA en Angleterre et au pays de Galles, uplift australien, interdiction irlandaise, Ontario). Moteur : nwnf.ts.
 */
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import MentionExemple from '../calc/MentionExemple';
import { Shell, Head, Rows, Note } from '../calc/kit';
import { StackedBarLite } from './Bar';
import Actions from './Actions';
import { useVals, n } from './state';
import { nwnf, type Regime } from '../../lib/engine/nwnf';
import { P } from '../../lib/engine/params';
import { money, SYMBOL, type Cur } from '../../lib/money';

const pc = (k: keyof typeof P.nwnf.regimes) => `${Math.round(P.nwnf.regimes[k].capPct * 100)}%`;
const R: Record<string, { label: string; cur: Cur; help: string }> = {
  ew_pi: { label: 'England & Wales: injury or accident (success fee)', cur: 'GBP', help: `Conditional fee agreement (CFA): the success fee taken from your damages is capped at ${pc('ew_pi')} of damages for pain and past losses.` },
  ew_dba_pi: { label: 'England & Wales: injury or accident (share of damages)', cur: 'GBP', help: `Damages-based agreement (DBA): the lawyer’s share is capped at ${pc('ew_dba_pi')} of damages for pain and past losses, VAT included.` },
  ew_dba_emp: { label: 'England & Wales: lost job or work claim', cur: 'GBP', help: `Damages-based agreement (DBA): capped at ${pc('ew_dba_emp')} of what you recover, VAT included.` },
  ew_dba_other: { label: 'England & Wales: other money claims', cur: 'GBP', help: `Damages-based agreement (DBA): capped at ${pc('ew_dba_other')} of what you recover, VAT included.` },
  ca_on: { label: 'Ontario: contingency fee', cur: 'CAD', help: 'A percentage set in the Law Society’s standard form. No maximum percentage is prescribed, but the fee can never exceed what you recover. Not allowed in criminal or family matters.' },
  au: { label: 'Queensland: uplift fee', cur: 'AUD', help: `A fee worked out as a percentage of the award is banned. An uplift of up to ${pc('au')} of the legal costs (disbursements excluded) may be added if you win.` },
  ie: { label: 'Ireland: no win no fee', cur: 'EUR', help: 'Fees cannot be a percentage of your damages. Your solicitor is paid costs, mostly by the other side.' },
};

interface Props { id: string; regime?: string; damages?: number; future?: number; regimes?: string; methodHref?: string }

export default function NwnfTool({ id, regime = 'ew_pi', damages = 12000, future = 0, regimes, methodHref }: Props) {
  const list = (regimes ? regimes.split(',') : Object.keys(R)).filter((x) => x in R && x in P.nwnf.regimes);
  const [v, set, touched] = useVals({ r: regime, d: String(damages), f: String(future), p: '25', x: '0', c: '8000' });
  const reg = (list.includes(v.r) ? v.r : list[0]) as Regime;
  const K = R[reg];
  const res = nwnf({ regime: reg, damages: n(v.d), futureLoss: n(v.f), askPct: n(v.p), extras: n(v.x), legalCosts: n(v.c) });
  const m = (x: number) => money(x, K.cur);
  const isDamages = res.basis === 'damages', isCosts = res.basis === 'costs', none = res.basis === 'none';
  const rows: Array<[string, string] | [string, string, boolean]> = [['Compensation awarded', m(n(v.d))]];
  if (isDamages) rows.push(['Legal cap on the deduction', `${m(res.cap)} (${Math.round(res.capPct * 100)}%${reg === 'ew_pi' || reg === 'ew_dba_pi' ? ' of damages for pain and past losses' : ''})`]);
  if (isCosts) rows.push(['Maximum uplift', `${m(res.cap)} (${pc('au')} of ${m(res.capBase)} legal costs)`]);
  if (!none) rows.push([res.capped ? 'Deduction, cut down to the cap' : 'Deduction your agreement asks', m(res.charged)]);
  if (res.extras) rows.push(['Insurance premium and other charges', m(res.extras)]);
  rows.push(['You keep', m(res.keep), true]);
  const texte = `${K.label}: on ${m(n(v.d))}, you keep ${m(res.keep)} (${Math.round(res.keepPct * 100)}%).`;
  return (
    <Shell id={id}
      form={<>
        {list.length > 1 && <SelectField id={`${id}-r`} label="Your country and type of claim" value={reg} onChange={(x) => set('r', x)} options={list.map((x) => ({ value: x, label: R[x].label }))} help={K.help} />}
        <NumberField id={`${id}-d`} label="Compensation you expect" value={n(v.d)} onChange={(x) => set('d', String(x))} unit={SYMBOL[K.cur]} max={50_000_000} help={<>The total award or settlement, before any deduction. Lost your job? Estimate it with the <a href="/en/employment-tribunal/" className="underline">unfair dismissal award checker</a>.</>} />
        {(reg === 'ew_pi' || reg === 'ew_dba_pi') && <NumberField id={`${id}-f`} label="Of which future losses (future care, future lost earnings)" value={n(v.f)} onChange={(x) => set('f', String(x))} unit="£" max={50_000_000} help={`Protected: the ${pc('ew_pi')} cap is worked out without them.`} />}
        {!none && <NumberField id={`${id}-p`} label={isCosts ? 'Uplift in your agreement (% of legal costs)' : 'Percentage in your agreement'} value={n(v.p)} onChange={(x) => set('p', String(x))} unit="%" max={100} decimals={1} />}
        {isCosts && <NumberField id={`${id}-c`} label="Legal costs of the case (fees, not disbursements)" value={n(v.c)} onChange={(x) => set('c', String(x))} unit="$" max={10_000_000} />}
        <NumberField id={`${id}-x`} label="Insurance and other charges taken from your compensation" value={n(v.x)} onChange={(x) => set('x', String(x))} unit={SYMBOL[K.cur]} max={10_000_000} help="Many agreements also deduct the cost of an insurance policy that covers you if you lose (“after-the-event” or ATE insurance). Put 0 if none." />
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose={`Example for ${m(damages)} of compensation`} />
        <Head label="What you keep" value={m(res.keep)} sub={`${Math.round(res.keepPct * 100)}% of the compensation`} />
        <StackedBarLite parts={[{ v: res.keep, label: 'You keep' }, { v: res.charged, label: 'Lawyer' }, { v: res.extras, label: 'Insurance and charges' }]} />
        {res.capped && <p className="mt-2 text-sm font-semibold text-navy-900">Your agreement asks for {m(res.asked)}: the law caps the deduction at {m(res.cap)}.</p>}
        <Rows rows={rows} />
        {none && <Note>In Ireland the solicitor cannot take a share of your damages. If you lose, you usually owe the other side’s costs unless your agreement or insurance covers them.</Note>}
        <Note>The cap limits what can come out of your compensation; it is not a price. Your agreement may ask for less.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={texte} />
      </>} />
  );
}
