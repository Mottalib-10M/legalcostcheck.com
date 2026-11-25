/**
 * Accueil (page pilier, RECETTE §5) : « small claims court » dans les cinq pays. Tous les montants viennent de
 * params-2026.json par le moteur (claimCost) ou par h.P, jamais écrits à la main.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { JurisId } from '../lib/engine/courts';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

const fee = (h: Helpers, id: JurisId, amt: number) => {
  const J = h.M.JURIS[id];
  return h.m(h.M.claimCost(id, amt).cheapest, J.cur as never);
};
const lim = (h: Helpers, id: JurisId) => {
  const J = h.M.JURIS[id];
  return J.limit === null ? 'no set limit' : h.m(J.limit, J.cur as never);
};

const tableau = (h: Helpers) => h.table(
  ['Court or tribunal', 'Upper limit', `Fee for a claim of ${h.num(h.M.EXAMPLE_CLAIM)} (local currency)`, 'Lawyers'],
  h.M.JURIS_IDS.map((id) => {
    const J = h.M.JURIS[id];
    return [J.short, lim(h, id), fee(h, id, h.M.EXAMPLE_CLAIM), J.lawyers];
  }),
  `Small claims courts and tribunals compared: a claim of ${h.num(h.M.EXAMPLE_CLAIM)} in each country’s own currency (£, €, $). Fees in force today.`,
  ['l', 'r', 'r', 'l'],
);

export const HOME: Home = {
  title: 'Small Claims Court Fees 2026: UK, Ireland, Canada, AU',
  description: 'Small claims court fees to file in England, Scotland, NI, Ireland, Ontario, BC, NSW, Victoria, Queensland or New Zealand, the limits and what you get back.',
  h1: 'Small claims court: what it costs to file your claim',
  intro: 'Pick your court or tribunal, type the amount you are owed, and see the fee to file, the hearing fee and whether your claim fits under the limit.',
  resume: (h) => {
    const P = h.P;
    return `The small claims court is the cheapest way to get back money you are owed without a lawyer, but the fee to file depends on where you live and how much you claim. In England and Wales a claim for ${h.m(h.M.EXAMPLE_CLAIM, 'GBP')} costs ${fee(h, 'ew', h.M.EXAMPLE_CLAIM)} to issue and up to ${h.m(h.M.claimCost('ew', h.M.EXAMPLE_CLAIM).hearing ?? 0, 'GBP')} more if it goes to a hearing; the small claims track takes claims up to ${lim(h, 'ew')}. Scotland’s Simple Procedure takes claims up to ${lim(h, 'scot')} and Northern Ireland’s up to ${lim(h, 'ni')}. Ireland’s Small Claims procedure costs ${fee(h, 'ie', 500)} for claims up to ${lim(h, 'ie')}. Ontario’s Small Claims Court charges ${fee(h, 'on', 5000)} to file a claim of up to ${lim(h, 'on')}. New Zealand’s Disputes Tribunal hears claims up to ${lim(h, 'nz')} from ${fee(h, 'nz', 500)}. If you win, the court fee is usually added to what the other side must pay, but on the small claims track your own lawyer’s fees mostly are not. Figures read on ${h.date(P.retrieved_at)} from the court services’ own fee schedules.`;
  },
  faqs: (h) => [
    { q: 'How much does it cost to take someone to the small claims court?', open: true, a: `Only the court fee, if you do it yourself. In England and Wales it runs from ${h.m(h.M.claimCost('ew', 100).cheapest, 'GBP')} for a claim up to ${h.m(300, 'GBP')} to ${fee(h, 'ew', 10000)} for a claim of ${h.m(10000, 'GBP')}, plus a hearing fee if the defendant disputes it. Elsewhere it is often a flat fee: ${fee(h, 'ie', 1000)} in Ireland, ${fee(h, 'nsw', 5000)} at the NSW Local Court. The calculator above gives the figure for your amount.` },
    { q: 'Do I get the court fee back if I win?', a: 'Usually yes. The judge normally orders the losing side to repay the fees you paid to issue the claim and for the hearing, on top of the debt and any interest. Getting that money in is a separate step: if the other side does not pay after the judgment, you may need to use the court’s enforcement methods, which carry their own fees.' },
    { q: 'Can I claim more than the small claims limit?', a: `You can, but the claim then leaves the small claims track or tribunal and goes to a court where costs are higher and lawyers’ fees can be awarded against the loser. Many people give up the extra to stay under the limit: a claim reduced to ${lim(h, 'ew')} in England and Wales stays on the cheaper track. Once you abandon the excess you cannot claim it later.` },
    { q: 'Is there help with court fees if I am on a low income?', a: 'In England and Wales the Help with Fees scheme can cut or remove the fee if you have little savings and receive certain benefits or a low income; you apply online before you pay. Scotland, Northern Ireland, Ireland, the Canadian provinces and the Australian states have their own fee waivers or exemptions, usually for people on benefits or holding a concession card. Ask the court office before filing.' },
    { q: 'Do I need a lawyer for a small claim?', a: 'No. Small claims courts and tribunals are designed for people acting alone, with simple forms and informal hearings. Some, such as New Zealand’s Disputes Tribunal, do not let lawyers present your case at all; others allow them but rarely make the loser pay for them. A lawyer can still be worth an hour of advice before you file a claim against a business.' },
    { q: 'How long does a small claim take?', a: 'A claim that the other side does not defend can end in a default judgment within a few weeks. A defended claim usually takes several months, because the court must allocate it, offer mediation and list a hearing; in busy county courts in England and Wales waits of six months to a year to a hearing are common. Tribunals that work online are often quicker.' },
  ],
  body: (h) => {
    const P = h.P, J = h.M.JURIS;
    const X = h.M.EXAMPLE_CLAIM, ew = h.M.claimCost('ew', X), sc = h.M.claimCost('scot', X), on = h.M.claimCost('on', 8000);
    const crt = h.M.claimCost('bc_crt', X);
    return `
<h2>What the small claims court is, country by country</h2>
<p>Every country covered here has a fast, cheap route for modest money claims: an unpaid invoice, a deposit a landlord refuses to return, rent or repair costs a former tenant owes, faulty goods, a builder who took the money and left. The names differ, the logic is the same: simple forms, a fee that rises with the amount, a judge or adjudicator who decides in one short hearing, and strict limits on the legal costs the loser has to pay. Those limits are what make it a small claim: you risk the court fee and your time, not the other side’s lawyer.</p>
${h.repli('Compare all twelve courts and tribunals (UK, Ireland, Canada, Australia, New Zealand)', `${tableau(h)}
<p>The table reads the same figure in each currency because each court charges in its own; it compares the fee schedules, not exchange rates. Where the fee is a flat amount, the figure is the same whatever you claim.</p>`)}

<h2>England and Wales: the county court money claim</h2>
<p>In England and Wales you start a claim at the County Court, online through Money Claim Online or on paper. The fee is set by the Civil Proceedings Fees Order and depends on the amount you claim, including interest. The small claims track takes most claims up to ${lim(h, 'ew')}, but personal injury claims only up to ${h.m(P.limits.ewPi, 'GBP')} for the injury part (${h.m(P.limits.ewRta, 'GBP')} for road traffic accidents) and housing disrepair claims up to ${h.m(P.limits.ewHousing, 'GBP')} for the repairs (that limit is for tenants asking a landlord to do repairs; a landlord claiming unpaid rent or repair costs from a former tenant makes a normal money claim). Above the limit the claim goes to the fast track, up to ${h.m(P.limits.ewFast, 'GBP')}, or the intermediate or multi-track.</p>
<p>For a claim of ${h.m(X, 'GBP')} you pay ${h.m(ew.issue, 'GBP')} to issue, and ${h.m(ew.hearing ?? 0, 'GBP')} if the claim is defended and goes to a hearing: ${h.m(ew.total, 'GBP')} in all. Above ${h.m(10000, 'GBP')} the issue fee becomes ${h.pct(0.05)} of the claim, up to a ceiling of ${h.m(10000, 'GBP')}. The ${h.a('court-fees', 'court fees page')} sets out every band and the other fees you may meet, such as applications and enforcement.</p>
<p>What you can recover on the small claims track is set by rule 27.14 of the Civil Procedure Rules: the court fees, limited travel expenses and lost earnings for attending, and a capped sum for an expert. Lawyers’ fees are not recoverable except a small fixed amount for issuing the claim, or where the other side has behaved unreasonably. That is why most people bring a small claim on their own.</p>

<h2>Scotland and Northern Ireland</h2>
<p>Scotland uses the Simple Procedure in the sheriff court for claims up to ${lim(h, 'scot')}. The fee is low and has only two bands: a claim of ${h.m(X, 'GBP')} costs ${h.m(sc.issue, 'GBP')} to lodge. A new fee order already published raises the upper band on 1 April 2027; the calculator shows today’s fee and the ${h.a('court-fees', 'court fees page')} gives the 2027 figure next to it. Northern Ireland’s small claims court, part of the County Court, takes claims up to ${lim(h, 'ni')}, with five fee bands from ${fee(h, 'ni', 100)} to ${fee(h, 'ni', 4000)}. Personal injury and road traffic claims are excluded from the Northern Ireland procedure.</p>

${h.repli('Ireland, Canada, Australia or New Zealand: fees and limits', `
<h2>Ireland: the Small Claims procedure</h2>
<p>Ireland’s Small Claims procedure, run by the Small Claims Registrar in each District Court office, costs ${fee(h, 'ie', 500)} to apply and takes claims up to ${lim(h, 'ie')}. It covers consumer complaints about goods and services, minor property damage and the return of a rent deposit for some tenancies, but not debts owed to a business, personal injury or a breach of a lease. The Registrar first tries to settle the dispute; only if that fails does it go before a District Court judge. Larger claims go to the District Court proper, up to ${h.m(P.limits.ieDistrict, 'EUR')}, then the Circuit Court, where solicitors are usual and costs follow the event.</p>

<h2>Canada: Ontario, British Columbia and Alberta</h2>
<p>Small claims are a provincial matter in Canada, so the fee and limit depend on the province. Ontario’s Small Claims Court took claims up to ${lim(h, 'on')} from 1 October 2025. A claim of ${h.m(8000, 'CAD')} costs ${h.m(on.issue, 'CAD')} to file and ${h.m(on.hearing ?? 0, 'CAD')} more to fix a trial date if no settlement is reached: ${h.m(on.total, 'CAD')}. Frequent claimants, those filing ten or more claims a year at the same office, pay higher fees. Ontario has announced that small claims fees will be indexed to inflation from 1 January 2027; the new amounts were not yet published when we checked.</p>
<p>In British Columbia most claims up to ${lim(h, 'bc_crt')} must go to the Civil Resolution Tribunal, an online tribunal: a claim of ${h.m(X, 'CAD')} costs ${h.m(crt.issueOnline ?? crt.issue, 'CAD')} online or ${h.m(crt.issue, 'CAD')} on paper. Claims above that, up to ${lim(h, 'bc_pc')}, go to the Provincial Court. Alberta’s Court of Justice takes civil claims up to ${lim(h, 'ab')}, with a fee of ${fee(h, 'ab', 5000)} for smaller claims and ${fee(h, 'ab', 20000)} above ${h.m(7500, 'CAD')}.</p>

<h2>Australia: NSW, Victoria and Queensland</h2>
<p>Each state has a court division or a tribunal for small civil disputes. In New South Wales the Local Court’s Small Claims Division hears claims up to ${lim(h, 'nsw')} for a flat fee of ${fee(h, 'nsw', 5000)} (${h.m(P.limits.nswCorp, 'AUD')} for a corporation); consumer claims can also go to the NSW Civil and Administrative Tribunal, from ${h.m(P.limits.ncatLow, 'AUD')}. Victoria’s VCAT hears goods and services disputes for ${fee(h, 'vic', 5000)} up to ${h.m(15000, 'AUD')} and ${fee(h, 'vic', 20000)} above; Health Care Card holders pay nothing. Queensland’s QCAT takes minor civil disputes up to ${lim(h, 'qld')}, from ${fee(h, 'qld', 500)}. Fees in all three states change on 1 July each year. At VCAT and QCAT you usually need the tribunal’s permission to be represented by a lawyer, and each side normally pays its own costs.</p>

<h2>New Zealand: the Disputes Tribunal</h2>
<p>New Zealand’s Disputes Tribunal is not a court: a referee hears both sides in a private, informal hearing and can make a binding order. Its limit rose to ${lim(h, 'nz')} on 24 January 2026. The fee has four bands, from ${fee(h, 'nz', 1000)} for a claim under ${h.m(2000, 'NZD')} to ${fee(h, 'nz', 40000)} above ${h.m(30000, 'NZD')}. Lawyers cannot represent you at the hearing, and the Tribunal generally makes no order for costs, so each side bears its own. Claims above the limit go to the District Court, where the filing fee alone is ${h.m(P.limits.nzDistrictFiling, 'NZD')} and a hearing day ${h.m(P.limits.nzDistrictHearing, 'NZD')}.</p>
`)}

<h2>Before you file: four checks</h2>
<ol>
<li><strong>Write first.</strong> Courts expect a letter before action giving the other side a fair chance to pay, usually 14 days in England and Wales (30 days when a business chases a private person, under the debt pre-action protocol). A claim filed without one can cost you part of the fees you would otherwise recover.</li>
<li><strong>Check the other side can pay.</strong> A judgment against a company in liquidation or a person with no income is worth little. The fee is small, but enforcement adds more.</li>
<li><strong>Check the time limit.</strong> Most contract and debt claims must be brought within six years in England and Wales and Ireland; other countries have their own limits, and some claims (personal injury, employment) much shorter ones.</li>
<li><strong>Pick the right forum.</strong> Some disputes have a better route than the court: employment claims go to an ${h.a('employment-tribunal', 'employment tribunal')}, many consumer complaints to an ombudsman, which is free.</li>
</ol>

<h2>When a lawyer makes sense, and what it costs</h2>
<p>For a small claim, paying a lawyer to run it rarely makes sense: on the small claims track their fees cannot be recovered from the loser. One hour of advice can, though, help you value the claim or answer a defence. A solicitor’s hourly rate in England and Wales is often close to the guideline rates that courts use when assessing costs: see ${h.a('solicitor-costs', 'solicitor costs')}. If money is tight, check whether you qualify for ${h.a('legal-aid', 'legal aid')}, although most small money claims fall outside its scope. For personal injury and some other claims, a ${h.a('no-win-no-fee-solicitors', 'no win no fee')} agreement shifts the risk to the lawyer, at the price of a share of your compensation capped by law.</p>

<h2>How this site works out the fees</h2>
<p>Our figures come from each court’s official fee list, with the link and the date we read it. The calculator picks the band that matches your amount; where a tribunal charges less online, it shows both and counts the lower one in the total. The calculator and this page use the same figures. The ${h.a('method', 'method page')} explains each rule and its limits, and the ${h.a('small-claims-court-fees', 'comparison of small claims fees')} lines up every court for the same amount.</p>
<p>Sources read on ${h.date(P.retrieved_at)}: ${h.src('ex50')}, ${h.src('cpr27')}, ${h.src('scotFees')}, ${h.src('niFees')}, ${h.src('ieSmall')}, ${h.src('onFees')}, ${h.src('bcCrt')}, ${h.src('nswFees')}, ${h.src('qcatFees')} and ${h.src('nzDt')}.</p>
`;
  },
};
