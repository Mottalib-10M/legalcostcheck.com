import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'legal-aid-eligibility', group: 'aid', order: 2, tool: 'aid', outil: { country: 'ew' },
  related: ['legal-aid', 'legal-aid-family-law', 'divorce-cost', 'court-fees'],
  sources: ['laaMeans', 'keycard', 'ieLab', 'ieLabContrib', 'laoCert', 'laoDuty', 'lanswIncome', 'lanswAssets', 'nzLaElig'],
  en: {
    slug: 'legal-aid-eligibility', nav: 'Can I get legal aid? (money test)', card: 'The civil legal aid money test, line by line, with the monthly contribution.',
    title: 'Legal Aid Eligibility 2026: Income and Savings Limits Check',
    description: 'Check legal aid eligibility: gross and disposable income limits, allowances for a partner and children, the savings limit and the monthly contribution you pay.',
    h1: 'Legal aid eligibility: the income and savings test',
    intro: 'Check your legal aid eligibility in a few questions about your money. You see whether you are under the limits, and whether you would pay part of the cost.',
    resume: (h) => {
      const L = h.P.legalAid.ew;
      const r = h.M.aidEW({ couple: false, children: 0, gross: 1900, tax: 160, housing: 700, childcare: 0, capital: 2000, passported: false, employed: true });
      return `Legal aid eligibility in England and Wales is decided by a means test set out in the Legal Aid Agency’s ${L.keycard}, in force from ${h.date(L.from)}. First, gross household income must not exceed ${h.m(L.grossMonthly, 'GBP')} a month, a limit that rises by ${h.m(L.grossPerExtraChild, 'GBP')} for each child beyond the ${L.childrenIncluded}th. Second, disposable income, after income tax and National Insurance, housing, childcare and fixed allowances for a partner (${h.m(L.partnerAllowance, 'GBP')}) and each child (${h.m(L.childAllowance, 'GBP')}), must not exceed ${h.m(L.disposableMonthly, 'GBP')}. Third, savings and other capital must not exceed ${h.m(L.capital, 'GBP')}. Between the lower and upper disposable income limits you qualify with a monthly contribution. <!--ex-->A single worker earning ${h.m(1900, 'GBP')} a month gross, paying ${h.m(160, 'GBP')} tax and ${h.m(700, 'GBP')} rent, has ${h.m(r.disposable, 'GBP', 2)} of disposable income because rent counts only up to ${h.m(L.housingCapSingle, 'GBP')}, and would pay ${h.m(r.contribution, 'GBP', 2)} a month.<!--/ex-->`;
    },
    faqs: (h) => [
      { q: 'Is my partner’s income counted for legal aid?', open: true, a: 'Yes, if you live together as a couple, unless your partner is the other side in the case or there is a conflict of interest, such as in a domestic abuse case against them. In that situation only your own income and capital are assessed. The same rule applies in most legal aid schemes, including Ireland’s.' },
      { q: 'Does my home count as capital?', a: `Your main home counts only for the equity above set disregards, after the mortgage, in England and Wales; the property in dispute is ignored altogether. Savings, shares, a second home and money owed to you do count. The capital limit is ${h.m(h.P.legalAid.ew.capital, 'GBP')} for most civil cases.` },
      { q: 'How is the monthly contribution worked out?', a: 'In England and Wales, disposable income above the first band limit is split into bands, and a fixed percentage of each band is payable each month for as long as the case lasts. The calculator applies the bands of the current keycard. Capital above a lower threshold can also be asked for as a lump sum contribution.' },
      { q: 'Which benefits passport me through the income test?', a: 'In England and Wales: Universal Credit, Income Support, income-based Jobseeker’s Allowance, income-related Employment and Support Allowance and the Guarantee Credit of Pension Credit. With one of them you skip the income test, but your capital is still checked unless you receive the Guarantee Credit.' },
      { q: 'How are the Irish and New Zealand tests different?', a: `Ireland works on a year’s disposable income, with the Board’s own allowances, and you always pay a contribution, at least ${h.m(h.P.legalAid.ie.minAid, 'EUR')} for representation. New Zealand looks at gross income for the household size, and civil or family aid may have to be repaid. Choose the country in the calculator to apply its limits.` },
    ],
    body: (h) => {
      const L = h.P.legalAid.ew;
      return `
<h2>Legal aid eligibility in England and Wales, step by step</h2>
<ol>
<li><strong>On certain benefits?</strong> If you get Universal Credit, Pension Guarantee Credit or another benefit that lets you skip the income check (a “passporting” benefit), the income check is skipped: only your savings are checked.</li>
<li><strong>Gross income.</strong> Add all household income before tax. If it is above ${h.m(L.grossMonthly, 'GBP')} a month (more with five or more children), you are not eligible.</li>
<li><strong>Money left after essentials (disposable income).</strong> Deduct income tax and National Insurance, rent or mortgage (capped at ${h.m(L.housingCapSingle, 'GBP')} if you live alone with no dependants), childcare you pay so that you can work, maintenance you pay, ${h.m(L.employmentAllowance, 'GBP')} if you work, ${h.m(L.partnerAllowance, 'GBP')} for a partner and ${h.m(L.childAllowance, 'GBP')} per dependent child.</li>
<li><strong>Compare.</strong> Up to the first contribution band: no contribution. Up to ${h.m(L.disposableMonthly, 'GBP')}: eligible with a contribution. Above: not eligible.</li>
<li><strong>Capital.</strong> Up to ${h.m(L.capital, 'GBP')} for most civil cases (${h.m(L.capitalImmigration, 'GBP')} for some immigration matters).</li>
</ol>

<h2>Contribution bands</h2>
${h.table(['Disposable income a month', 'Contribution'], L.bands.map((b, i) => {
  const next = L.bands[i + 1];
  return [next ? `${h.m(b.from, 'GBP')} to ${h.m(next.from - 1, 'GBP')}` : `${h.m(b.from, 'GBP')} to ${h.m(L.disposableMonthly, 'GBP')}`, `${b.fixed ? `${h.m(b.fixed, 'GBP', 2)} + ` : ''}${h.pct(b.rate)} of income over ${h.m(b.over, 'GBP')}`];
}), `Official Legal Aid Agency table, from ${h.date(L.from)}; no contribution is asked below the first band. Each band’s percentage is worked out on income above a figure a little below the band’s start, as the official table does.`, ['l', 'l'])}

${h.repli('Ireland, Ontario, New South Wales or New Zealand: the limits', `<p><strong>Ireland:</strong> disposable income under ${h.m(h.P.legalAid.ie.disposableLimit, 'EUR')} a year and capital under ${h.m(h.P.legalAid.ie.capitalLimit, 'EUR')}, after allowances of ${h.m(h.P.legalAid.ie.partnerAllowance, 'EUR')} for a spouse or partner and ${h.m(h.P.legalAid.ie.dependantAllowance, 'EUR')} per dependant, and housing costs up to ${h.m(h.P.legalAid.ie.housingCap, 'EUR')}.</p>
${h.table(['Household size', 'Ontario, family certificate (gross a year)', 'New Zealand, single applicant (gross a year)'], h.P.legalAid.on.family.map((v, i) => [i === 4 ? '5 or more' : String(i + 1), h.m(v, 'CAD'), h.m(h.P.legalAid.nz.single[i], 'NZD')]), 'Income limits by household size', ['l', 'r', 'r'])}
<p><strong>New South Wales:</strong> net assessable income of ${h.m(h.P.legalAid.nsw.weeklyIncome, 'AUD')} a week or less, and assets of no more than ${h.m(h.P.legalAid.nsw.assets, 'AUD')} after exemptions, which include home equity up to ${h.m(h.P.legalAid.nsw.homeEquity, 'AUD')}. The calculator checks income only.</p>`)}

<h2>Evidence to gather</h2>
<p>Three months of payslips and bank statements for you and any partner, proof of benefits, your tenancy or mortgage statement, childcare invoices and statements for savings. Missing evidence is the most common reason for delay. For family cases, see ${h.a('legal-aid-family-law', 'legal aid for family law')}; for an overview of what is covered, ${h.a('legal-aid', 'legal aid')}.</p>
`;
    },
  },
});
