import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'no-win-no-fee-medical-negligence', group: 'nwnf', order: 2, tool: 'nwnf', outil: { regime: 'ew_pi', damages: 60000, future: 25000, regimes: 'ew_pi,ew_dba_pi,ie,ca_on,au' },
  related: ['no-win-no-fee-solicitors', 'solicitor-costs', 'legal-aid', 'lawyer-fees'],
  sources: ['cfa2013', 'dba4', 'lim1980', 'nhsRes', 'ieLim', 'ie149', 'ieIrb', 'onReg563', 'qldLpa'],
  en: {
    slug: 'no-win-no-fee-medical-negligence', nav: 'Medical negligence', card: 'Clinical negligence claims on no win no fee: the cap, future losses and time limits.',
    title: 'No Win No Fee Medical Negligence 2026: Caps and Time Limits',
    description: 'No win no fee medical negligence: the 25% cap on damages for pain and past losses, why future care costs are protected, the time limit, and Ireland and Canada.',
    h1: 'No win no fee medical negligence: what the lawyer can take',
    intro: 'No win no fee medical negligence claims often include large future costs: enter yours separately to see the protected part and what the success fee can really reach.',
    resume: (h) => {
      const r = h.M.nwnf({ regime: 'ew_pi', damages: 60000, futureLoss: 25000, askPct: 25, extras: 0, legalCosts: 0 });
      return `Medical negligence claims are usually brought on a no win no fee basis because they are expensive to investigate: independent experts must report on whether the care fell below a reasonable standard and whether that caused the harm. In England and Wales, the success fee taken from your compensation is capped at ${h.pct(h.P.nwnf.regimes.ew_pi.capPct)} of damages for pain, suffering and losses up to the date of settlement; damages for future care, future lost earnings and other future losses are excluded from the calculation. On an award of ${h.m(60000, 'GBP')} including ${h.m(25000, 'GBP')} of future losses, the deduction cannot exceed ${h.m(r.cap, 'GBP')}, so you keep at least ${h.m(r.keep, 'GBP')} before any insurance premium. Claims against the NHS in England are handled by NHS Resolution. The time limit is normally ${h.P.limitation.ukPiYears} years from the injury or from when you knew of it. In Ireland it is ${h.P.limitation.ieYears} years, and no percentage of damages may be charged.`;
    },
    faqs: (h) => [
      { q: 'How long do I have to make a medical negligence claim?', open: true, a: `In England and Wales, ${h.P.limitation.ukPiYears} years from the date of the negligence or from the date you first knew you had suffered a significant injury caused by it. For a child the clock starts at 18, and for someone who lacks mental capacity it may not run at all. In Ireland the limit is ${h.P.limitation.ieYears} years from the date of knowledge. Start early: experts take months.` },
      { q: 'Why are future losses protected from the success fee?', a: 'Because that money is meant to pay for care, equipment and lost income for years to come. Taking a share of it would leave the injured person short. The 2013 reforms in England and Wales therefore apply the 25% cap only to damages for pain and suffering and past losses, leaving future losses untouched.' },
      { q: 'Will I have to pay for expert reports if I lose?', a: 'Under most no win no fee agreements, no: the firm or an insurance policy covers them. Check the agreement, because some firms ask for a contribution if you end the case against their advice. In clinical negligence cases in England and Wales, part of the premium for expert report insurance can be recovered from the defendant.' },
      { q: 'Can I complain to the NHS and claim at the same time?', a: 'Yes. A complaint can produce an explanation and an apology, but not compensation. A claim seeks compensation through NHS Resolution or the trust. Many people complain first; it does not stop the time limit running, so keep an eye on the limitation date.' },
      { q: 'How is medical negligence funded in Canada and Australia?', a: 'In Ontario, lawyers can act on a contingency fee set in a written agreement, with no fixed maximum percentage but never more than you recover. In Queensland a percentage of damages is banned; lawyers may add an uplift of up to a quarter of their legal costs if you win. In both, ask for the expected total in writing.' },
    ],
    body: (h) => {
      const a = h.M.nwnf({ regime: 'ew_pi', damages: 60000, futureLoss: 0, askPct: 25, extras: 0, legalCosts: 0 });
      const b = h.M.nwnf({ regime: 'ew_pi', damages: 60000, futureLoss: 40000, askPct: 25, extras: 0, legalCosts: 0 });
      return `
<h2>Same award, different deduction</h2>
<p>The split between past and future losses changes what can be deducted. Two awards of ${h.m(60000, 'GBP')} with a 25% agreement:</p>
${h.table(['Award', 'Future losses', 'Maximum deduction', 'You keep at least'], [
  [h.m(60000, 'GBP'), h.m(0, 'GBP'), h.m(a.cap, 'GBP'), h.m(a.keep, 'GBP')],
  [h.m(60000, 'GBP'), h.m(40000, 'GBP'), h.m(b.cap, 'GBP'), h.m(b.keep, 'GBP')],
], 'England and Wales, conditional fee agreement, before insurance premium', ['r', 'r', 'r', 'r'])}

<h2>How a no win no fee medical negligence claim runs</h2>
<ol>
<li><strong>Records.</strong> Your solicitor requests your medical records; this is free under data protection law.</li>
<li><strong>Experts.</strong> Independent doctors report on breach of duty and on causation. Most claims that fail do so here, on causation.</li>
<li><strong>Letter of claim.</strong> Under the pre-action protocol, the defendant has four months to respond.</li>
<li><strong>Settlement or court.</strong> Most claims settle. Large claims for future care may be paid as periodical payments rather than one lump sum.</li>
</ol>

<h2>Ireland: a different model</h2>
<p>Irish solicitors cannot charge a percentage of damages, under section 149 of the Legal Services Regulation Act 2015. Clinical negligence claims go straight to court: they are not assessed by the Injuries Resolution Board. The solicitor’s fees are mostly paid by the losing side as costs; your solicitor must tell you in writing what you might still pay.</p>

<h2>Checks before signing</h2>
<p>Ask whether the firm has a clinical negligence specialist accredited by a recognised panel, what percentage they will take and whether it differs at each stage, and what happens if they drop the case. Compare with the general rules on ${h.a('no-win-no-fee-solicitors', 'no win no fee solicitors')}, and with ${h.a('solicitor-costs', 'solicitors’ hourly rates')} if you are considering paying privately.</p>
`;
    },
  },
});
