import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'no-win-no-fee-work-solicitors', group: 'nwnf', order: 3, tool: 'nwnf', outil: { regime: 'ew_dba_emp', damages: 18000, regimes: 'ew_dba_emp,ew_pi,ew_dba_pi,ie,ca_on,au' },
  related: ['employment-tribunal', 'employment-tribunal-claim', 'no-win-no-fee-solicitors', 'acas-early-conciliation'],
  sources: ['dba7', 'dba4', 'cfa2013', 'sra', 'etGov', 'ieUda7', 'onReg563'],
  en: {
    slug: 'no-win-no-fee-work-solicitors', nav: 'No win no fee for work claims', card: 'Employment claims and accidents at work on no win no fee: the 35% and 25% caps.',
    title: 'No Win No Fee Work Solicitors 2026: Tribunal and Injury Caps',
    description: 'No win no fee for work: the 35% cap on employment tribunal claims, the 25% cap for accidents at work, VAT, union-backed claims and how to check a quote first.',
    h1: 'No win no fee solicitors for work claims',
    intro: 'No win no fee work solicitors follow different caps for a dismissal claim and an accident at work: choose yours, enter the amount and the percentage, and see what you keep.',
    resume: (h) => {
      const r = h.M.nwnf({ regime: 'ew_dba_emp', damages: 18000, futureLoss: 0, askPct: 35, extras: 0, legalCosts: 0 });
      return `A work problem can lead to two very different no win no fee claims. An employment claim, such as unfair dismissal, discrimination or unpaid wages, goes to the employment tribunal, where each side normally pays its own legal costs. Solicitors therefore use a damages-based agreement, taking a percentage of what you recover. In England and Wales that percentage is capped by the Damages-Based Agreements Regulations 2013 at ${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)}, VAT included: on a settlement of ${h.m(18000, 'GBP')}, no more than ${h.m(r.cap, 'GBP')}, leaving you at least ${h.m(r.keep, 'GBP')}. An accident or illness caused by work is a personal injury claim in the courts, where the deduction is capped at ${h.pct(h.P.nwnf.regimes.ew_pi.capPct)} of damages for pain and past losses and the employer’s insurer usually pays most legal costs. If you are in a trade union, check first: many unions fund both kinds of claim for members and take little or nothing from the award.`;
    },
    faqs: (h) => [
      { q: 'Do employment tribunals charge a fee?', open: true, a: 'Not at present. Fees were abolished in 2017 after the Supreme Court found them unlawful, so bringing a claim costs nothing in court fees. The main costs are your time and any lawyer. The tribunal rarely orders the losing side to pay the other’s legal costs, which is why lawyers rely on a share of the award.' },
      { q: 'Is the 35% cap before or after VAT?', a: `The cap includes VAT. A solicitor charging ${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)} cannot add VAT on top: the whole payment, tax included, must stay within the cap. That matters because a quote of 30% plus VAT is in fact 36% of your award, over the limit for employment claims.` },
      { q: 'Does the percentage apply to my notice pay and holiday pay too?', a: 'Usually yes: the agreement applies to the sums you recover in the claim, which can include notice pay, holiday pay and compensation for injury to feelings. Read the definition of “sums recovered” in your agreement, and ask whether a settlement reached through Acas before any claim is issued is covered.' },
      { q: 'Should I take a settlement agreement instead?', a: 'Many employment disputes end with a settlement agreement, which must be signed after independent legal advice. Employers usually pay a contribution towards that advice, often enough to cover it entirely. No percentage should then be taken from your settlement; if a firm asks for one, compare with others.' },
      { q: 'What if I am injured at work in Ireland?', a: `Most workplace injury claims must first go to the Injuries Resolution Board, which costs ${h.m(h.P.limits.irbOnline, 'EUR')} online. Irish solicitors cannot charge a percentage of damages, so you pay their professional fees, which the insurer usually covers if you succeed. Unfair dismissal claims go to the Workplace Relations Commission without a fee.` },
    ],
    body: (h) => `
<h2>Employment claim or injury claim?</h2>
${h.table(['', 'Employment claim', 'Injury at work'], [
  ['Where', 'Employment tribunal', 'County Court or High Court'],
  ['Court fee', 'None', 'Issue fee, usually recovered if you win'],
  ['Who pays legal costs if you win', 'Each side, as a rule', 'Mostly the employer’s insurer'],
  ['Usual agreement', 'Damages-based agreement', 'Conditional fee agreement'],
  ['Legal cap on deduction', `${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)} of sums recovered, VAT included`, `${h.pct(h.P.nwnf.regimes.ew_pi.capPct)} of damages for pain and past losses`],
  ['Time limit', `${h.P.work.timeLimit.monthsNew} months less one day (from ${h.date(h.P.work.timeLimit.sixMonthsFrom)})`, `${h.P.limitation.ukPiYears} years`],
], 'England and Wales', ['l', 'l', 'l'])}

<h2>What the award might be</h2>
<p>An unfair dismissal award has a basic award, based on age, service and weekly pay, and a compensatory award for lost earnings, capped today. The ${h.a('employment-tribunal', 'employment tribunal page')} works it out. Knowing a realistic figure is the best way to judge whether a percentage is fair: 35% of a small award may not be worth giving up when you could run a simple wages claim yourself.</p>

<h2>Alternatives to no win no fee work solicitors</h2>
<ul>
<li><strong>Trade union legal schemes</strong> for members, often for both employment and injury claims.</li>
<li><strong>Legal expenses insurance</strong> attached to home or car insurance; check your policy before signing anything else.</li>
<li><strong>Acas early conciliation</strong>, which is free and required before most claims: see ${h.a('acas-early-conciliation', 'Acas early conciliation')}.</li>
<li><strong>Fixed-fee advice</strong> to check a settlement offer, often paid by the employer.</li>
</ul>
<p>Time is short in employment claims: check your deadline with the ${h.a('employment-tribunal-claim', 'employment tribunal claim calculator')} before you spend weeks comparing lawyers.</p>
`,
  },
});
