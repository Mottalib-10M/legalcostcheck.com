import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { EXAMPLE_CLAIM as X, type JurisId } from '../../lib/engine/courts';

const f = (h: Helpers, id: JurisId, a: number) => h.m(h.M.claimCost(id, a).cheapest, h.M.JURIS[id].cur as never);
const grille = (h: Helpers) => h.table(
  ['Court or tribunal', ...[500, X, 7500, 15000].map((a) => h.num(a))],
  h.M.JURIS_IDS.map((id) => [h.M.JURIS[id].short, ...[500, X, 7500, 15000].map((a) => (h.M.claimCost(id, a).overLimit ? (h.M.JURIS[id].overOk ? `${f(h, id, a)} (above small claims)` : 'over the limit') : f(h, id, a)))]),
  'Fee to file, by amount claimed in local currency. Hearing fees, where charged, come on top.',
  ['l', 'r', 'r', 'r', 'r'],
);

export default defineGuide({
  id: 'small-claims-court-fees', group: 'court', order: 2, tool: 'compare', outil: { amount: X },
  related: ['court-fees', 'lawyer-fees', 'legal-aid', 'no-win-no-fee-solicitors'],
  sources: ['ex50', 'scotFees', 'niFees', 'ieSmall', 'onFees', 'bcCrt', 'abFees', 'nswFees', 'vcatGoods', 'qcatFees', 'nzDt'],
  en: {
    slug: 'small-claims-court-fees', nav: 'Small claims fees compared', card: 'Twelve small claims courts and tribunals side by side for the same amount.',
    title: 'Small Claims Court Fees 2026 Compared: UK, IE, CA, AU, NZ',
    description: 'Small claims court fees side by side: twelve courts and tribunals in the UK, Ireland, Canada, Australia and New Zealand, for the same amount, with their limits.',
    h1: 'Small claims court fees, side by side',
    intro: 'Type one amount and see what twelve small claims courts and tribunals charge to file it and to hear it, and which ones would refuse it as too large.',
    resume: (h) => `Small claims court fees vary more between countries than most people expect, and the cheapest court is not always the one with the lowest headline fee. For a claim of ${h.num(X)} in local currency, filing costs ${f(h, 'ie', X)} in Ireland, ${f(h, 'nz', X)} at New Zealand’s Disputes Tribunal, ${f(h, 'on', X)} in Ontario, ${f(h, 'scot', X)} in Scotland and ${f(h, 'ew', X)} in England and Wales, where a hearing adds ${h.m(h.M.claimCost('ew', X).hearing ?? 0, 'GBP')} more. Flat-fee courts, such as the NSW Local Court at ${f(h, 'nsw', X)}, charge the same for any amount up to their limit, while banded courts climb with the claim. The upper limits differ even more, from ${h.m(h.M.JURIS.ie.limit ?? 0, 'EUR')} in Ireland to ${h.m(h.M.JURIS.ab.limit ?? 0, 'CAD')} in Alberta. You cannot pick a court abroad to save money: you file where the defendant lives or where the dispute arose, so the comparison mainly shows what you should expect to pay at home.`,
    faqs: (h) => [
      { q: 'Which country has the cheapest small claims court?', open: true, a: `For low amounts, Ireland’s Small Claims procedure, at ${f(h, 'ie', 500)}, and Scotland’s Simple Procedure for claims up to ${h.m(300, 'GBP')} are the cheapest of those compared. For larger claims, flat-fee courts win: the NSW Small Claims Division charges ${f(h, 'nsw', 15000)} whether you claim ${h.m(1000, 'AUD')} or ${h.m(15000, 'AUD')}. But you have to use the court that has jurisdiction over your dispute.` },
      { q: 'Why does the same amount cost so much more in England?', a: 'England and Wales sets court fees close to the full cost of running the courts, and above the lowest bands the fee rises steeply with the amount. Many other systems subsidise small claims more heavily or charge one flat fee. On the other hand the English small claims track has a high limit and the fee comes back to you if you win.' },
      { q: 'Is the hearing fee charged everywhere?', a: 'No. England and Wales charges a separate hearing fee on defended claims; Ontario charges a fee to fix a trial date; British Columbia’s tribunal charges for a final decision. Ireland’s Registrar, the NSW Local Court and New Zealand’s Disputes Tribunal include the hearing in the first fee. The comparison shows the extra fee wherever there is one.' },
      { q: 'Do these fees include sending the claim to the other side?', a: 'Mostly yes: in England and Wales, Ireland and New Zealand the court or tribunal sends the claim. In some Canadian and Australian courts you must serve the claim yourself, by post or through a process server, which adds a small cost. Check the court’s guidance on service before filing.' },
      { q: 'Can a business use the same small claims court?', a: `Yes in most places, often at a higher fee. A corporation pays ${h.m(h.P.limits.nswCorp, 'AUD')} at the NSW Local Court, and frequent claimants pay ${h.m(h.P.limits.onFrequentClaim, 'CAD')} in Ontario. Ireland’s Small Claims procedure is mainly for consumers; a business chasing a debt goes to the District Court.` },
    ],
    body: (h) => `
<h2>Small claims court fees for four common amounts</h2>
${grille(h)}
<p>The figures are what you pay to start the claim, read from each court’s fee schedule; where a tribunal charges less online, the online fee is shown. “Over the limit” means the claim would have to go to a higher court with its own, higher fees.</p>

<h2>Three things the fee does not tell you</h2>
<h3>1. Whether you get your costs back</h3>
<p>In England and Wales the losing side repays your court fees and limited expenses, but not lawyers’ fees. In Ontario the court can award costs, capped in most cases at 15% of the amount claimed. In VCAT and QCAT each side usually pays its own costs, and New Zealand’s Disputes Tribunal generally makes no costs order. So a lower fee is not always the cheaper outcome if you win.</p>
<h3>2. Whether you can bring a lawyer</h3>
<p>New Zealand’s Disputes Tribunal does not let lawyers present your case. VCAT and QCAT require permission in most cases, and the British Columbia tribunal expects people to represent themselves. Courts such as England and Wales, Ontario or the NSW Local Court allow lawyers, but on small claims you rarely recover what they cost.</p>
<h3>3. How long it takes</h3>
<p>Online tribunals tend to settle or decide faster than courts. Busy county courts in England and Wales can take months to list a hearing. Every system offers or requires an attempt to settle first: mediation in England and Wales, negotiation and facilitation in British Columbia, the Registrar’s attempt in Ireland.</p>

<h2>Choosing where to file</h2>
<p>The court is not a free choice. You normally file where the defendant lives or does business, or where the contract was made or the damage done. Within a country the choice is often fixed by the amount: in British Columbia, a claim up to ${h.m(h.M.JURIS.bc_crt.limit ?? 0, 'CAD')} must go to the tribunal; above it, to the Provincial Court. For a UK claim, the ${h.a('court-fees', 'UK court fees page')} gives every band, including the fast and multi-track fees above ${h.m(10000, 'GBP')}.</p>
<p>If you are on a low income, most of these courts can waive or reduce the fee. In England and Wales the scheme is called Help with Fees; Victoria’s VCAT charges no fee to Health Care Card holders; NCAT in New South Wales has a reduced rate. Ask before paying: refunds after the event are harder.</p>
`,
  },
});
