import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const D = (h: Helpers) => h.P.divorce as Record<string, { name: string; cur: string; fee: number; consent?: number; contested?: number; hearing?: number; reduced?: number; fee2027?: number; separation?: string }>;
const fd = (h: Helpers, k: string) => { const x = D(h)[k]; return x.fee ? h.m(x.fee + (x.hearing ?? 0), x.cur as never) : 'no fee'; };

export default defineGuide({
  id: 'divorce-cost', group: 'aid', order: 4, tool: 'divorce', outil: { juris: 'ew' },
  related: ['legal-aid-family-law', 'lawyer-fees', 'court-fees', 'solicitor-costs'],
  sources: ['ex50fam', 'divorceApply', 'hwf', 'scotFees', 'ssi2026', 'niDivorce', 'ieDivorce', 'ieDivorceWho', 'onDivorceFees', 'divorceAct', 'fcfcoaFees', 'nzFees', 'nzDivorce'],
  en: {
    slug: 'divorce-cost', nav: 'Divorce cost', card: 'Court fees to divorce in eight jurisdictions, with financial orders and lawyer time.',
    title: 'Divorce Cost 2026: Court Fees in the UK, IE, CA, AU and NZ',
    description: 'Divorce cost in court fees in England and Wales, Scotland, NI, Ireland, Ontario, Australia and New Zealand, plus financial orders and lawyer hours if needed.',
    h1: 'Divorce cost: the court fees, then the lawyer',
    intro: 'Pick where you divorce, say whether money and property need a court order, and add lawyer hours if you will use one: you get the total. Legal aid for divorce is rare, except where there is domestic abuse.',
    resume: (h) => {
      const x = D(h);
      return `The court fee is the one fixed part of a divorce cost; everything else depends on how much you and your spouse agree. In England and Wales the application costs ${fd(h, 'ew')}, and a financial order costs ${h.m(x.ew.consent ?? 0, 'GBP')} more if you agree it or ${h.m(x.ew.contested ?? 0, 'GBP')} if you do not. A simplified divorce in Scotland costs ${fd(h, 'scot')}, rising to ${h.m(x.scot.fee2027 ?? 0, 'GBP')} on 1 April 2027. In Northern Ireland the petition and hearing together come to ${fd(h, 'ni')}. Ireland charges no court fee for a Circuit Court divorce, but you must have lived apart for ${x.ie.separation}. In Ontario the two court fees total ${fd(h, 'on')}; Australia’s Federal Circuit and Family Court charges ${fd(h, 'au')}, or ${h.m(x.au.reduced ?? 0, 'AUD')} with a concession; New Zealand charges ${fd(h, 'nz')}. A lawyer on a contested case can multiply these figures many times over, which is why most couples settle money matters by agreement.`;
    },
    faqs: (h) => [
      { q: 'Can I divorce without a solicitor in England and Wales?', open: true, a: `Yes. Since no-fault divorce began in April 2022, most couples apply online themselves and pay the ${fd(h, 'ew')} court fee. On Pension Credit (Guarantee Credit) with savings under ${h.m(h.P.helpWithFees.savings, 'GBP')} (${h.m(h.P.helpWithFees.savings66, 'GBP')} if you or your partner are 66 or over), Help with Fees usually brings it to £0. A solicitor becomes useful when there is a house, pensions or a business to divide, because a divorce alone does not end financial claims between you: that needs a financial order, agreed or decided by the court.` },
      { q: 'Who pays the divorce court fee?', a: 'The person who applies pays it, or both if you apply jointly, in which case you can split it as you like. Either spouse on a low income can apply for Help with Fees in England and Wales; in a joint application both must qualify for the fee to be reduced. Courts rarely order the other spouse to repay the fee in a no-fault divorce.' },
      { q: 'How long must we be separated before divorcing?', open: true, a: `It depends on the country. England and Wales needs none, but builds waiting periods of about six months into the process. A simplified divorce in Scotland needs ${D(h).scot.separation}; Northern Ireland, ${D(h).ni.separation}. Ireland requires ${D(h).ie.separation}, Canada one year, Australia twelve months and New Zealand ${D(h).nz.separation}.` },
      { q: 'Is a consent order worth paying for if we agree everything?', a: `Usually yes. Without a court order, your former spouse can still bring a financial claim years later, even after you have each rebuilt your finances. An agreed order makes the settlement binding for a fee of ${h.m(D(h).ew.consent ?? 0, 'GBP')} in England and Wales or ${h.m(D(h).au.consent ?? 0, 'AUD')} in Australia; a solicitor usually drafts it for a fixed fee.` },
      { q: 'What does a contested divorce cost?', a: 'A contested financial case can cost each side tens of thousands in legal fees, because of the hearings, disclosure and expert valuations. Court fees are a small part of it. Mediation, which in England and Wales is a required first step before most financial applications, is far cheaper and keeps the decisions with you.' },
    ],
    body: (h) => {
      const x = D(h);
      return `
<h2>Court fees to divorce, by country</h2>
${h.repli('Compare divorce court fees in every country covered', h.table(['Where', 'Court fees to divorce', 'Agreed financial order', 'Separation first'],
  Object.keys(x).map((k) => [x[k].name, fd(h, k), x[k].consent ? h.m(x[k].consent!, x[k].cur as never) : '—', x[k].separation ?? (k === 'ew' ? 'none' : 'depends on the ground')]),
  'Court fees in force today; lawyers’ fees not included', ['l', 'r', 'r', 'l']))}
<p>Scotland’s fees rise on 1 April 2027 under the Sheriff Court Fees Order 2026: ${h.m(x.scot.fee2027 ?? 0, 'GBP')} for a simplified divorce and ${h.m(x.scotOrd.fee2027 ?? 0, 'GBP')} for an ordinary action. Ontario’s total combines the ${h.m(x.on.fee, 'CAD')} fee to file the application and the ${h.m(x.on.hearing ?? 0, 'CAD')} fee to place it on the list for a hearing.</p>

<h2>The parts that cost more than the court</h2>
<h3>Financial orders</h3>
<p>Dividing a house, savings and pensions is where costs rise. If you agree, a solicitor drafts a consent order and the court approves it on paper; if you do not, each of you files full financial disclosure and the court holds hearings. In England and Wales the court fee for a contested financial application is ${h.m(x.ew.contested ?? 0, 'GBP')}, but the legal fees are the real cost: see ${h.a('solicitor-costs', 'solicitor costs')} for typical hourly rates.</p>
<h3>Children</h3>
<p>Arrangements for children are usually settled outside court. If they cannot be, an application to the family court has its own fee, and in England and Wales you must normally attend a mediation information meeting first.</p>
<h3>Legal aid</h3>
<p>Legal aid for divorce itself is rare. In England and Wales it is mostly limited to cases with evidence of domestic abuse or child protection concerns, subject to the means test. Ireland’s Legal Aid Board does cover family law, with a contribution. The ${h.a('legal-aid-family-law', 'Legal aid for divorce and children page')} checks the money test.</p>

<h2>Keeping the cost down</h2>
<ul>
<li>Apply online where you can: forms are checked as you fill them in, which avoids rejected applications.</li>
<li>Agree money and children through mediation or a collaborative process before going near a court.</li>
<li>Ask for a fixed fee for the consent order; many firms offer one.</li>
<li>Check fee waivers: Help with Fees in England and Wales, a reduced fee in Australia for concession card holders or financial hardship.</li>
</ul>
`;
    },
  },
});
