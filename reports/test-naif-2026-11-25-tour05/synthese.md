# Synthèse test naïf — tour 5 (2026-11-25)
| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Helen (small claims) | 8 | 8 | 8 |
| 2 Ryan (licenciement) | 7 | 7 | 8 |
| 3 Patricia (divorce, aide juridique) | 6 | 5 | 7 |
| Moyenne | 7,0 | 6,7 | 7,7 |

Seuil (chaque note ≥7, chaque moyenne ≥7) : NON atteint (Patricia).

Difficultés et décisions :
- 07 : résultat « Your answer / Type your own figures » lu comme absence de réponse ou bug (Patricia, Helen, Ryan) → **corrigé** : « Example only (not you) » + « This example person: over the limit. Change the figures above to see your own answer. »
- 07 : méfiance à taper ses revenus (Patricia) → **corrigé** : « What you type stays on your phone. Nothing is saved or sent. »
- 07 : branche « sans violence » (Patricia) → **corrigé** : « What can help you is Help with Fees… ».
- 07 : 1 900 − 160 − 700 ≠ 1 150 (Patricia) → **corrigé** : lignes « Rent counted (the most allowed when you live alone) » et « Allowance for working, taken off » (valeur exposée par le moteur, `housingCounted`).
- 07 : liste d'allocations, trois noms de Pension Credit, « capped… dependants » (Patricia) → **corrigé** : question courte « Pension Credit (Guarantee Credit), Universal Credit or another means-tested benefit? » + aide ; « If you live alone with no children, we count at most £545 ».
- 08 : coût du partage absent du résultat (Patricia) → **corrigé** : « Need to split a house, savings or a work pension? Add £62 if you both agree, £321 if not ».
- 03 : gros bouton vers le gain au lieu d'Acas (Ryan) → **corrigé** : gros bouton « Contact Acas now », lien « Then: what could you win? » ; Acas expliqué dans la question ; aide « Usually your last day of employment ».
- 04 : £20,200 sans le mot exemple, paie variable (Ryan) → **corrigé** : « Example (age 45, 6 years, £650 a week): possible award » ; aide « Hours vary? Use your average over the last 12 weeks ».
- Recouvrement non chiffré, intérêts 8 % (Helen) → **non retenu** : montants non audités.
- Help with Fees : mini-test ou seuils (Patricia) → **non retenu** pour ce tour : barème complexe, non audité ; lien officiel conservé.
- Champ des pertes en deux champs (Ryan) → **non retenu** : aide déjà présente.
- Menu sans entrée « calculateur » / doublon Court fees (Helen) → **non retenu** (structure SEO).
