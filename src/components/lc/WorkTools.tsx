/**
 * Tribunal du travail, Grande-Bretagne : (1) date limite pour déposer l'ET1 avec la conciliation Acas,
 * (2) indemnité de licenciement abusif (base + compensatoire, plafonds du 6 avril 2026, déplafonnement annoncé
 * au 1er janvier 2027). Moteur : lib/engine/work.ts. Premier rendu = dates du build (RECETTE §17.5).
 */
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import SelectField from '../ui/SelectField';
import MentionExemple from '../calc/MentionExemple';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Actions from './Actions';
import { useVals, n } from './state';
import { etDeadline, unfairAward, addDays, canClaimUnfair, qualifyingYears, type Service } from '../../lib/engine/work';
import { P } from '../../lib/engine/params';
import { money } from '../../lib/money';
import { displayDate } from '../../lib/format';

declare const __BUILD_DAY__: string;
const d = (iso: string) => displayDate(iso, 'en-GB');
const ok = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

function DateField({ id, label, value, onChange, help }: { id: string; label: string; value: string; onChange: (v: string) => void; help?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-700">{label}</label>
      <input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} className="h-12 w-full rounded-lg border border-navy-300 bg-white px-3 text-base text-navy-900" />
      {ok(value) && <p className="mt-1 text-sm font-medium text-navy-900">{d(value)}</p>}
      {help && <p className="mt-1 text-xs text-navy-700">{help}</p>}
    </div>
  );
}

const dur = (y: number) => (y < 1 ? `${Math.round(y * 12)} months` : `${y} years`);
const SERVICE = () => { const W = P.work.awards; const a = dur(W.qualifyingYearsNew), b = dur(W.qualifyingYears); return [{ value: 'short', label: `Under ${a}` }, { value: 'mid', label: `${a} to ${b}` }, { value: 'long', label: `${b} or more` }]; };

/** Réponse à « puis-je agir ? » avant tout chiffre (testeurs naïfs, tour 2). */
function CanClaim({ yes, dd, field = 'Choose your length of service above' }: { yes: boolean; dd: string; field?: string }) {
  const W = P.work.awards;
  const need = dur(qualifyingYears(dd));
  return yes
    ? <div data-verdict className="mb-3 rounded-md border border-navy-300 bg-navy-50 px-3 py-2 text-sm text-navy-900"><strong>Can you claim? Yes</strong>: you have the {need} with the employer needed to claim unfair dismissal. Whether it was unfair is for the tribunal to decide.<details className="mt-1"><summary className="cursor-pointer font-semibold underline">Not sure it was unfair? See the 5 fair reasons</summary>An employer can only dismiss fairly for conduct, capability, redundancy, a legal bar or another substantial reason, after a fair process (warning, meeting, appeal). A false reason or no fair process may be unfair; Acas can tell you if you have a case. Less than {need}? You can still claim, with no minimum service, if the real reason was discrimination, whistleblowing, pregnancy or asking for a legal right, or for unpaid wages, holiday pay or notice pay. {field}.</details></div>
    : <p data-verdict className="mb-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900"><strong>Can you claim? Not for ordinary unfair dismissal.</strong> For a dismissal on {d(dd)} you need {need} with the employer{dd < W.qualifyingNewFrom ? ` (${dur(W.qualifyingYearsNew)} only for dismissals from ${d(W.qualifyingNewFrom)}, as announced)` : ''}. You can still claim with no minimum service if the real reason was discrimination, whistleblowing, pregnancy or asking for a legal right, or for unpaid wages, holiday pay or notice pay.</p>;
}

export function DeadlineTool({ id, ec = true, methodHref }: { id: string; ec?: boolean; methodHref?: string }) {
  const base = __BUILD_DAY__;
  const [v, set, touched] = useVals({ ev: addDays(base, -30), sv: 'long', ec: ec ? '1' : '0', a: addDays(base, -10), b: addDays(base, 15) });
  const ev = ok(v.ev) ? v.ev : base;
  const withEc = v.ec === '1' && ok(v.a) && ok(v.b);
  const r = etDeadline(ev, withEc ? v.a : undefined, withEc ? v.b : undefined);
  const T = P.work.timeLimit;
  const rows: Array<[string, string] | [string, string, boolean]> = withEc ? [['Deadline without Acas extra time', `${r.months} months less one day: ${d(r.primary)}`]] : [];
  if (withEc && !r.ecValid) rows.push(['Early conciliation', 'Started after the time limit: it does not extend it']);
  if (withEc && r.ecValid) rows.push(['Days paused by conciliation', `${r.paused} days`], ['Rule applied', r.oneMonthRule ? 'One month after the certificate (the later date)' : 'Time limit + paused days']);
  if (withEc) rows.push(['Last day to file your claim (form ET1)', d(r.final), true]);
  else rows.push(['Time limit', `${r.months} months less one day`], ['Acas', 'Contacting Acas pauses your deadline. Once you have, choose “Yes” above and add its dates']);
  return (
    <Shell id={id}
      form={<>
        <DateField id={`${id}-ev`} label="Date of dismissal, or of the act you complain about" value={v.ev} onChange={(x) => set('ev', x)} help={`Usually your last day of employment. From ${d(T.sixMonthsFrom)} unfair dismissal, discrimination and unpaid wages claims have ${T.monthsNew} months less one day; before, ${T.monthsOld} months.`} />
        <SelectField id={`${id}-sv`} label="How long did you work for this employer?" value={v.sv} onChange={(x) => set("sv", x)} options={SERVICE()} />
        <Toggle id={`${id}-ec`} label="Have you contacted Acas (the free service you must contact before a claim)?" value={v.ec} onChange={(x) => set('ec', x)} options={[{ value: '0', label: 'Not yet' }, { value: '1', label: 'Yes' }]} />
        {v.ec === '1' && <div className="grid gap-4 sm:grid-cols-2">
          <DateField id={`${id}-a`} label="Date you contacted Acas" value={v.a} onChange={(x) => set('a', x)} />
          <DateField id={`${id}-b`} label="Date on your Acas certificate" value={v.b} onChange={(x) => set('b', x)} help={`Conciliation can last up to ${T.ecMaxWeeks} weeks.`} />
        </div>}
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose={`Example for a dismissal 30 days ago, after ${SERVICE()[2].label.toLowerCase()} in the job`} />
        <CanClaim yes={canClaimUnfair(v.sv as Service, ev)} dd={ev} />
        <Head label={Object.keys(touched).length ? 'Last day to file your claim' : `Example (dismissed ${d(ev)}): last day to file`} value={d(r.final)} />
        <Rows rows={rows} />
        {v.ec !== '1' && <p className="mt-2 text-sm font-semibold text-navy-900">First step, this week: tell Acas, the free government conciliation service. It takes about ten minutes online, you usually cannot file without it, and your deadline is paused while they try to settle. <a href="https://www.acas.org.uk/early-conciliation" target="_blank" rel="nofollow noopener" className="underline">Contact Acas</a></p>}
        <p className="mt-2 text-sm text-navy-900">Making a claim to the employment tribunal is free: no fee to file, no fee for the hearing.</p>
        <p className="mt-2 text-sm font-semibold text-navy-900">Do not wait for the last day: a claim one day late is usually refused.</p>
        {v.ec !== '1' && <a href="https://www.acas.org.uk/early-conciliation" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Contact Acas now (free, about 10 minutes) →</a>}
        <a href="/en/employment-tribunal/" className="mt-2 block text-center text-sm font-semibold text-accent-700 underline">Then: what could you win? →</a>
        <a href="/en/no-win-no-fee-work-solicitors/" className="mt-2 block text-center text-sm font-semibold text-accent-700 underline">Using a no win no fee lawyer? See what they can take →</a>
        <Note>Estimate for England, Wales and Scotland (Employment Rights Act 1996). Some claims (redundancy pay, equal pay) have other limits.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={`Employment tribunal: last day to file ${d(r.final)}.`} />
      </>} />
  );
}

export function AwardTool({ id, methodHref }: { id: string; methodHref?: string }) {
  const W = P.work.awards;
  const [v, set, touched] = useVals({ age: '45', yrs: '6', wk: '650', wo: '23', np: '0', dd: addDays(__BUILD_DAY__, -30) });
  const dd = ok(v.dd) ? v.dd : __BUILD_DAY__;
  const loss = Math.max(0, n(v.wk) - n(v.np)) * n(v.wo); // pertes = semaines sans emploi × (ancienne paie − nouvelle paie)
  const r = unfairAward(n(v.age), n(v.yrs), n(v.wk), loss, dd);
  const capLabel = { statutory: `Cut to the ${money(W.compCap, 'GBP')} statutory cap`, pay52: `Cut to 52 weeks’ gross pay (${money(52 * n(v.wk), 'GBP')})`, none: 'You are under it', uncapped: 'No cap for dismissals from 1 January 2027 (as announced)' }[r.capApplied];
  return (
    <Shell id={id}
      form={<>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-age`} label="Your age at dismissal" value={n(v.age)} onChange={(x) => set('age', String(x))} unit="years" max={100} />
          <NumberField id={`${id}-yrs`} label="Complete years with this employer" value={n(v.yrs)} onChange={(x) => set('yrs', String(x))} unit="years" max={60} help={`Only the last ${W.maxYears} count.`} />
        </div>
        <NumberField id={`${id}-wk`} label="Gross weekly pay" value={n(v.wk)} onChange={(x) => set('wk', String(x))} unit="£" max={100000} help={`Before tax. Paid monthly? Multiply by 12, divide by 52. Hours vary? Use your average over the last 12 weeks. Capped at ${money(W.weekCap, 'GBP')} for the basic award (from ${d(W.from)}).`} />
        <NumberField id={`${id}-wo`} label="Weeks out of work, so far and expected" value={n(v.wo)} onChange={(x) => set('wo', String(x))} unit="weeks" max={520} help="We multiply your pay by these weeks for you. Tribunals expect you to look for work." />
          <NumberField id={`${id}-np`} label="New weekly pay, if you have found work" value={n(v.np)} onChange={(x) => set('np', String(x))} unit="£" max={100000} />
        <DateField id={`${id}-dd`} label="Date of dismissal" value={v.dd} onChange={(x) => set('dd', x)} />
      </>}
      result={<>
        <MentionExemple lang="en" touched={touched} suppose="Example for a 45-year-old with 6 years’ service on £650 a week" />
        <CanClaim yes={r.qualifies} dd={dd} field="Enter your years with this employer above" />
        <Head label={Object.keys(touched).length ? 'Possible award, before any reduction' : `Example (age ${v.age}, ${v.yrs} years, ${money(n(v.wk), 'GBP')} a week): possible award`} value={money(r.total, 'GBP')} />
        <Rows rows={[
          ['Basic award (for your years of service)', `${money(r.basic, 'GBP')} (${r.weeksBasic} weeks × ${money(r.weekUsed, 'GBP')})`],
          ['Compensation for lost pay (compensatory award)', money(r.compensatory, 'GBP')],
          ['Maximum the law allows', capLabel],
          ['Total', money(r.total, 'GBP'), true],
        ]} />
        <a href="https://www.acas.org.uk/early-conciliation" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: contact Acas (free, about 10 minutes) →</a>
        <a href="/en/employment-tribunal-claim/" className="mt-2 block text-center text-sm font-semibold text-accent-700 underline">Check your deadline →</a>
        <Note>The tribunal can pay less if you were partly to blame or did not look for a new job, and up to 25% more if the employer skipped the fair steps in the Acas Code (warning, meeting, right to appeal). If you lose: no tribunal fee, and you normally do not pay your employer’s legal costs (only in rare cases, such as a hopeless claim). Basic award: 1½ weeks’ pay per year of service from age 41, 1 week from 22 to 40, ½ week under 22. Estimate only.{methodHref && <> <a href={methodHref} className="underline">Method</a>.</>}</Note>
        <Actions text={`Unfair dismissal estimate: ${money(r.total, 'GBP')}.`} />
      </>} />
  );
}
