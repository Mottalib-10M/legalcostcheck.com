import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'acas-early-conciliation', group: 'work', order: 3, tool: 'deadline', outil: { ec: true },
  related: ['employment-tribunal-claim', 'employment-tribunal', 'no-win-no-fee-work-solicitors', 'legal-aid'],
  sources: ['acasEc', 'acasLimits', 'etGov', 'eraTimeline'],
  en: {
    slug: 'acas-early-conciliation', nav: 'Acas early conciliation', card: 'How early conciliation pauses the tribunal deadline, with Day A and Day B.',
    title: 'Acas Early Conciliation 2026: How It Extends Your Deadline',
    description: 'Acas early conciliation explained: free, up to 12 weeks, it pauses the employment tribunal time limit between Day A and Day B, then adds a month after it.',
    h1: 'Acas early conciliation and your tribunal deadline',
    intro: 'Acas early conciliation pauses your deadline. Enter the date of the event, the day you contacted Acas and the date on your Acas certificate: you see exactly how far your deadline moves.',
    resume: (h) => {
      const T = h.P.work.timeLimit;
      const r = h.M.etDeadline('2026-10-15', '2027-04-05', '2027-04-10');
      return `Acas early conciliation is a free service that you must normally use before making an employment tribunal claim. You notify Acas online or by phone; that date is Day A. A conciliator contacts you and your employer to see whether the dispute can be settled without a hearing. Conciliation can now last up to ${T.ecMaxWeeks} weeks. When it ends, with or without a settlement, Acas issues a certificate; that date is Day B. The tribunal time limit stops running from the day after Day A until Day B, and if the original deadline would fall within a month after Day B, you get until one month after Day B instead. For a dismissal on ${h.date('2026-10-15')}, with Day A on ${h.date('2027-04-05')} and Day B on ${h.date('2027-04-10')}, the last day to file becomes ${h.date(r.final)}. The pause only helps if you contact Acas before the original deadline has passed. Settlements reached through Acas are binding and usually recorded on form COT3.`;
    },
    faqs: (h) => [
      { q: 'Is Acas early conciliation compulsory?', open: true, a: 'For most claims, yes: the tribunal will reject an ET1 that does not give an Acas certificate number, unless an exemption applies, for example when another person in the same claim already has one or the claim is only for interim relief. You do not have to settle; you only have to notify Acas and let the process run or end it.' },
      { q: 'Does early conciliation cost anything?', a: 'No. Acas is publicly funded and impartial: it does not take sides or charge either party. You can still use a lawyer or union representative alongside it if you want advice on an offer. Any settlement it records is binding on both sides once agreed.' },
      { q: 'Can I end early conciliation before the 12 weeks?', a: 'Yes. You can tell the conciliator at any time that you do not want to continue, and the certificate is then issued. That date is Day B. Ending early can make sense if the employer refuses to engage, but remember that the one-month rule then runs from that earlier date.' },
      { q: 'What if my deadline passed before I contacted Acas?', a: 'Then conciliation does not extend it: the clock cannot be paused once it has run out. You would have to ask the tribunal to accept a late claim, which is difficult for unfair dismissal. This is the most common and most costly mistake in employment claims, so contact Acas as soon as you are dismissed.' },
      { q: 'Can I contact Acas while I am still employed?', a: 'Yes. Conciliation is available for disputes during employment, for example about pay or discrimination, as well as after dismissal. For a series of acts, the time limit runs from the last one, so it is worth notifying Acas early rather than waiting for things to get worse.' },
    ],
    body: (h) => {
      const T = h.P.work.timeLimit;
      const a = h.M.etDeadline('2026-10-15', '2027-04-05', '2027-04-10');
      const b = h.M.etDeadline('2026-10-15', '2026-11-01', '2026-11-20');
      return `
<h2>Two examples of the extension</h2>
${h.table(['Event', 'Contacted Acas (Day A)', 'Certificate date (Day B)', 'Days paused', 'Rule applied', 'Last day to file'], [
  [h.date('2026-10-15'), h.date('2026-11-01'), h.date('2026-11-20'), String(b.paused), b.oneMonthRule ? 'One month after Day B' : 'Limit + paused days', h.date(b.final)],
  [h.date('2026-10-15'), h.date('2027-04-05'), h.date('2027-04-10'), String(a.paused), a.oneMonthRule ? 'One month after Day B' : 'Limit + paused days', h.date(a.final)],
], `Standard ${T.monthsNew}-month limit for events from ${h.date(T.sixMonthsFrom)}`, ['l', 'l', 'l', 'r', 'l', 'r'])}
<p>The first example contacts Acas early: the paused days are simply added to the limit. The second contacts Acas near the deadline, so the one-month rule gives extra time after the certificate.</p>

<h2>How Acas early conciliation runs</h2>
<ol>
<li><strong>Notify Acas</strong> with your and your employer’s details. Day A is the date Acas receives it.</li>
<li><strong>The conciliator calls you</strong> to understand the dispute and what you want, then contacts the employer if you agree.</li>
<li><strong>Offers go back and forth</strong> through the conciliator. Nothing said is shown to the tribunal later.</li>
<li><strong>It ends</strong> with a settlement (COT3) or a certificate. Day B is the date of the certificate, which you will need for the ET1.</li>
</ol>
<p>The maximum length rose from six weeks to ${T.ecMaxWeeks} weeks, giving more time to settle. A longer conciliation pushes your deadline further, but only if you started it in time.</p>

<h2>Next steps</h2>
<p>No settlement? File the claim before the date the calculator shows: see ${h.a('employment-tribunal-claim', 'making an employment tribunal claim')}. To judge an offer, compare it with what the tribunal could award on the ${h.a('employment-tribunal', 'employment tribunal page')}.</p>
`;
    },
  },
});
