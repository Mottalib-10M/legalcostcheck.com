# Synthèse test naïf — tour 12 (2026-11-25)
| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Steve (small claims) | 8 | 8 | 7 |
| 2 Ellie (licenciement) | 8 | 7 | 8 |
| 3 Maureen (divorce, Pension Credit) | 7 | 7 | 8 |
| Moyenne | 7,7 | 7,3 | 7,7 |

Seuil ATTEINT : chaque note ≥ 7 et chaque moyenne ≥ 7.

Difficultés et décisions (à reprendre avant mise en ligne, aucune ne bloque le seuil) :
- 07 : résultat de l'exemple (« See below » / « Your answer: fill in above », ✓ et ✗) jugé en boucle par les trois testeurs → **non retenu** pour ce tour (seuil atteint) ; piste : une seule conclusion d'exemple, sans coche verte.
- 07 : fausse joie possible si « divorce » + test d'argent réussi → **non retenu** ce tour ; piste : ligne « Your money is under the limits. But legal aid pays for a divorce only if there has been abuse » quand la liste vaut divorce.
- 08 : £628 en gros avant le £0 → **non retenu** (carte déjà « usually £0 on Pension Credit »).
- Lettre type, coût du recouvrement, paie au mois, exemple 04 plus jeune, présélection emploi sur 09, renvois 07 ↔ 08, jargon des textes explicatifs, pays étrangers → **non retenu** (contenu juridique non audité ou refonte hors périmètre ; listé dans RAPPORT-CONSTRUCTION.md).
