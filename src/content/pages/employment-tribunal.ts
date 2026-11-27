import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'employment-tribunal', group: 'work', order: 1, tool: 'award',
  related: ['employment-tribunal-claim', 'acas-early-conciliation', 'no-win-no-fee-work-solicitors', 'legal-aid'],
  sources: ['etGov', 'si2026310', 'eraTimeline', 'dismissal', 'ieWra41', 'ieUda7', 'fwUd', 'fwAwr', 'nzPg', 'nzEra'],
  en: {
    slug: 'employment-tribunal', nav: 'Unfair dismissal award', card: 'What an employment tribunal can award for unfair dismissal, with today’s caps.',
    title: 'Employment Tribunal 2026: Unfair Dismissal Award and Costs',
    description: 'Employment tribunal: what an unfair dismissal claim costs and what it can win, the basic and compensatory awards, the caps in force and the 2027 changes.',
    h1: 'Employment tribunal: what an unfair dismissal claim can win',
    intro: 'What could the employment tribunal award you? Enter your age, years of service, weekly pay and the earnings you have lost: you get the basic award, the compensatory award and the cap that applies.',
    resume: (h) => {
      const W = h.P.work.awards;
      const r = h.M.unfairAward(45, 6, 650, 15000, W.from);
      return `An employment tribunal claim costs nothing to file in Great Britain, and each side normally pays its own legal costs, so the real question is what you could win. For unfair dismissal the tribunal makes two awards. The basic award counts complete years of service, up to ${W.maxYears}, at half a week’s pay for each year under age 22, one week from 22 to 40 and one and a half weeks from 41, with a week’s pay capped at ${h.m(W.weekCap, 'GBP')} from ${h.date(W.from)}. The compensatory award covers lost earnings and benefits, capped today at the lower of ${h.m(W.compCap, 'GBP')} and 52 weeks’ gross pay. <!--ex-->A 45-year-old with 6 years’ service on ${h.m(650, 'GBP')} a week would get a basic award of ${h.m(r.basic, 'GBP')}.<!--/ex--> The government has announced that, for dismissals from ${h.date(W.uncappedFrom)}, the compensatory cap will be removed and the qualifying period cut from ${W.qualifyingYears} years to 6 months, subject to Parliament. Awards are reduced if you contributed to the dismissal or did not look for work.`;
    },
    faqs: (h) => [
      { q: 'How much does it cost to go to an employment tribunal?', open: true, a: 'There is no fee to make a claim or for a hearing in Great Britain. Your costs are your time, any lawyer and travel. The tribunal can order a party who has behaved unreasonably or brought a hopeless claim to pay costs, but that is the exception. Many claimants use a union, legal expenses insurance or a no win no fee agreement.' },
      { q: 'Do I need two years’ service to claim unfair dismissal?', a: `For ordinary unfair dismissal, yes, today: ${h.P.work.awards.qualifyingYears} years. The government has announced a 6-month qualifying period for dismissals from ${h.date(h.P.work.awards.qualifyingNewFrom)}. Dismissal for an automatically unfair reason, such as whistleblowing, pregnancy or asserting a statutory right, needs no qualifying service, and discrimination claims never require any.` },
      { q: 'Is there a cap on discrimination awards?', a: 'No. Compensation for discrimination, including injury to feelings, has no statutory cap, which is one reason claims are often brought together with unfair dismissal. Injury to feelings awards follow bands set by the Court of Appeal and updated each year by Presidential Guidance.' },
      { q: 'What can reduce my award?', a: 'The tribunal can cut the award if your own conduct contributed to the dismissal, if you would have been fairly dismissed anyway (a Polkey reduction), or if you failed to look for a new job. It can raise or cut it by up to 25% where the employer or employee unreasonably failed to follow the Acas Code of Practice on disciplinary and grievance procedures.' },
      { q: 'What can I get for unfair dismissal in Ireland, Australia or New Zealand?', a: `In Ireland the Workplace Relations Commission can award up to ${h.P.work.ie.maxWeeks} weeks’ pay. In Australia the Fair Work Commission caps compensation at half the high income threshold, ${h.m(h.P.work.au.cap, 'AUD')} from ${h.date(h.P.work.au.from)}, and you must apply within ${h.P.work.au.days} days. In New Zealand a personal grievance must be raised within ${h.P.work.nz.graceDays} days.` },
    ],
    body: (h) => {
      const W = h.P.work.awards;
      const rows = [[22, 3, 400], [35, 8, 600], [50, 12, 900], [60, 25, 700]].map(([a, y, w]) => {
        const r = h.M.unfairAward(a, y, w, 0, W.from);
        return [String(a), String(y), h.m(w, 'GBP'), h.m(r.basic, 'GBP')];
      });
      return `
<h2>Basic award examples</h2>
${h.table(['Age', 'Years of service', 'Gross weekly pay', 'Basic award'], rows, `Week’s pay capped at ${h.m(W.weekCap, 'GBP')}; at most ${W.maxYears} years count`, ['r', 'r', 'r', 'r'])}
<p>The caps rise each April with inflation. Before ${h.date(W.from)} they were ${h.m(W.prevWeekCap, 'GBP')} for a week’s pay and ${h.m(W.prevCompCap, 'GBP')} for the compensatory award; the calculator uses the cap in force on the date of dismissal you enter.</p>

<h2>The compensatory award</h2>
<p>It puts you back, as far as money can, where you would have been: lost pay from dismissal to hearing, a realistic estimate of future loss until you find a similar job, lost pension contributions and benefits, and an amount for loss of statutory rights. Money you earn in a new job is deducted. Today it is capped at the lower of ${h.m(W.compCap, 'GBP')} and 52 weeks’ gross pay; for dismissals from ${h.date(W.uncappedFrom)} the announced change removes the cap.</p>

<h2>Employment tribunal costs</h2>
<p>Bringing the claim is free, but preparing it takes time: a witness statement, a bundle of documents, a schedule of loss. A lawyer acting on a damages-based agreement can take up to ${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)} of what you recover: see ${h.a('no-win-no-fee-work-solicitors', 'no win no fee for work claims')}.</p>

${h.repli('Ireland, Australia or New Zealand: in brief', `<ul>
<li><strong>Ireland:</strong> complaint to the Workplace Relations Commission within ${h.P.work.ie.monthsLimit} months (up to ${h.P.work.ie.monthsExtended} for reasonable cause); appeal to the Labour Court within ${h.P.work.ie.appealDays} days; no fee.</li>
<li><strong>Australia:</strong> unfair dismissal application to the Fair Work Commission within ${h.P.work.au.days} days, for employees earning under ${h.m(h.P.work.au.highIncome, 'AUD')} or covered by an award or agreement.</li>
<li><strong>New Zealand:</strong> personal grievance raised with the employer within ${h.P.work.nz.graceDays} days; an application to the Employment Relations Authority costs ${h.m(h.P.work.nz.eraFee, 'NZD', 2)}.</li>
</ul>`)}
<p>Before any of this, check your deadline: ${h.a('employment-tribunal-claim', 'employment tribunal claim')} and ${h.a('acas-early-conciliation', 'Acas early conciliation')}.</p>
`;
    },
  },
});
