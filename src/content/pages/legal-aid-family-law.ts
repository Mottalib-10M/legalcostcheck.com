import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'legal-aid-family-law', group: 'aid', order: 3, tool: 'aid', outil: { country: 'ew', family: true },
  related: ['divorce-cost', 'legal-aid-eligibility', 'legal-aid', 'solicitor-costs'],
  sources: ['laaMeans', 'keycard', 'ieLab', 'ieLabContrib', 'laoCert', 'lanswIncome', 'nzLaElig', 'nzLaRepay'],
  en: {
    slug: 'legal-aid-family-law', nav: 'Legal aid for divorce and children', card: 'Family legal aid: abuse evidence, mediation, children cases and the money test.',
    title: 'Legal Aid for Family Law 2026: Abuse, Children and Mediation',
    description: 'Legal aid for family law: when divorce, children and money cases are funded, the domestic abuse evidence rule, free mediation and the income test with children.',
    h1: 'Legal aid for family law',
    intro: 'Legal aid for family law, for separating parents: check the money test with your children counted, then see which family cases the scheme in your country actually funds.',
    resume: (h) => {
      const L = h.P.legalAid.ew;
      const r = h.M.aidEW({ couple: false, children: 1, gross: 1900, tax: 160, housing: 700, childcare: 0, capital: 2000, passported: false, employed: true });
      return `Legal aid for family law in England and Wales was cut back in 2013 and now covers private family cases, such as divorce, money and arrangements for children, only when there is evidence of domestic abuse or of a risk of child abuse. Mediation is the exception: a first mediation meeting and the sessions that follow can be funded for anyone who passes the money test, and if one of you is eligible, the first joint session is free for both. Cases where a local authority seeks to take a child into care are funded for parents without a means test. For everyone else the money test applies, with an allowance of ${h.m(L.childAllowance, 'GBP')} a month for each child: a single parent with one child, earning ${h.m(1900, 'GBP')} gross and paying ${h.m(700, 'GBP')} rent, has ${h.m(r.disposable, 'GBP', 2)} of disposable income and ${r.verdict === 'no' ? 'is over the limit' : r.contribution ? `pays ${h.m(r.contribution, 'GBP', 2)} a month` : 'pays no contribution'}. Ireland’s Legal Aid Board funds most family cases, with a contribution, and New Zealand funds them as a loan.`;
    },
    faqs: (h) => [
      { q: 'What evidence of domestic abuse do I need for family legal aid?', open: true, a: 'In England and Wales the Legal Aid Agency accepts a list of documents, such as a protective injunction, a police caution or conviction, a letter from a doctor, a domestic violence support service or social services, or a finding of fact by a court. There is no time limit on the evidence. A legal aid solicitor will tell you which of your documents fits.' },
      { q: 'Is legal aid available for a divorce?', a: 'Rarely for the divorce itself, because most divorces are now simple online applications. Where there is evidence of abuse, legal aid can cover the divorce and the financial and children issues around it. In New Zealand legal aid is not available for the divorce order, though it can be for related matters such as care of children.' },
      { q: 'Is family mediation free?', a: 'It can be. In England and Wales, legal aid covers mediation for anyone who passes the money test, and the first meeting is free for both partners if one is eligible. Separately, the government’s family mediation voucher scheme has paid a set amount towards mediation in cases about children; check whether it is still open when you apply.' },
      { q: 'What if my ex-partner has legal aid and I do not?', a: 'You may have to represent yourself or pay privately. In England and Wales, a person accused of abuse cannot cross-examine the other party in person in family proceedings; the court can appoint a qualified legal representative for that part of the hearing at public expense. Ask the court about this early.' },
      { q: 'Does child maintenance count as income?', a: `Maintenance you receive for yourself or your children counts as income in England and Wales, and maintenance you pay is deducted. Child Benefit is counted in some schemes and not others. The allowance per child, ${h.m(h.P.legalAid.ew.childAllowance, 'GBP')} a month in England and Wales, is deducted either way.` },
    ],
    body: (h) => `
<h2>Legal aid for family law cases, by type</h2>
${h.table(['Case', 'England and Wales', 'Ireland', 'New Zealand'], [
  ['Children taken into care (public law)', 'Free for parents, no means test', 'Funded, contribution', 'Funded'],
  ['Arrangements for children (private law)', 'Only with abuse or child-protection evidence', 'Funded, contribution', 'Funded, may be repayable'],
  ['Divorce and finances', 'Only with abuse evidence', 'Funded, contribution', 'Not for the divorce order'],
  ['Mediation', 'Funded if you pass the money test', 'Free family mediation service', 'Family dispute resolution, often funded'],
  ['Protective orders', 'Funded; limits can be waived', 'Funded', 'Funded'],
], 'Family legal aid by type of case; merits test applies', ['l', 'l', 'l', 'l'])}

<h2>The money test with children</h2>
<p>Children change the result more than people expect. In England and Wales each dependent child brings a deduction of ${h.m(h.P.legalAid.ew.childAllowance, 'GBP')} a month from disposable income, childcare you pay to work is deducted in full, and the housing cap no longer applies once you have a dependant. The gross income limit of ${h.m(h.P.legalAid.ew.grossMonthly, 'GBP')} a month rises by ${h.m(h.P.legalAid.ew.grossPerExtraChild, 'GBP')} for each child beyond the ${h.P.legalAid.ew.childrenIncluded}th. In Ireland each dependant brings ${h.m(h.P.legalAid.ie.dependantAllowance, 'EUR')} a year, and childcare costs are deducted up to ${h.m(h.P.legalAid.ie.childcarePerChild, 'EUR')} per child. In Ontario the income limit for a family certificate rises with family size, from ${h.m(h.P.legalAid.on.family[0], 'CAD')} for one person to ${h.m(h.P.legalAid.on.family[2], 'CAD')} for three.</p>

<h2>Protective injunctions</h2>
<p>For a non-molestation or occupation order in England and Wales, the income and capital limits can be waived, though a contribution may still be asked. Do not let the money test stop you applying: tell the solicitor at once that you need protection.</p>

<h2>Without legal aid</h2>
<p>Many separating couples manage with mediation, a fixed-fee order recording their financial agreement, and the online divorce service. The ${h.a('divorce-cost', 'divorce cost page')} gives the court fees, and ${h.a('solicitor-costs', 'solicitor costs')} the hourly rates courts consider reasonable. To check the English money test step by step, see ${h.a('legal-aid-eligibility', 'legal aid eligibility')}.</p>
`,
  },
});
