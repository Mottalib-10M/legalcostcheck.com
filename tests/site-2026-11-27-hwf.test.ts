/** Tour 14 (2026-11-27) : la FAQ du divorce et l'outil disent la même chose pour Help with Fees (frais de base, £0 sur
 *  Pension Credit, seuil d'épargne lu sur GOV.UK) ; la condition de la lettre de 14 jours passe avant Money Claim Online. */
import { describe, expect } from 'vitest';
import { itDist, lireDist } from './_dist';
import P from '../src/data/params-2026.json';

const txt = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&#39;|&rsquo;/g, '’').replace(/[\s  ]+/g, ' ');
const gbp = (x: number) => `£${x.toLocaleString('en-GB')}`;

describe('Help with Fees : FAQ et outil d’accord', () => {
  const page = txt(lireDist('dist/en/divorce-cost/index.html'));
  itDist('la FAQ donne le frais, le £0 et le seuil d’épargne', () => {
    expect(page).toContain(`pay the ${gbp(P.divorce.ew.fee)} court fee`);
    expect(page).not.toContain('pay only the');
    expect(page).toContain(`savings under ${gbp(P.helpWithFees.savings)} (${gbp(P.helpWithFees.savings66)} if you or your partner are 66 or over), Help with Fees usually brings it to £0`);
  });
  itDist('l’outil (exemple, sans Pension Credit) cite le même seuil, plus « little savings »', () => {
    expect(page).toContain(`savings under ${gbp(P.helpWithFees.savings)}`);
    expect(page).not.toMatch(/little savings/);
  });
});

describe('Petite créance : la lettre avant le bouton', () => {
  itDist('« First, send a letter » précède le bouton d’étape suivante', () => {
    const h = lireDist('dist/en/court-fees/index.html');
    const i = h.indexOf('First, send a letter'), j = h.indexOf('data-etape-suivante');
    expect(i).toBeGreaterThan(0);
    expect(i).toBeLessThan(j);
  });
});
