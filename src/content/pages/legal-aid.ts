import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'legal-aid', group: 'aid', order: 1, tool: 'aid', outil: { country: 'ew' },
  related: ['legal-aid-eligibility', 'legal-aid-family-law', 'no-win-no-fee-solicitors', 'lawyer-fees'],
  sources: ['laaMeans', 'keycard', 'crimeMeans', 'slab15', 'ieLab', 'laoCert', 'lanswIncome', 'nzLaElig', 'nzLaRepay'],
  en: {
    slug: 'legal-aid', nav: 'Legal aid: what it pays for', card: 'What legal aid covers in each country, who pays, and the money test.',
    title: 'Legal Aid 2026: Who Gets It in the UK, Ireland, Canada, NZ',
    description: 'Legal aid in England and Wales, Scotland, Ireland, Ontario, New South Wales and New Zealand: what it pays for, the income and savings limits, and repaying it.',
    h1: 'Legal aid: what it covers and who can get it',
    intro: 'Choose your country, enter your income and savings, and see whether you pass the money side of the legal aid test, before you spend time on an application.',
    resume: (h) => {
      const L = h.P.legalAid;
      return `Legal aid pays for a lawyer, or part of one, when you cannot afford it, but it rests on three tests, not one: your case must be of a type the scheme covers, it must have enough merit, and your income and savings must be under the limits. In England and Wales, civil legal aid is now mostly limited to family cases with abuse, housing possession and serious disrepair, debt secured on your home, immigration detention, mental health and community care; the money test caps gross income at ${h.m(L.ew.grossMonthly, 'GBP')} a month and disposable income at ${h.m(L.ew.disposableMonthly, 'GBP')}. Criminal legal aid is separate and wider. Ireland’s Legal Aid Board covers most civil and family matters for people with disposable income under ${h.m(L.ie.disposableLimit, 'EUR')} a year, always with a contribution. Ontario, New South Wales and New Zealand have their own tables, and New Zealand treats civil legal aid as a loan. The calculator checks the money test only; the legal aid body alone decides the rest.`;
    },
    faqs: (h) => [
      { q: 'Can I get legal aid for any legal problem?', open: true, a: 'No. Each country lists the types of case it funds. In England and Wales most money claims, employment disputes, personal injury and divorce without abuse are outside civil legal aid. Ireland and New Zealand fund a wider range of civil and family matters. Criminal defence is funded more widely everywhere, though usually with its own income test.' },
      { q: 'Do I have to pay legal aid back?', a: 'Sometimes. In England and Wales you may pay a monthly contribution from income, and if you win or keep money or property in the case, the Legal Aid Agency can recover its costs from it through the statutory charge. In Ireland you always pay a contribution. In New Zealand civil and family legal aid is a loan that may have to be repaid, partly or in full.' },
      { q: 'Are benefits counted as income for legal aid?', a: 'Some are and some are not. In England and Wales, receiving Universal Credit or certain other means-tested benefits passports you through the income test, though your capital is still checked. Disability and care benefits are generally disregarded. Elsewhere the rules differ, so list every benefit when you apply and let the legal aid body apply its own rules.' },
      { q: 'Where do I apply for legal aid?', a: 'Through a lawyer or advice organisation that holds a legal aid contract in England, Wales and Scotland, directly through a law centre of the Legal Aid Board in Ireland, through Legal Aid Ontario, Legal Aid NSW or the Ministry of Justice in New Zealand. Many offer a short free conversation to check whether your case is in scope before you fill in forms.' },
      { q: 'What if my income is just over the limit?', a: 'You may still be able to get help in other ways: fixed-fee advice, a law centre, a university law clinic, a trade union for work problems, or a no win no fee agreement for injury and employment claims. In Ireland and England and Wales, being slightly over the disposable income limit for a contribution band changes what you pay, not whether you qualify.' },
    ],
    body: (h) => {
      const L = h.P.legalAid;
      return `
<h2>What legal aid pays for, country by country</h2>
${h.repli('Compare the six schemes (England and Wales, Scotland, Ireland, Ontario, NSW, New Zealand)', h.table(['Country', 'Run by', 'Main civil matters covered', 'Money test'], [
  ['England and Wales', 'Legal Aid Agency', 'Family with abuse or child protection, housing possession, debt secured on the home, immigration detention, mental health, community care', `Gross income up to ${h.m(L.ew.grossMonthly, 'GBP')} a month, disposable up to ${h.m(L.ew.disposableMonthly, 'GBP')}, capital up to ${h.m(L.ew.capital, 'GBP')}`],
  ['Scotland', 'Scottish Legal Aid Board', 'Most civil matters, subject to merits', `Disposable income up to ${h.m(L.scot.civilDisposableYear, 'GBP')} a year`],
  ['Ireland', 'Legal Aid Board', 'Most civil and family law, not property disputes or debt collection', `Disposable income under ${h.m(L.ie.disposableLimit, 'EUR')} a year, capital under ${h.m(L.ie.capitalLimit, 'EUR')}`],
  ['Ontario', 'Legal Aid Ontario', 'Family, immigration and refugee, some civil through community clinics', `Gross family income under ${h.m(L.on.family[0], 'CAD')} for one person`],
  ['New South Wales', 'Legal Aid NSW', 'Family, some civil and criminal', `Net income of ${h.m(L.nsw.weeklyIncome, 'AUD')} a week or less`],
  ['New Zealand', 'Ministry of Justice', 'Family, civil, criminal; not divorce', `Gross income under ${h.m(L.nz.single[0], 'NZD')} a year for one person`],
], 'Legal aid schemes compared; each also applies a merits test', ['l', 'l', 'l', 'l']))}
<p>Criminal legal aid follows its own rules. In the magistrates’ court in England and Wales, an adjusted household income up to ${h.m(L.ewCrime.funded, 'GBP')} a year passes the means test outright and one above ${h.m(L.ewCrime.notFunded, 'GBP')} fails it; in between, a fuller assessment of disposable income decides. The Crown Court uses a different test, with contributions.</p>

<h2>The money test, in plain terms</h2>
<p>Every scheme starts from your household’s income, then removes certain costs: tax, rent or mortgage, childcare, and an allowance for a partner and children. What is left is your disposable income, compared with a limit. Savings and other assets are tested too, usually without counting your home up to a certain equity or the thing the case is about. The ${h.a('legal-aid-eligibility', 'eligibility page')} walks through the English calculation line by line.</p>

<h2>The merits test and scope</h2>
<p>Passing the money test is not enough. The legal aid body checks that your case is in scope and that it has a reasonable chance of success, or in family matters that it is reasonable to fund it. This is why the calculator always says “likely”: only a decision on a complete application is final. If you are refused, there is an appeal or review, and advice agencies can help with it.</p>

<h2>If you do not qualify</h2>
<p>For injury and employment claims, a ${h.a('no-win-no-fee-solicitors', 'no win no fee agreement')} is the usual alternative. For family matters, mediation is cheaper than a lawyer and is sometimes funded on its own. Otherwise, ask a solicitor for a fixed-fee first meeting or limited help with one step; ${h.a('lawyer-fees', 'lawyer fees')} explains how quotes are built.</p>
`;
    },
  },
});
