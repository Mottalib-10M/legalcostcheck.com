# Plan de test — legalcostcheck.com (tour 14, 2026-11-27 soir, correction de fond Help with Fees + portage D6-D9)

Site d'une langue (`/en/`, en-GB). Outils maison (`src/components/lc/`), ids de champ `outil-<page>-<champ>`.
Boutons Oui / Non (Toggle) : `[data-choix=<valeur>]`, à cibler par leur groupe
`[aria-labelledby=outil-<page>-<champ>-label] [data-choix="1"]` (deux Toggle d'une page ont les mêmes valeurs).

Commande (un seul passage du verrou) :
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh . auto reports/test-naif-2026-11-27-tour14/captures \
  --langue=en-GB --site=legalcostcheck.com / \
  --neuf '/en/court-fees/|taper=#outil-court-fees-amt=1850' \
  --neuf '/en/employment-tribunal-claim/|taper=#outil-employment-tribunal-claim-ev=2026-11-06' \
  --neuf '/en/divorce-cost/|cliquer=[aria-labelledby=outil-divorce-cost-pc-label] [data-choix="1"]' \
  --neuf '/en/legal-aid-eligibility/|choisir=#outil-legal-aid-eligibility-dv=0|cliquer=[aria-labelledby=outil-legal-aid-eligibility-pass-label] [data-choix="1"]'
```

| # | Persona | Cas tapé (téléphone neuf) | Ce qu'on doit voir |
|---|---|---|---|
| 1 | Cœur de cible, 46 ans, Leeds : un artisan lui doit 1 850 £ | court-fees, montant 1 850 | frais du tribunal pour 1 850 £, mention d'exemple partie, « First, send a letter… Then: » au-dessus du bouton Money Claim Online |
| 2 | Jeune, 24 ans, Bristol : licencié le 6 novembre 2026 après 2 ans et 4 mois, Acas pas encore contacté | employment-tribunal-claim, date 2026-11-06 | « Can you claim? Yes », dernier jour, bouton Acas |
| 3 | Senior, 63 ans, Sunderland : Pension Credit, divorce sans violence, rien à partager | divorce-cost, Pension Credit = Yes | 0 £ avec Help with Fees en gros, seuil d'épargne (£4,250 / £16,000 à 66 ans), bouton « apply for Help with Fees (GOV.UK) » et la phrase du numéro de référence ; la FAQ dit £628 puis £0 avec Help with Fees |
| 4 | (référence) aide juridique, « Something else » + Pension Credit | legal-aid-eligibility | pastille « Caution » (ton attention) puis verdict en gros « Passes the money test », seuil d'épargne dessous |

Avant saisie, page d'aide juridique : verdict tu (« Enter your own details to see the answer. »), plus de ✓ / ✗ d'exemple.
