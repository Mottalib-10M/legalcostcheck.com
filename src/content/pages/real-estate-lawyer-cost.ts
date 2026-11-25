import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'real-estate-lawyer-cost', group: 'lawyers', order: 3, tool: 'quote', outil: { zone: 'on', fixed: 1500, disb: 500, zones: 'on,bc,ab' },
  related: ['lawyer-fees', 'solicitor-costs', 'small-claims-court-fees', 'legal-aid'],
  sources: ['craGst', 'bcPst', 'onLimit'],
  en: {
    slug: 'real-estate-lawyer-cost', nav: 'Real estate lawyer cost', card: 'A Canadian real estate lawyer’s quote, with HST, GST or PST and disbursements.',
    title: 'Real Estate Lawyer Cost 2026: Ontario, BC and Alberta Quotes',
    description: 'Real estate lawyer cost in Canada: what the legal fee covers on a purchase or sale, the disbursements, and the HST, GST or PST added in Ontario, BC and Alberta.',
    h1: 'Real estate lawyer cost in Canada',
    intro: 'Check a real estate lawyer cost quote. Enter the legal fee and the disbursements, choose the province: you see the tax added and the amount to budget for closing.',
    resume: (h) => {
      const T = h.P.tax;
      return `A real estate lawyer is required or strongly expected for a property purchase in Ontario, British Columbia (where a notary public can also act) and Alberta. The quote usually has three parts. The legal fee covers reviewing the agreement, searching title, preparing the mortgage documents, handling the funds in trust and registering the transfer. Disbursements cover title insurance, searches, registration costs, courier and software charges. Sales tax is added to the fee: ${h.pct(T.on.rate)} HST in Ontario, ${h.pct(T.ab.rate)} GST in Alberta, and ${h.pct(T.bc.rate)} in British Columbia, where provincial sales tax applies to legal services on top of GST. A ${h.m(1500, 'CAD')} fee therefore comes to ${h.m(1500 * (1 + T.on.rate), 'CAD')} in Ontario before disbursements. None of this includes land transfer tax, which is a separate and much larger closing cost, or the property transfer tax in British Columbia. Ask for an all-in quote in writing and check which disbursements are estimates.`;
    },
    faqs: (h) => [
      { q: 'What does a real estate lawyer do on a purchase?', open: true, a: 'They review the agreement of purchase and sale, search the title for liens and other problems, arrange title insurance, prepare and register the transfer and mortgage, receive the mortgage funds and your down payment in trust, pay the seller and adjust property taxes and utilities on the closing date. They also explain the documents you sign.' },
      { q: 'Is the land transfer tax part of the lawyer’s bill?', a: 'The lawyer usually collects it from you and pays it on registration, so it appears on the statement of adjustments, but it is a tax, not a legal fee. In Ontario there is a provincial land transfer tax, and Toronto adds a municipal one; British Columbia has its property transfer tax. First-time buyers can get rebates or exemptions in both.' },
      { q: 'Does selling a property cost less than buying?', a: 'Usually yes: on a sale the lawyer prepares the deed, discharges your mortgage and receives the funds, with less title work and no new mortgage to register. Quotes for a sale are often lower than for a purchase, and buying and selling at the same time with the same lawyer can bring a combined price.' },
      { q: 'Why is British Columbia’s tax on legal fees higher?', a: `Because British Columbia applies its provincial sales tax to legal services, on top of the federal GST, for ${h.pct(h.P.tax.bc.rate)} in all. Ontario has a single harmonized sales tax at ${h.pct(h.P.tax.on.rate)}, and Alberta charges only the GST, at ${h.pct(h.P.tax.ab.rate)}. On the same fee, the tax difference between Alberta and British Columbia is worth asking about when you compare quotes.` },
      { q: 'Can I use a notary instead of a lawyer?', a: 'In British Columbia, yes: notaries public can handle residential conveyancing and often charge less. In Ontario and Alberta, real estate closings are done by lawyers (and their clerks under supervision). In Quebec, notaries handle real estate, but Quebec is not covered by this calculator.' },
    ],
    body: (h) => {
      const T = h.P.tax;
      return `
<h2>Real estate lawyer cost: one quote, three provinces</h2>
${h.table(['Province', 'Legal fee', 'Tax on fee', 'Disbursements', 'Total before land transfer tax'], (['on', 'bc', 'ab'] as const).map((z) => [z === 'on' ? 'Ontario' : z === 'bc' ? 'British Columbia' : 'Alberta', h.m(1500, 'CAD'), `${T[z].label} ${h.pct(T[z].rate)}: ${h.m(1500 * T[z].rate, 'CAD')}`, h.m(500, 'CAD'), h.m(1500 * (1 + T[z].rate) + 500, 'CAD')]), 'Example: a fee of 1,500 and disbursements of 500; tax on disbursements depends on the item', ['l', 'r', 'r', 'r', 'r'])}

<h2>What is in the disbursements</h2>
<ul>
<li><strong>Title insurance</strong>, usually required by the lender.</li>
<li><strong>Searches</strong>: title, executions, tax certificate, utilities, building permits where relevant.</li>
<li><strong>Registration</strong> of the transfer and the mortgage.</li>
<li><strong>Administrative charges</strong>: courier, electronic registration software, wire fees.</li>
</ul>
<p>Some quotes put part of these in the fee and some do not; compare totals, not fees.</p>

<h2>Questions to ask before you hire</h2>
<ol>
<li>Is the fee fixed, and what would raise it (a private mortgage, a condominium, a new build, a rural property)?</li>
<li>Which disbursements are estimates?</li>
<li>Who will handle the file day to day?</li>
<li>When must the funds be in trust, and how?</li>
</ol>
<p>For quotes in other countries or for other kinds of work, use ${h.a('lawyer-fees', 'lawyer fees')}. If a deal goes wrong and you are owed money, the ${h.a('small-claims-court-fees', 'small claims fee comparison')} shows what it costs to claim.</p>
`;
    },
  },
});
