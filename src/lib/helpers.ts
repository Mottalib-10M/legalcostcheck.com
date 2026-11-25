/** Fabrique les outils d'écriture (`Helpers`) passés au texte de chaque page. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { P } from './engine/params';
import type { SourceKey } from './engine/params';
import * as M from './engine/index';
import type { Helpers } from './guide-types';
import { formatNumber, formatPercent, displayDate } from './format';
import { money } from './money';
import { BUILD_TODAY } from './today';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');

export function helpers(lang: Locale): Helpers {
  return {
    lang, P, M, today: BUILD_TODAY,
    a: (id, text) => (ROUTES.some((r) => r.id === id) ? `<a href="${route(id, lang)}">${text}</a>` : text),
    m: (n, cur, d) => money(n, cur, d ?? (Number.isInteger(n) ? 0 : 2)),
    num: (n, d = 0) => formatNumber(n, d, lang),
    pct: (x, d = 0) => formatPercent(x, d, lang),
    date: (iso) => displayDate(iso, 'en-GB'),
    src: (key: SourceKey, text?: string) => `<a href="${P.sources[key].url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? P.sources[key].label.en}</a>`,
    repli: (summary, html) => `<details class="my-6 rounded-lg border border-navy-200 bg-white px-4 py-3"><summary class="cursor-pointer font-semibold text-accent-700 underline">${summary}</summary>${html}</details>`,
    table: (headers, rows, caption, align = []) => {
      const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
      return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b border-navy-300 bg-navy-50 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, ri) => `<tr class="${ri % 2 ? 'bg-navy-50/40' : ''}">${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(formatNumber(c, 0, lang)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
  };
}
