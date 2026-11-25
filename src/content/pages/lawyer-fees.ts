import { defineGuide } from '../../lib/guide-types';
import type { TaxZone } from '../../lib/engine/fees';

const NAMES: Record<TaxZone, string> = { uk: 'United Kingdom', ie: 'Ireland', on: 'Ontario', bc: 'British Columbia', ab: 'Alberta', au: 'Australia', nz: 'New Zealand' };

export default defineGuide({
  id: 'lawyer-fees', group: 'lawyers', order: 1, tool: 'quote', outil: { zone: 'uk', fixed: 1500, disb: 300 },
  related: ['solicitor-costs', 'real-estate-lawyer-cost', 'no-win-no-fee-solicitors', 'legal-aid'],
  sources: ['vatUk', 'ieVat', 'ie150', 'craGst', 'bcPst', 'atoGst', 'nzGst', 'qldLpa', 'ghr'],
  en: {
    slug: 'lawyer-fees', nav: 'Lawyer fees and tax', card: 'Turn a lawyer’s quote into the full bill, with VAT, GST or HST.',
    title: 'Lawyer Fees 2026: Check a Quote With VAT, GST or HST Added',
    description: 'Lawyer fees: flat fees, hourly rates and disbursements, with the tax added in the UK, Ireland, Ontario, BC, Alberta, Australia and New Zealand. A quote’s total.',
    h1: 'Lawyer fees: what a quote really comes to',
    intro: (h) => `Lawyer fees in England and Wales: courts treat ${h.m(h.P.rates.ghr.D[4], 'GBP')} to ${h.m(h.P.rates.ghr.A[0], 'GBP')} an hour plus VAT as normal solicitor rates. For a claim under £10,000 you usually cannot get your solicitor’s bill back, even if you win. Got a quote? Enter it below and choose the country: the calculator adds the right tax.`,
    resume: (h) => {
      const T = h.P.tax;
      return `A lawyer’s quote is rarely the final figure: tax is added to the professional fees, and disbursements, the costs the lawyer pays on your behalf, come on top. The tax rate depends on where the lawyer works. In the United Kingdom VAT is ${h.pct(T.uk.rate)} and in Ireland ${h.pct(T.ie.rate)}. In Canada it is the sales tax of the province: ${h.pct(T.on.rate)} HST in Ontario, ${h.pct(T.ab.rate)} GST in Alberta, and in British Columbia ${h.pct(T.bc.rate)} in all, because provincial sales tax applies to legal services there on top of the GST. Australia adds ${h.pct(T.au.rate)} GST and New Zealand ${h.pct(T.nz.rate)}. A flat fee of 2,500 quoted “plus GST” in Australia is therefore ${h.m(2500 * (1 + T.au.rate), 'AUD')} before disbursements. Lawyers in all these countries must tell you in writing how they will charge, and in several of them, including Ireland and the Australian states, they must give a written costs disclosure before starting work, with an estimate of the total. Comparing two quotes on that total, not on the headline fee, avoids most bad surprises.`;
    },
    faqs: (h) => [
      { q: 'Are lawyer fees quoted with or without tax?', open: true, a: 'It varies. Firms dealing mainly with businesses often quote before tax; firms dealing with consumers should give prices including tax, and in the UK the SRA’s transparency rules require that published prices state whether VAT is included. If the quote says “plus VAT”, “plus GST” or “plus HST”, add the rate for the lawyer’s country or province.' },
      { q: 'What are disbursements?', a: 'Costs a lawyer pays to someone else for your matter and passes on to you: court fees, land registry or title searches, expert reports, a barrister’s fee, couriers. Some carry tax and some do not; court fees usually do not. Ask for a list with each item’s amount and whether tax applies, so that the total is complete.' },
      { q: 'Does a lawyer have to give me a written estimate?', a: `In most of these countries, yes in some form. In Ireland, section 150 of the Legal Services Regulation Act requires a written notice of costs at the start. In Queensland and other Australian states, a written costs disclosure is required unless the costs are likely to be small. In England and Wales the SRA requires the best possible information about costs at the outset.` },
      { q: 'Can lawyers charge a percentage of what I win?', a: 'It depends on the country and the type of case. Ireland forbids it. England and Wales allows it under capped damages-based agreements. Ontario allows contingency fees under a standard written agreement. Queensland forbids contingency fees but allows an uplift on costs. The no win no fee page applies each cap.' },
      { q: 'How do I compare two lawyer quotes?', a: 'Put both on the same basis: total fees, tax, disbursements, and what is excluded. A lower hourly rate with more hours estimated can cost more than a higher rate. Ask what happens if the matter becomes contested or takes longer, and whether there is a cap. Check that both lawyers are regulated by their law society or regulator.' },
    ],
    body: (h) => {
      const T = h.P.tax;
      const zones = Object.keys(NAMES) as TaxZone[];
      return `
<h2>Tax on legal fees, by country and province</h2>
${h.table(['Where', 'Tax', 'Rate', 'On a 2,000 fee'], zones.map((z) => [NAMES[z], T[z].label, h.pct(T[z].rate), h.m(2000 * (1 + T[z].rate), T[z].cur as never, 0)]), 'Tax added to lawyers’ professional fees; amounts in local currency', ['l', 'l', 'r', 'r'])}
<p>British Columbia is the only province covered where both the federal GST and the provincial sales tax apply to legal services. In Ontario the single HST replaces both. These rates apply to the lawyer’s fees; for disbursements, tax depends on the item.</p>

<h2>The three ways lawyers charge</h2>
<h3>Hourly</h3>
<p>Time recorded in units, usually six minutes, at a rate that depends on seniority and location. In England and Wales the courts publish guideline rates, set out on ${h.a('solicitor-costs', 'solicitor costs')}.</p>
<h3>Flat fee</h3>
<p>A single price for a defined job: a conveyance, a will, an uncontested divorce, a consent order. Ask what is included and what triggers extra charges. For property purchases in Canada, see ${h.a('real-estate-lawyer-cost', 'real estate lawyer cost')}.</p>
<h3>Conditional or contingency</h3>
<p>You pay only if you win, within legal limits: ${h.a('no-win-no-fee-solicitors', 'no win no fee')} gives the rules country by country.</p>

<h2>Help if you cannot pay</h2>
<p>Legal aid exists in every country covered, with strict income limits and limited scope: check the money test on ${h.a('legal-aid', 'legal aid')}. Law centres, community legal clinics, university clinics and pro bono schemes help people who do not qualify.</p>
`;
    },
  },
});
