/**
 * Premier test de ressources de l'aide juridictionnelle civile : Angleterre et pays de Galles (mensuel), Irlande,
 * Nouvelle-Zélande, Ontario, Nouvelle-Galles du Sud (annuel ou hebdomadaire selon l'organisme). Moteur : legalaid.ts.
 * Le verdict reste prudent : le fond du dossier (merits) et le champ d'application ne sont jamais testés ici.
 */
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Actions from './Actions';
import { useVals, n } from './state';
import { aidEW, aidIE, aidNZ, aidON, aidNSW, type AidInput, type AidResult } from '../../lib/engine/legalaid';
import { P } from '../../lib/engine/params';
import { money, moneyExact, SYMBOL, type Cur } from '../../lib/money';

type Ctry = 'ew' | 'ie' | 'nz' | 'on' | 'nsw';
const C: Record<Ctry, { name: string; cur: Cur; per: string; body: string }> = {
  ew: { name: 'England and Wales', cur: 'GBP', per: 'a month', body: 'Legal Aid Agency' },
  ie: { name: 'Ireland', cur: 'EUR', per: 'a year', body: 'Legal Aid Board' },
  on: { name: 'Ontario', cur: 'CAD', per: 'a year', body: 'Legal Aid Ontario' },
  nsw: { name: 'New South Wales', cur: 'AUD', per: 'a week', body: 'Legal Aid NSW' },
  nz: { name: 'New Zealand', cur: 'NZD', per: 'a year', body: 'Ministry of Justice' },
};
const DEF: Record<Ctry, { gross: number; tax: number; housing: number; capital: number }> = {
  ew: { gross: 1900, tax: 160, housing: 700, capital: 2000 },
  ie: { gross: 30000, tax: 3500, housing: 9600, capital: 5000 },
  on: { gross: 24000, tax: 0, housing: 0, capital: 3000 },
  nsw: { gross: 600, tax: 0, housing: 0, capital: 5000 },
  nz: { gross: 40000, tax: 0, housing: 0, capital: 0 },
};

interface Props { id: string; country?: Ctry; family?: boolean; methodHref?: string }

export default function AidTool({ id, country = 'ew', family = false, methodHref }: Props) {
  const d = DEF[country];
  const [v, set, touched] = useVals({ c: country, couple: '0', kids: family ? '1' : '0', gross: String(d.gross), tax: String(d.tax), housing: String(d.housing), care: '0', cap: String(d.capital), pass: '0', emp: '1', dv: '' });
  const c = (v.c in C ? v.c : country) as Ctry;
  const K = C[c];
  const i: AidInput = { couple: v.couple === '1', children: Math.min(12, Math.floor(n(v.kids))), gross: n(v.gross), tax: n(v.tax), housing: n(v.housing), childcare: n(v.care), capital: n(v.cap), passported: v.pass === '1', employed: v.emp === '1' };
  const r: AidResult = c === 'ew' ? aidEW(i) : c === 'ie' ? aidIE(i) : c === 'nz' ? aidNZ(i) : c === 'on' ? aidON(i) : aidNSW(i);
  const m = (x: number) => moneyExact(Math.round(x * 100) / 100, K.cur);
  const changeCountry = (x: string) => {
    const dd = DEF[x as Ctry];
    set('c', x); set('gross', String(dd.gross)); set('tax', String(dd.tax)); set('housing', String(dd.housing)); set('cap', String(dd.capital));
  };
  const ew = c === 'ew', ie = c === 'ie';
  const usesNet = ew || ie;
  const dvx = ew && v.dv === '1'; // divorce sans violences : l'aide juridique ne couvre pas, on oriente vers Help with Fees

  const verdict = {
    passported: 'Passes the money test',
    free: c === 'nz' ? 'Under the income limit' : 'Likely to qualify, no contribution',
    contribution: ie ? 'Likely to qualify, with a contribution' : 'Likely to qualify, with a monthly contribution',
    no: 'Over the limit',
  }[r.verdict];
  const reason: Record<string, string> = {
    gross: `Gross income is above the ${m(r.grossLimit)} limit ${K.per}.`,
    disposable: `Money left after essentials, ${m(r.disposable)}, is above the ${m(r.disposableLimit)} limit ${K.per}.`,
    capital: `Savings and assets ${m(i.capital)} are above the ${m(r.capitalLimit)} limit.`,
    passported: 'Your benefit qualifies you automatically on income; only savings are checked.',
    under: 'Disposable income is under the level where a contribution starts.',
    band: `Contribution of ${m(r.contribution)} a month for as long as the case lasts.`,
    minimum: `The Board’s minimum contribution is ${m(P.legalAid.ie.minAid)} for representation (${m(P.legalAid.ie.minAdvice)} for advice only); it rises with income above that.`,
    loan: 'Civil and family legal aid in New Zealand is a loan: you may have to repay some or all of it.',
    onTable: 'Under the Legal Aid Ontario income limit for your family size.',
    nswTest: 'Under the Legal Aid NSW income limit; the assets test is checked separately.',
  };
  const rows: Array<[string, string] | [string, string, boolean]> = [];
  if (ew && !i.passported) rows.push(['Income before tax', `${m(i.gross)} ${K.per} ${i.gross > r.grossLimit ? '(over ✗)' : '(under ✓)'}`], ['Limit for income before tax', `${m(r.grossLimit)} ${K.per}`]);
  if (ew && !i.passported && r.housingCounted !== undefined && r.housingCounted < i.housing) rows.push(['Rent counted (the most allowed when you live alone)', m(r.housingCounted)]);
  if (ew && !i.passported && i.employed) rows.push(['Allowance for working, taken off', m(P.legalAid.ew.employmentAllowance)]);
  // Prestation ouvrant droit (passported) : le revenu n'est pas testé, pas de ligne « over ✗ » qui contredirait le verdict.
  if (usesNet && !i.passported) rows.push(['Money left after rent, tax and essentials', `${m(r.disposable)} ${K.per} ${r.disposable > r.disposableLimit ? '(over ✗)' : '(under ✓)'}`], ['Limit for money left', `${m(r.disposableLimit)} ${K.per}`]);
  else if (!usesNet) rows.push([c === 'nsw' ? 'Your income' : 'Household gross income', `${m(i.gross)} ${K.per}`], ['Income limit for your household', `${m(r.grossLimit)} ${K.per}`]);
  if (r.capitalLimit) rows.push(['Savings limit', m(r.capitalLimit)]);
  if (r.contribution && ew) rows.push(['Part you would pay each month (contribution)', m(r.contribution), true]);
  // Trame 2026-11-27 (D) : le verdict en gros, le seuil qui le décide en ligne secondaire ; tu tant que les valeurs sont
  // celles de l'exemple (testeurs du tour 12 : « See below » / « fill in above », coches de l'exemple jugées en boucle).
  const ex = !Object.keys(touched).length;
  const seuil: [string, string] = r.reason === 'capital' || r.reason === 'passported' ? ['Savings limit', m(r.capitalLimit ?? 0)]
    : usesNet && r.reason !== 'gross' ? ['Limit for money left', `${m(r.disposableLimit)} ${K.per}`]
    : [ew ? 'Limit for income before tax' : 'Income limit for your household', `${m(r.grossLimit)} ${K.per}`];
  // Ton (D8) : « Over the limit » est un non ; un passage du test d'argent reste « Caution », pas « Yes » : le type d'affaire
  // et le fond restent à juger (« Under the limit is not a yes », Note « checks money only »).
  const texte = `${K.name} legal aid money test: ${verdict}. ${reason[r.reason] ?? ''}`;

  return (
    <Shell id={id} lang="en" exemple={{ touched, suppose: `Example for a single person in ${K.name}` }}
      form={<>
        <SelectField id={`${id}-c`} label="Where your case is" value={c} onChange={changeCountry} options={(Object.keys(C) as Ctry[]).map((x) => ({ value: x, label: `${C[x].name} (${C[x].body})` }))} />
        {ew && <p className="rounded-lg border-l-4 border-navy-700 bg-navy-50 p-3 text-sm text-navy-900"><strong>First, the type of case.</strong> In England and Wales, legal aid rarely pays for a divorce, a debt, a money claim or a work dispute. <strong>But if your husband, wife or partner has abused you</strong> (hit, threatened, or controlled your money), or a child is at risk, you may get it, divorce included. It also covers losing your home and crime. If that is you, fill this in to check the money test. <a href="/en/legal-aid-family-law/" className="font-semibold underline">Legal aid for divorce and children →</a><br /><strong>No abuse?</strong> Legal aid will almost never pay for a divorce. What can help you is Help with Fees, which can cut the court fee to little or nothing on a low income or Pension Credit (the government’s own form, online or on paper; Citizens Advice can help you fill it in): <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="font-semibold underline">check Help with Fees →</a><br /><strong>On Pension Credit (Guarantee Credit) or Universal Credit?</strong> The income part of the test is skipped: only your savings are checked.</p>}
        {ew && <SelectField id={`${id}-dv`} label="What is it for?" value={v.dv} onChange={(x) => set('dv', x)} options={[{ value: '', label: 'Choose: a divorce, or something else' }, { value: '0', label: 'Something else' }, { value: '1', label: 'A divorce (no violence or control)' }, { value: '2', label: 'A divorce, and my partner hurt, threatened or controlled me' }]} />}
        {!dvx && <>
        <p className="text-sm font-semibold text-navy-900">What you type stays on your phone. Nothing is saved or sent.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Toggle id={`${id}-couple`} label="Do you live with a partner? (Answer No if it is the person you are divorcing or in dispute with)" value={v.couple} onChange={(x) => set('couple', x)} options={[{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }]} />
          <NumberField id={`${id}-kids`} label={ie ? 'Dependants (children or adults)' : 'Children who depend on you'} value={n(v.kids)} onChange={(x) => set('kids', String(x))} max={12} />
        </div>
        <NumberField id={`${id}-gross`} label={`Your money coming in ${K.per}${i.couple ? ', with your partner' : ''}, before tax`} value={n(v.gross)} onChange={(x) => set('gross', String(x))} unit={SYMBOL[K.cur]} max={10_000_000}
          help={ew ? 'Pension, benefits, wages and maintenance you receive. Some benefits are not counted.' : c === 'nsw' ? 'Assessable income before tax, per week.' : 'Before tax, all household earnings and benefits.'} />
        {ew && <Toggle id={`${id}-pass`} label="Do you get Pension Credit (Guarantee Credit), Universal Credit or another benefit based on your income?" help="Not sure? If your Pension Credit letter mentions Guarantee Credit, answer Yes. Also counts: Income Support, income-based Jobseeker’s Allowance or Employment and Support Allowance." value={v.pass} onChange={(x) => set('pass', x)} options={[{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }]} />}
        {usesNet && !i.passported && <>
          {ew && <Toggle id={`${id}-emp`} label="Are you working?" value={v.emp} onChange={(x) => set('emp', x)} options={[{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }]} />}
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField id={`${id}-tax`} label={ew ? 'Tax taken off each month (0 if you pay none or don’t know)' : 'Income tax, PRSI and USC taken off'} value={n(v.tax)} onChange={(x) => set('tax', String(x))} unit={SYMBOL[K.cur]} max={1_000_000} />
            <NumberField id={`${id}-housing`} label="Rent or mortgage" value={n(v.housing)} onChange={(x) => set('housing', String(x))} unit={SYMBOL[K.cur]} max={1_000_000}
              help={ew ? `If you live alone with no children, we count at most ${m(P.legalAid.ew.housingCapSingle)}.` : `Counted up to ${m(P.legalAid.ie.housingCap)} a year.`} />
          </div>
          <NumberField id={`${id}-care`} label="Childcare you pay" value={n(v.care)} onChange={(x) => set('care', String(x))} unit={SYMBOL[K.cur]} max={1_000_000} />
        </>}
        {c !== 'nz' && <NumberField id={`${id}-cap`} label="Savings and other things of value (not your home)" value={n(v.cap)} onChange={(x) => set('cap', String(x))} unit={SYMBOL[K.cur]} max={100_000_000}
          help={ew ? 'Savings, shares, a second property. Your own home usually does not count, nor what the case is about.' : 'Not your family home.'} />}
        </>}
      </>}
      result={dvx ? <>
        <Head label="Divorce with no abuse" value="Legal aid: very unlikely" sub="But the £628 court fee can drop to £0 with Help with Fees (Pension Credit or a low income)." rappel="Help with Fees instead" />
        <a href="https://www.gov.uk/get-help-with-court-fees" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: check Help with Fees (GOV.UK) →</a>
        <a href="/en/divorce-cost/" className="mt-2 block text-center text-sm font-semibold text-accent-700 underline">See the full cost of a divorce →</a>
      </> : <>
        <Head label={ex ? `${K.body}: money test` : seuil[0]} value={seuil[1]} verdict reponse={verdict} ton={r.verdict === 'no' ? 'defavorable' : 'attention'} rappel={r.verdict === 'no' ? 'Over the limit' : 'Likely to qualify'} />
        {!ex && <><p className="mt-2 text-sm font-semibold text-navy-900" data-raison>{reason[r.reason]}</p>
        <Rows rows={rows} /></>}
        {ew && Object.keys(touched).length > 0 && r.verdict !== 'no' ? <a href="https://find-legal-advice.justice.gov.uk/" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: find a legal aid solicitor near you (GOV.UK) →</a>
          : <a href="https://www.citizensadvice.org.uk/" target="_blank" rel="nofollow noopener" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-accent-700 px-4 py-2 text-center font-semibold text-white no-underline hover:bg-accent-800">Next step: free advice from Citizens Advice →</a>}
        {!ex && ew && r.verdict !== 'no' && <p className="mt-2 text-sm font-semibold text-navy-900">Under the limit is not a yes: for a divorce without abuse, legal aid still won’t usually pay. Help with Fees can cover the court fee.</p>}
        <Note>This checks money only. Legal aid also depends on the type of case and on whether the case is strong enough, which only the legal aid body decides.{methodHref && <> <a href={methodHref} className="underline">How the test works</a>.</>}</Note>
        <Actions text={texte} />
      </>} />
  );
}
