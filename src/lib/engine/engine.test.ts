import { describe, it, expect } from 'vitest';
import { claimCost, bandFee, JURIS, JURIS_IDS } from './courts';
import { aidEW, aidIE, aidNZ, aidON, aidNSW, contributionEW, nzThreshold, onLimit } from './legalaid';
import { nwnf } from './nwnf';
import { etDeadline, unfairAward, addMonths, limitMonths, canClaimUnfair } from './work';
import { ghr, bill, taxRate } from './fees';

const base = { couple: false, children: 0, gross: 0, tax: 0, housing: 0, childcare: 0, capital: 0, passported: false, employed: false };

describe('court fees', () => {
  it('England and Wales issue fee at each band boundary (EX50)', () => {
    expect(claimCost('ew', 300).issue).toBe(35);
    expect(claimCost('ew', 300.01).issue).toBe(50);
    expect(claimCost('ew', 1000).issue).toBe(70);
    expect(claimCost('ew', 5000).issue).toBe(205);
    expect(claimCost('ew', 10000).issue).toBe(455);
    expect(claimCost('ew', 10000.01).issue).toBe(500);
    expect(claimCost('ew', 50000).issue).toBe(2500);
    expect(claimCost('ew', 200000).issue).toBe(10000);
    expect(claimCost('ew', 1e6).issue).toBe(10000);
  });
  it('hearing fees and total', () => {
    const c = claimCost('ew', 4000);
    expect(c.hearing).toBe(346);
    expect(c.total).toBe(205 + 346);
    expect(claimCost('ew', 20000).hearing).toBe(619);
    expect(claimCost('ew', 30000).hearing).toBe(1334);
  });
  it('online fee counts when lower (BC tribunal)', () => {
    const c = claimCost('bc_crt', 2000);
    expect(c.issue).toBe(100); expect(c.issueOnline).toBe(75); expect(c.cheapest).toBe(75);
  });
  it('flags claims over the limit', () => {
    expect(claimCost('ie', 2000).overLimit).toBe(false);
    expect(claimCost('ie', 2000.01).overLimit).toBe(true);
    expect(claimCost('vic', 1e6).overLimit).toBe(false);
  });
  it('NZ Disputes Tribunal bands and flat NSW fee', () => {
    expect(claimCost('nz', 1999).issue).toBe(62);
    expect(claimCost('nz', 2000).issue).toBe(124);
    expect(claimCost('nz', 30000).issue).toBe(248);
    expect(claimCost('nz', 30001).issue).toBe(496);
    expect(claimCost('nsw', 100).issue).toBe(claimCost('nsw', 20000).issue);
  });
  it('every jurisdiction has sources and a positive fee', () => {
    for (const id of JURIS_IDS) {
      expect(JURIS[id].sources.length).toBeGreaterThan(0);
      expect(claimCost(id, 1000).cheapest).toBeGreaterThan(0);
    }
  });
  it('bandFee with percentage, floor and cap', () => {
    expect(bandFee([{ upTo: null, pct: 0.1, min: 50, cap: 80 }], 100)).toBe(50);
    expect(bandFee([{ upTo: null, pct: 0.1, min: 50, cap: 80 }], 1000)).toBe(80);
  });
});

describe('legal aid', () => {
  it('England and Wales: gross limit, housing cap, contribution', () => {
    expect(aidEW({ ...base, gross: 2700 }).verdict).toBe('no');
    const r = aidEW({ ...base, gross: 1900, tax: 160, housing: 700, capital: 2000, employed: true });
    expect(r.disposable).toBeCloseTo(1900 - 160 - 545 - 45, 2);
    expect(r.verdict).toBe('no'); // 1150 > 733
    const s = aidEW({ ...base, gross: 1200, tax: 50, housing: 600, employed: true, children: 1 });
    expect(s.disposable).toBeCloseTo(1200 - 50 - 600 - 45 - 381.86, 2);
    expect(s.verdict).toBe('free');
  });
  it('England and Wales contribution bands', () => {
    expect(contributionEW(315)).toBe(0);
    expect(contributionEW(400)).toBeCloseTo((400 - 311) * 0.35, 2);
    expect(contributionEW(500)).toBeCloseTo(53.9 + (500 - 465) * 0.45, 2);
    expect(contributionEW(700)).toBeCloseTo(121.85 + (700 - 616) * 0.7, 2);
  });
  it('England and Wales capital and passporting', () => {
    expect(aidEW({ ...base, gross: 500, capital: 8001 }).verdict).toBe('no');
    expect(aidEW({ ...base, gross: 5000, passported: true, capital: 100 }).verdict).toBe('passported');
  });
  it('gross limit rises after the 4th child', () => {
    expect(aidEW({ ...base, gross: 2657 + 222, children: 5 }).reason).not.toBe('gross');
    expect(aidEW({ ...base, gross: 2657 + 223, children: 5 }).reason).toBe('gross');
  });
  it('Ireland, Ontario, NSW, New Zealand', () => {
    expect(aidIE({ ...base, gross: 15000 }).verdict).not.toBe('no');
    expect(aidIE({ ...base, gross: 30000 }).verdict).toBe('no');
    expect(onLimit(false, 0)).toBe(18795);
    expect(onLimit(true, 3)).toBe(50803);
    expect(aidON({ ...base, gross: 18794 }).verdict).toBe('free');
    expect(aidON({ ...base, gross: 18795 }).verdict).toBe('no');
    expect(aidNSW({ ...base, gross: 450 }).verdict).toBe('free');
    expect(aidNSW({ ...base, gross: 451 }).verdict).toBe('no');
    expect(nzThreshold(false, 0)).toBe(28984);
    expect(aidNZ({ ...base, gross: 50000 }).verdict).toBe('no');
  });
});

describe('no win no fee', () => {
  it('PI cap excludes future losses', () => {
    const r = nwnf({ regime: 'ew_pi', damages: 60000, futureLoss: 40000, askPct: 25, extras: 0, legalCosts: 0 });
    expect(r.cap).toBe(5000); expect(r.keep).toBe(55000);
  });
  it('agreement above cap is cut down', () => {
    const r = nwnf({ regime: 'ew_dba_emp', damages: 10000, futureLoss: 0, askPct: 40, extras: 0, legalCosts: 0 });
    expect(r.capped).toBe(true); expect(r.charged).toBe(3500);
  });
  it('Ireland takes nothing, Queensland caps uplift on costs', () => {
    expect(nwnf({ regime: 'ie', damages: 10000, futureLoss: 0, askPct: 25, extras: 0, legalCosts: 0 }).keep).toBe(10000);
    expect(nwnf({ regime: 'au', damages: 50000, futureLoss: 0, askPct: 30, extras: 0, legalCosts: 8000 }).charged).toBe(2000);
  });
  it('Ontario fee never exceeds the recovery', () => {
    expect(nwnf({ regime: 'ca_on', damages: 10000, futureLoss: 0, askPct: 120, extras: 0, legalCosts: 0 }).charged).toBe(10000);
  });
});

describe('employment tribunal', () => {
  it('time limit switches to 6 months on 1 October 2026', () => {
    expect(limitMonths('2026-09-30')).toBe(3);
    expect(limitMonths('2026-10-01')).toBe(6);
    expect(etDeadline('2026-10-15').primary).toBe('2027-04-14');
    expect(addMonths('2026-08-31', 1)).toBe('2026-09-30');
  });
  it('early conciliation pause and one-month rule', () => {
    const a = etDeadline('2026-10-15', '2026-11-01', '2026-11-20');
    expect(a.paused).toBe(19); expect(a.final).toBe('2027-05-03'); expect(a.oneMonthRule).toBe(false);
    const b = etDeadline('2026-10-15', '2027-04-05', '2027-04-10');
    expect(b.final).toBe('2027-05-10'); expect(b.oneMonthRule).toBe(true);
    expect(etDeadline('2026-10-15', '2027-05-01', '2027-05-20').ecValid).toBe(false);
  });
  it('basic award by age and the week cap', () => {
    expect(unfairAward(45, 6, 650, 0, '2026-06-01').basic).toBe(650 * (4 * 1.5 + 2)); // 4 years aged 41+, 2 years aged 39-40
    expect(unfairAward(30, 30, 2000, 0, '2026-06-01').weekUsed).toBe(751);
  });
  it('compensatory cap, removed from 2027', () => {
    expect(unfairAward(45, 6, 500, 200000, '2026-06-01').compensatory).toBe(26000);
    expect(unfairAward(45, 6, 5000, 200000, '2026-06-01').compensatory).toBe(123543);
    expect(unfairAward(45, 6, 500, 200000, '2027-01-01').compensatory).toBe(200000);
  });
});

describe('fees', () => {
  it('guideline rates and tax', () => {
    expect(ghr('London 1', 'A')).toBe(579);
    expect(ghr('National 2', 'D')).toBe(142);
    expect(bill(10, 247, 0, 'uk').total).toBeCloseTo(2964, 2);
    expect(taxRate('bc')).toBe(0.12);
  });
});

describe('can I claim unfair dismissal?', () => {
  it('needs 2 years before 2027, 6 months from 1 January 2027', () => {
    expect(canClaimUnfair('mid', '2026-11-01')).toBe(false);
    expect(canClaimUnfair('long', '2026-11-01')).toBe(true);
    expect(canClaimUnfair('mid', '2027-01-01')).toBe(true);
    expect(canClaimUnfair('short', '2027-02-01')).toBe(false);
  });
});
