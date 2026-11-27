import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { EXAMPLE_CLAIM } from '../../lib/engine/courts';

const bandes = (h: Helpers) => {
  const J = h.M.JURIS.ew;
  let prev = 0;
  return J.issue.map((b) => {
    const from = prev ? h.m(prev + 0.01, 'GBP', 2) : h.m(0, 'GBP');
    const to = b.upTo === null ? 'and above' : h.m(b.upTo, 'GBP');
    const f = b.fee !== undefined ? h.m(b.fee, 'GBP') : `${h.pct(b.pct ?? 0)} of the claim`;
    prev = b.upTo ?? prev;
    return [b.upTo === null ? `Over ${h.m(prev, 'GBP')}` : `${from} to ${to}`, f];
  });
};
const audiences = (h: Helpers) => {
  const J = h.M.JURIS.ew;
  let prev = 0;
  return (J.hearing ?? []).map((b) => {
    const r = [b.upTo === null ? `Over ${h.m(prev, 'GBP')} (intermediate or multi-track)` : `Up to ${h.m(b.upTo, 'GBP')}${b.upTo > 10000 ? ' (fast track)' : ''}`, h.m(b.fee ?? 0, 'GBP')];
    prev = b.upTo ?? prev;
    return r;
  });
};

export default defineGuide({
  id: 'court-fees', group: 'court', order: 1, tool: 'claim', outil: { country: 'UK', amount: EXAMPLE_CLAIM },
  related: ['small-claims-court-fees', 'divorce-cost', 'solicitor-costs', 'legal-aid'],
  sources: ['ex50', 'cpr26', 'cpr27', 'scotFees', 'ssi2026', 'niFees', 'niSmall'],
  en: {
    slug: 'court-fees', nav: 'Court fees (UK)', card: 'Every civil court fee band in England and Wales, Scotland and Northern Ireland.',
    title: 'Court Fees 2026: Money Claim Fees in England, Scotland, NI',
    description: 'Court fees for a money claim in England and Wales, Scotland and Northern Ireland: the issue fee by amount, the hearing fee, the 5% rule and the 2027 changes.',
    h1: 'Court fees for a money claim in the UK',
    intro: 'Choose England and Wales, Scotland or Northern Ireland, type the amount you claim (interest is optional), and get the issue fee and the hearing fee for that amount.',
    resume: (h) => {
      const c = h.M.claimCost('ew', EXAMPLE_CLAIM), big = h.M.claimCost('ew', 50000);
      return `Court fees for a money claim in England and Wales are set by the Civil Proceedings Fees Order and published by HM Courts & Tribunals Service in the EX50 leaflet. The issue fee rises in bands with the amount claimed, interest included: ${h.m(h.M.claimCost('ew', 250).issue, 'GBP')} for a claim up to ${h.m(300, 'GBP')}, ${h.m(c.issue, 'GBP')} for a claim of ${h.m(EXAMPLE_CLAIM, 'GBP')}, and ${h.pct(0.05)} of the claim above ${h.m(10000, 'GBP')}, so ${h.m(big.issue, 'GBP')} for ${h.m(50000, 'GBP')}, capped at ${h.m(10000, 'GBP')}. A defended claim then pays a hearing fee, from ${h.m(h.M.claimCost('ew', 100).hearing ?? 0, 'GBP')} on the small claims track to ${h.m(h.M.claimCost('ew', 300000).hearing ?? 0, 'GBP')} on the multi-track. Scotland charges a flat ${h.m(h.M.claimCost('scot', 1000).issue, 'GBP')} for most Simple Procedure claims, and Northern Ireland between ${h.m(h.M.claimCost('ni', 100).issue, 'GBP')} and ${h.m(h.M.claimCost('ni', 4000).issue, 'GBP')} for a small claim. The winner usually gets the fees back from the loser.`;
    },
    faqs: (h) => [
      { q: 'Is the court fee cheaper if I claim online in England and Wales?', open: true, a: `No longer. The issue fee for a money claim is the same through Money Claim Online and on paper: ${h.m(h.M.claimCost('ew', EXAMPLE_CLAIM).issue, 'GBP')} for a ${h.m(EXAMPLE_CLAIM, 'GBP')} claim, for example. Online claiming is still quicker to start and track, and it lets the defendant reply online, which often speeds up a judgment by default when they ignore the claim.` },
      { q: 'Does interest count towards the court fee band?', a: 'Yes. The band is chosen on the total you claim at the time of issue: the debt plus any statutory or contractual interest you add to the claim form. A claim of a few pounds over a band limit pays the higher fee, so it is worth checking whether the interest pushes you over the line before you file.' },
      { q: 'When do I pay the hearing fee?', a: 'Only if the claim is defended and the court lists it for a hearing. You receive a notice saying how much to pay and by when; if the claimant does not pay it in time, the claim can be struck out. If the case settles before the hearing early enough, you can ask for the hearing fee to be refunded.' },
      { q: 'What will Scottish court fees be in 2027?', a: `A fee order already published raises the fee for Simple Procedure claims over ${h.m(300, 'GBP')} from ${h.m(h.M.claimCost('scot', 1000).issue, 'GBP')} to ${h.m(131, 'GBP')} on 1 April 2027, while claims up to ${h.m(300, 'GBP')} stay at ${h.m(h.M.claimCost('scot', 100).issue, 'GBP')}. The sheriff court divorce fees rise on the same date. Fees in England and Wales are normally reviewed in April too.` },
      { q: 'What other court fees might I pay after a judgment?', a: 'Applications made during the case, such as asking the court to set aside a judgment or change a hearing date, carry their own fee. If the other side does not pay after judgment, each enforcement method (a warrant of control, an attachment of earnings order, a charging order) has a further fee, which is added to the debt. The EX50 leaflet lists them all.' },
    ],
    body: (h) => {
      const c = h.M.claimCost('ew', EXAMPLE_CLAIM);
      return `
<h2>Issue fees in England and Wales</h2>
<p>The issue fee is paid when you start the claim. It is set on the amount claimed, interest included, at the date of issue. The bands below are those of the EX50 leaflet in force today.</p>
${h.table(['Amount claimed', 'Issue fee'], bandes(h), 'County Court and High Court money claims, England and Wales', ['l', 'r'])}
<p>A claim for an amount that is not specified, for example damages to be assessed by the court, pays the fee of the band you state as the likely value, or the top fee if you do not limit it. Above ${h.m(200000, 'GBP')} the fee is fixed at its ceiling of ${h.m(10000, 'GBP')}.</p>

<h2>Hearing fees</h2>
<p>A hearing fee is due only when a defended claim is listed for trial. On the small claims track it depends on the amount; on the fast track and above it is a single figure.</p>
${h.table(['Claim', 'Hearing fee'], audiences(h), 'Hearing fees, England and Wales', ['l', 'r'])}
<p>So a ${h.m(EXAMPLE_CLAIM, 'GBP')} claim that goes all the way costs ${h.m(c.issue, 'GBP')} plus ${h.m(c.hearing ?? 0, 'GBP')}, or ${h.m(c.total, 'GBP')}. If you win, the judge normally orders the other side to repay both. On the small claims track, up to ${h.m(10000, 'GBP')}, that is most of what you can recover besides the debt: rule 27.14 of the Civil Procedure Rules limits costs to court fees, limited expenses and fixed issue costs.</p>

<h2>Scotland: Simple Procedure fees</h2>
<p>The sheriff court’s Simple Procedure covers claims up to ${h.m(h.M.JURIS.scot.limit ?? 0, 'GBP')}. Lodging a claim costs ${h.m(h.M.claimCost('scot', 100).issue, 'GBP')} up to ${h.m(300, 'GBP')} and ${h.m(h.M.claimCost('scot', 1000).issue, 'GBP')} above. The Sheriff Court Fees Order 2026 already sets the rate from 1 April 2027: the upper fee becomes ${h.m(131, 'GBP')}. Claims above ${h.m(5000, 'GBP')} use the ordinary cause procedure, where solicitors are usual and the expenses rules are wider.</p>

<h2>Northern Ireland: small claims fees</h2>
<p>Northern Ireland’s small claims court, run by the County Court, hears claims up to ${h.m(h.M.JURIS.ni.limit ?? 0, 'GBP')}, excluding personal injury and road traffic claims. The fee depends on the amount:</p>
${h.table(['Amount claimed', 'Fee'], [[`Up to ${h.m(300, 'GBP')}`, h.m(h.M.claimCost('ni', 300).issue, 'GBP')], [`Up to ${h.m(500, 'GBP')}`, h.m(h.M.claimCost('ni', 500).issue, 'GBP')], [`Up to ${h.m(1000, 'GBP')}`, h.m(h.M.claimCost('ni', 1000).issue, 'GBP')], [`Up to ${h.m(3000, 'GBP')}`, h.m(h.M.claimCost('ni', 3000).issue, 'GBP')], [`Over ${h.m(3000, 'GBP')}`, h.m(h.M.claimCost('ni', 4000).issue, 'GBP')]], 'Small claims, Northern Ireland, from 1 April 2026', ['l', 'r'])}

<h2>Paying less: Help with Fees</h2>
<p>In England and Wales, Help with Fees can reduce or remove any of these fees if your savings are below a threshold and you receive a qualifying benefit or have a low income. Apply online first and put the reference number on your claim. Scotland and Northern Ireland have their own exemptions, mainly for people on benefits or receiving civil legal aid.</p>
<p>For the other countries, see the ${h.a('small-claims-court-fees', 'comparison of small claims fees')}. If your claim is a family matter, the ${h.a('divorce-cost', 'divorce fees page')} lists those fees separately.</p>
`;
    },
  },
});
