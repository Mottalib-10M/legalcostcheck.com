# Synthèse test naïf — tour 6 (2026-11-25)
| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Claire (small claims) | 8 | 8 | 7 |
| 2 Callum (licenciement, Glasgow) | 8 | 7 | 8 |
| 3 Sandra (divorce, aide juridique) | 6 | 6 | 7 |
| Moyenne | 7,3 | 7,0 | 7,3 |

Seuil (chaque note ≥7, chaque moyenne ≥7) : moyennes atteintes, NON atteint pour Sandra (6/6).

Difficultés et décisions :
- 08 : Help with Fees non calculé, £628 en gros (Sandra) → **corrigé** : question « Do you get Pension Credit (Guarantee Credit)? » ; si oui, résultat « What you would pay, with Help with Fees : £0 », ligne de remise et rappel du tarif sans aide.
- 07 : carte « Example only / Example only » (Sandra, Claire, Callum) → **corrigé** : « Example person, not you : Over the limit » + « Fill in your own figures above to see your answer » ; rappel « Fill in yours below ».
- 07 : jargon des champs, abattement travail alors qu'elle ne travaille pas (Sandra) → **corrigé** : libellés simples (personne avec qui on divorce, revenus avant impôt, « Tax taken off… or don't know », « benefit based on your income ») + question « Are you working? ».
- Second cas senior capturé avec Pension Credit coché → **non retenu** : captures.mjs ignore une même page avec paramètres (déduplication par chemin) ; défaut trame signalé.
- 03 : carte du haut sans « Example », Écosse invisible, tableau aux dates nues, dates d'exemple différentes de 04 (Callum) → **corrigé**.
- Accueil : bouton GOV.UK avant « écrivez d'abord » (Claire) → **corrigé** : « Sent your letter and waited 14 days? Start your claim online… ».
- Modèle de lettre, ombudsman, montant du recouvrement, intérêts (Claire) → **non retenu** : contenu juridique nouveau non audité.
- Trois pages d'aide juridique (Sandra) → **non retenu** : libellés déjà clarifiés au tour 4.
- Fourchette d'honoraires d'avocat pour le divorce (Sandra) → **non retenu** : pas de barème officiel ; lien vers les taux horaires indicatifs.
- 04 : exemple 45 ans, champ des pertes (Callum) → **non retenu** (bandeau « Example (age 45…) » en tête depuis le tour 5).
