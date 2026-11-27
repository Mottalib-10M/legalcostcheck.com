import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'no-win-no-fee-solicitors', group: 'nwnf', order: 1, tool: 'nwnf', outil: { regime: 'ew_pi', damages: 12000 },
  related: ['no-win-no-fee-medical-negligence', 'no-win-no-fee-work-solicitors', 'solicitor-costs', 'legal-aid'],
  sources: ['cfa2013', 'dba4', 'sra', 'ie149', 'ieSolicitors', 'onSolAct', 'onReg563', 'qldLpa'],
  en: {
    slug: 'no-win-no-fee-solicitors', nav: 'No win no fee', card: 'How much of your compensation a no win no fee lawyer can take, by law.',
    title: 'No Win No Fee Solicitors 2026: What You Keep After the Fee',
    description: 'No win no fee: the success fee cap in England and Wales, damages-based agreements, Ireland’s ban, Ontario contingency fees, Queensland uplifts. What you keep.',
    h1: 'No win no fee: how much of your compensation you keep',
    intro: 'No win no fee solicitors take a share capped by law. Enter the compensation you expect and the percentage in your agreement: the calculator applies the legal cap for your country and shows what is left for you.',
    resume: (h) => {
      const r = h.M.nwnf({ regime: 'ew_pi', damages: 12000, futureLoss: 0, askPct: 25, extras: 0, legalCosts: 0 });
      return `“No win no fee” means you pay your lawyer nothing if you lose, but if you win part of your compensation goes to them. How much is limited by law, and the limit differs by country. In England and Wales, a conditional fee agreement lets the solicitor charge a success fee on top of their normal costs, and in personal injury claims the part taken from your damages is capped at ${h.pct(h.P.nwnf.regimes.ew_pi.capPct)} of damages for pain, suffering and past losses, never touching future losses. <!--ex-->On ${h.m(12000, 'GBP')} of compensation that cap is ${h.m(r.cap, 'GBP')}, so you keep at least ${h.m(r.keep, 'GBP')} before any insurance premium.<!--/ex--> Damages-based agreements, where the lawyer takes a percentage of what you recover instead, are capped at ${h.pct(h.P.nwnf.regimes.ew_dba_pi.capPct)} in injury cases, ${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)} in employment cases and ${h.pct(h.P.nwnf.regimes.ew_dba_other.capPct)} in others, VAT included. Ireland forbids fees calculated as a percentage of damages. Ontario allows contingency fees with no fixed maximum, and Queensland allows an uplift on costs but not a share of the award.`;
    },
    faqs: (h) => [
      { q: 'Is no win no fee really free if I lose?', open: true, a: 'Your own lawyer’s fees are usually waived, but you could still owe the other side’s costs and your own expenses, such as medical reports and court fees. In personal injury cases in England and Wales, qualified one-way costs shifting normally protects you from the other side’s costs. In other claims, lawyers often arrange after-the-event insurance, whose premium comes out of your damages if you win.' },
      { q: 'What is a success fee?', a: `It is an extra amount, on top of the lawyer’s normal costs, paid only if you win, to reward the risk of working for nothing. In England and Wales it can be up to ${h.pct(h.P.nwnf.cfaSuccessFeeMax)} of the base costs, but it is no longer recoverable from the losing side, so it comes out of your damages, within the cap.` },
      { q: 'Can I negotiate the percentage?', a: 'Yes. The legal cap is a maximum, not a standard rate. Many firms take less for strong, simple claims. Ask for the percentage in writing, ask whether the insurance premium is extra and whether the firm will charge for work done if you end the agreement early. Comparing two written quotes often lowers the figure.' },
      { q: 'Are claims management companies the same as no win no fee solicitors?', a: 'No. A claims management company may find your claim and pass it to a solicitor, sometimes for a fee taken from your compensation. In England and Wales they are regulated by the Financial Conduct Authority, and solicitors by the Solicitors Regulation Authority. Check who you are signing with and whether more than one party takes a share.' },
      { q: 'How does no win no fee work in Ireland?', a: 'Irish solicitors often take injury cases on a “no foal, no fee” basis, but they cannot charge a percentage of your damages. They are paid their professional fees, most of which the losing insurer pays as costs. Your solicitor must give you a written notice of the likely costs before the work starts.' },
    ],
    body: (h) => `
<h2>The legal caps, country by country</h2>
${h.table(['Where', 'Type of agreement', 'Legal maximum'], [
  ['England and Wales', 'Conditional fee agreement, personal injury', `Success fee taken from damages: ${h.pct(h.P.nwnf.regimes.ew_pi.capPct)} of damages for pain and past losses`],
  ['England and Wales', 'Damages-based agreement', `${h.pct(h.P.nwnf.regimes.ew_dba_pi.capPct)} (injury), ${h.pct(h.P.nwnf.regimes.ew_dba_emp.capPct)} (employment), ${h.pct(h.P.nwnf.regimes.ew_dba_other.capPct)} (other), VAT included`],
  ['Ireland', 'No win, no fee (called “no foal, no fee” in Ireland)', 'No percentage of damages allowed'],
  ['Ontario', 'Contingency fee agreement', 'No prescribed maximum; fee cannot exceed what you recover; not in criminal or family cases'],
  ['Queensland', 'Conditional agreement with uplift', `Uplift up to ${h.pct(h.P.nwnf.regimes.au.capPct)} of legal costs; contingency fees banned`],
], 'No win no fee rules in force today', ['l', 'l', 'l'])}

<h2>Conditional fee or damages-based agreement?</h2>
<p>Under a conditional fee agreement (CFA), the solicitor’s costs are normally paid by the losing side, and you pay only the success fee, out of your damages and within the cap. Under a damages-based agreement (DBA), the solicitor takes an agreed share of what you recover, and the costs paid by the other side are set against it. For most injury clients the outcome is similar; what matters is the percentage you sign and what else comes out of your damages.</p>

<h2>What else can be deducted</h2>
<ul>
<li><strong>After-the-event insurance premium</strong>, if the lawyer takes out a policy to cover the other side’s costs and your disbursements.</li>
<li><strong>Disbursements not recovered</strong> from the other side, such as part of an expert’s fee.</li>
<li><strong>A referral fee</strong> is banned in personal injury in England and Wales, but check the agreement does not hide one under another name.</li>
</ul>
<p>The calculator lets you enter these as one figure, so the amount you keep is the real one.</p>

<h2>Before you sign with no win no fee solicitors</h2>
<p>Ask for the percentage, the cap that applies, what happens if you end the agreement, whether you could owe anything if you lose, and an estimate of the total deduction on a realistic award. The Solicitors Regulation Authority expects firms to explain this clearly. For medical claims see ${h.a('no-win-no-fee-medical-negligence', 'no win no fee medical negligence')}; for work claims, ${h.a('no-win-no-fee-work-solicitors', 'no win no fee work solicitors')}.</p>
`,
  },
});
