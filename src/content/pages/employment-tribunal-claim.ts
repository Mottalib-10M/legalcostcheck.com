import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'employment-tribunal-claim', group: 'work', order: 2, tool: 'deadline', outil: { ec: false },
  related: ['acas-early-conciliation', 'employment-tribunal', 'no-win-no-fee-work-solicitors', 'small-claims-court-fees'],
  sources: ['etGov', 'acasLimits', 'eraTimeline', 'acasEc', 'dismissal'],
  en: {
    slug: 'employment-tribunal-claim', nav: 'Tribunal claim deadline', card: 'The last day to file an ET1, with the new six-month limit and Acas.',
    title: 'Employment Tribunal Claim 2026: ET1 Deadline, 6-Month Rule',
    description: 'Make an employment tribunal claim on time: the six-month limit since October 2026, how Acas early conciliation extends it, the ET1 form and what comes after.',
    h1: 'Employment tribunal claim: your last day to file',
    intro: 'Lost your job? Enter the date you were dismissed and how long you worked there: you see whether you can claim and the last day to send your claim form (the ET1) to the employment tribunal, which is free. Works for England, Wales and Scotland.',
    resume: (h) => {
      const T = h.P.work.timeLimit;
      const ex = h.M.etDeadline(T.sixMonthsFrom);
      return `An employment tribunal claim in England, Wales or Scotland is made on form ET1, online or by post, and it must arrive in time: the tribunal can refuse a late claim even if it is strong. For most claims, including unfair dismissal and discrimination, the time limit is now ${T.monthsNew} months less one day where the dismissal or act complained of happened on or after ${h.date(T.sixMonthsFrom)} (it was ${T.monthsOld} months before, a change made by the Employment Rights Act). A dismissal on ${h.date(T.sixMonthsFrom)} must therefore be claimed by ${h.date(ex.primary)}, before any extension. Before filing, most claimants must notify Acas and go through early conciliation, which pauses the clock while it lasts, up to ${T.ecMaxWeeks} weeks. The ET1 needs the Acas certificate number, the employer’s correct legal name and address, and a short account of what happened. There is no fee to file. After filing, the employer has 28 days to reply on form ET3.`;
    },
    faqs: (h) => [
      { q: 'Can the tribunal accept a late claim?', open: true, a: 'Sometimes, but do not count on it. For unfair dismissal, a late claim is accepted only if it was not reasonably practicable to file in time and you filed within a reasonable period after that, a strict test. For discrimination the tribunal can extend time when it is just and equitable, a wider test, but it still needs a good explanation.' },
      { q: 'What is the employer’s correct name for the ET1?', a: 'Use the legal name of the company or organisation that employed you, from your contract, payslips or Companies House, not a trading name. A wrong name can mean the claim is rejected or delayed, and the Acas certificate must name the same respondent. If in doubt, name the company and an individual manager only where the claim is also against them personally.' },
      { q: 'Which claims have a different time limit?', a: 'Redundancy pay claims have six months from the date of termination, and equal pay claims six months from the end of the employment. Some claims depend on a series of deductions or acts, where time runs from the last one. The calculator covers the standard limit; check the Acas guidance for your type of claim.' },
      { q: 'Do I have to use a lawyer to file an ET1?', a: 'No. The online form is designed for claimants acting alone, and most do. Keep your account short and factual, in date order, and list each type of claim you are bringing. A lawyer, union or advice centre can review it before you send it; that is often worth an hour of advice.' },
      { q: 'What happens after I file the ET1?', a: 'The tribunal sends the claim to the employer, who has 28 days to reply on an ET3. The tribunal then sets a timetable: exchange of documents, witness statements, sometimes a preliminary hearing, then the final hearing. Acas remains available to help settle at any point, even after the claim is filed.' },
    ],
    body: (h) => {
      const T = h.P.work.timeLimit;
      const ex = ['2026-09-30', '2026-10-01', '2026-12-15'].map((d) => { const r = h.M.etDeadline(d); return [`Dismissed on ${h.date(d)}`, `${r.months} months less one day`, h.date(r.primary)]; });
      return `
<h2>The time limit, before and after October 2026</h2>
${h.table(['If dismissed on', 'Time limit', 'Basic deadline (Acas adds time on top)'], ex, 'Standard time limit, England, Wales and Scotland', ['l', 'l', 'r'])}
<p>The change applies by date of the event, not date of filing: a dismissal the day before ${h.date(T.sixMonthsFrom)} keeps the old ${T.monthsOld}-month limit. Early conciliation then adds the paused days, as shown in the calculator and on the ${h.a('acas-early-conciliation', 'Acas early conciliation page')}.</p>

<h2>Filing an employment tribunal claim (ET1), step by step</h2>
<ol>
<li><strong>Notify Acas</strong> and get your early conciliation certificate number (it starts with R).</li>
<li><strong>Gather</strong> your contract, payslips, dismissal letter, emails and a timeline of dates.</li>
<li><strong>Fill in the ET1</strong> on GOV.UK: your details, the employer’s legal name, the type of claim, what happened, and what you want (compensation, reinstatement).</li>
<li><strong>Submit</strong> and keep the confirmation. Online, the claim arrives the moment you send it; by post, allow time for delivery.</li>
</ol>

<h2>What it costs</h2>
<p>Nothing to file or for the hearing. What a claim can win is on the ${h.a('employment-tribunal', 'employment tribunal page')}; how much a no win no fee lawyer could take from it, on ${h.a('no-win-no-fee-work-solicitors', 'no win no fee for work claims')}.</p>

${h.repli('Northern Ireland, Ireland, Australia or New Zealand', `<p>Northern Ireland has its own industrial tribunals and Labour Relations Agency conciliation, with separate rules. In Ireland, complaints go to the Workplace Relations Commission within ${h.P.work.ie.monthsLimit} months. In Australia, an unfair dismissal application must reach the Fair Work Commission within ${h.P.work.au.days} days. In New Zealand, a personal grievance must be raised with the employer within ${h.P.work.nz.graceDays} days.</p>`)}
`;
    },
  },
});
