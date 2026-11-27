import { defineGuide } from '../../lib/guide-types';
import type { Grade } from '../../lib/engine/fees';

export default defineGuide({
  id: 'solicitor-costs', group: 'lawyers', order: 2, tool: 'rates',
  related: ['lawyer-fees', 'no-win-no-fee-solicitors', 'divorce-cost', 'court-fees'],
  sources: ['ghr', 'vatUk', 'sra', 'cpr27'],
  en: {
    slug: 'solicitor-costs', nav: 'Solicitor costs', card: 'Solicitors’ guideline hourly rates by grade and area, with VAT.',
    title: 'Solicitor Costs 2026: Guideline Hourly Rates in England',
    description: 'Solicitor costs in England and Wales: 2026 guideline hourly rates by grade and area, VAT, how a bill is built, and what you can recover from the other side.',
    h1: 'Solicitor costs: hourly rates and what a job adds up to',
    intro: 'Choose where the solicitor is and who does the work, enter the hours: you get the cost at the court guideline rate, with VAT and disbursements.',
    resume: (h) => {
      const g = h.P.rates.ghr;
      const b = h.M.bill(10, h.M.ghr('National 2', 'B'), 0, 'uk');
      return `Solicitors in England and Wales set their own prices, but the guideline hourly rates published by the courts give a reliable reference point. They are the rates judges start from when one party is ordered to pay another’s costs, and many firms charge close to them. From ${h.date(h.P.rates.from)}, a solicitor with more than eight years’ experience (grade A) is set at ${h.m(g.A[0], 'GBP')} an hour for heavy commercial work in central London and ${h.m(g.A[4], 'GBP')} in most of the country outside the big cities; a trainee or paralegal (grade D) at ${h.m(g.D[4], 'GBP')} to ${h.m(g.D[0], 'GBP')}. VAT at ${h.pct(h.P.tax.uk.rate)} is added to the fees. <!--ex-->Ten hours by a grade B solicitor outside London therefore come to ${h.m(b.total, 'GBP')} with VAT, before disbursements such as court fees or expert reports.<!--/ex--> A solicitor must tell you at the start how you will be charged and give the best possible estimate of the total cost, and update it if it changes.`;
    },
    faqs: (h) => [
      { q: 'How much does a solicitor cost per hour in the UK?', open: true, a: `In England and Wales, the court guideline rates run from ${h.m(h.P.rates.ghr.D[4], 'GBP')} an hour for a trainee outside London to ${h.m(h.P.rates.ghr.A[0], 'GBP')} for a senior solicitor on heavy City work, plus VAT. High-street firms often charge in the lower half of that range; large City firms charge well above the guideline. Scotland and Northern Ireland have no equivalent published guideline.` },
      { q: 'Are fixed fees better than hourly rates?', a: 'For well-defined jobs such as a will, an uncontested divorce, a consent order, conveyancing or a letter before action, a fixed fee gives certainty and is usually cheaper. For disputes, where the work depends on the other side, hourly rates are common; ask for a cap or for staged estimates so the bill cannot run away.' },
      { q: 'Will the other side pay my solicitor if I win?', a: 'Often, but not in full. A winning party usually recovers a reasonable part of its costs, assessed by the court as reasonable and proportionate, which is often noticeably less than it actually paid. On the small claims track almost nothing is recoverable. Many lower-value claims are under fixed recoverable costs, which set the sum regardless of the rate.' },
      { q: 'What should a client care letter include?', a: 'Who will do the work and their grade, the hourly rate or fixed fee, an estimate of the total cost and of disbursements, how often you will be billed, and how to complain. Solicitors regulated by the SRA must publish prices for certain services on their websites, such as residential conveyancing, debt recovery and some employment tribunal claims.' },
      { q: 'Can I challenge a solicitor’s bill?', a: 'Yes. First, complain to the firm using its complaints procedure. If that fails, the Legal Ombudsman can look at poor service, usually within a year of the problem. You can also ask the court to assess the bill under the Solicitors Act 1974, normally within one month of receiving it for an automatic right.' },
    ],
    body: (h) => {
      const B = h.P.rates.bands;
      const G: Grade[] = ['A', 'B', 'C', 'D'];
      return `
<h2>Guideline hourly rates</h2>
${h.table(['Grade', ...B], G.map((g) => [g, ...B.map((_, i) => h.m(h.P.rates.ghr[g][i], 'GBP'))]), `Guideline hourly rates from ${h.date(h.P.rates.from)}, excluding VAT`, ['l', 'r', 'r', 'r', 'r', 'r'])}
<p>Grade A covers solicitors and chartered legal executives with over eight years’ experience; grade B, over four years; grade C, other solicitors and legal executives; grade D, trainees, paralegals and other fee earners. London 1 applies to very heavy commercial and corporate work by central London firms. National 1 covers a list of cities and areas such as Birmingham, Bristol, Cambridge, Leeds, Liverpool and Manchester; National 2, the rest of England and Wales.</p>

<h2>How solicitor costs are built into a bill</h2>
<ol>
<li><strong>Time</strong>: work recorded in units, usually six minutes, by each fee earner at their rate.</li>
<li><strong>VAT</strong>: ${h.pct(h.P.tax.uk.rate)} on the fees.</li>
<li><strong>Disbursements</strong>: court fees, experts, counsel, searches, paid on your behalf. Some carry VAT, others not.</li>
</ol>
<p>Ask who will do the work: a grade D paralegal doing routine tasks costs a fraction of a partner. A well-run file uses the cheapest grade that can do each task properly.</p>

<h2>Keeping the bill down</h2>
<ul>
<li>Organise your documents and send a clear timeline before the first meeting.</li>
<li>Group your questions into one email rather than several calls.</li>
<li>Ask for a fixed fee or a cap for each stage.</li>
<li>Check whether ${h.a('legal-aid', 'legal aid')} or a ${h.a('no-win-no-fee-solicitors', 'no win no fee')} agreement applies to your case.</li>
</ul>
<p>Quotes in other countries, with their sales taxes, can be checked on ${h.a('lawyer-fees', 'lawyer fees')}.</p>
`;
    },
  },
});
