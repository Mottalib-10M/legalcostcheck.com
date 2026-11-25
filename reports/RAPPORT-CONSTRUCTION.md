# Rapport de construction — site n° 8, coûts juridiques UK/IE/CA/AU/NZ (2026-11-25)

**Domaine préféré : legalcostcheck.com** · autres : legalfeescheck.com, courtfeecheck.com (non achetés, cf. reports/DOMAINES.md).

**Pages :** 18 indexables (accueil + 15 pages coûts + méthode + à propos), 26 pages au total, une seule langue (/en/). Aucune page succession, création de société, insolvabilité/CCJ/exécution ; aucun lien vers probatepoa, companysetupcost, debtoptionscheck, smallclaimsbystate ni le portefeuille.

**npm run check : EXIT 0** — 71 tests OK ; SEO 18 pages 0 à corriger ; unique 0 paire ; trame 26 pages 0 ; liens 30 pages 0 mort ; layout 18×4 0 ; sources 88, 0 morte, 6 bloquées robots (citizensinformation ×4, qcat ×2) ; simulateurs 13/13 ; premier écran 0/16 ; saisie 0/14 ; contraste 0 ; cookies 0 ; portefeuille 0 copie 0 lien ; règles 0 KO ; mot-clé 0/16.

**Testeurs naïfs (tour 2, dernier)** : Sarah 7/7/7, Jordan 7/6/6, Brenda 6/5/6 → moyennes 6,7 / 6,0 / 6,3. **Seuil NON atteint** (check-test-naif : 8 défauts). Progrès vs tour 1 (5,3 / 6,0 / 6,3). Corrections faites après le tour 2, non re-testées : avertissement « type d'affaire d'abord » sur l'aide juridique, libellés en langage simple, types no win no fee en clair, jargon glosé, tableau délais tribunal, liens Help with Fees / tarifs solicitor. Restent : « puis-je agir ? » (licenciement abusif), bouton Money Claim Online, repli des tableaux pays, exemples harmonisés.

**Volumes par page : non mesuré** (Keyword Planner non fait).

**Avant mise en ligne :** achat domaine ; volumes KP ; SERP géolocalisées ; tour 3 testeurs ; vérif. manuelle des 6 sources 403 et des règles non confirmées (Ontario 15 % s.29 CJA, séparation 12 mois AU, délais Écosse/IN) ; barèmes Ontario indexés 2027 ; copie icône dans _trame/icones-propres + ligne registre ; git init (check-test-naif sans --sans-git).

**Défauts de trame :** (1) template sans la charte §10.5 ; (2) contraste navy-500/600 ; (3) new-site.py écrit dans _trame/icones-drapeau.txt ; (4) brief interdit _trame alors que §19.1 demande la copie dans icones-propres ; (5) verrou Playwright : fichier (lockf) vs wrapper mkdir avec-verrou-playwright.sh → attente infinie ; (6) script OG redéfinit width/height si logo.svg en a ; (7) check-test-naif exige git ; (8) input type=date affiché MM/JJ/AAAA en headless en-US → faux défaut testeur.

## État au tour 4 (2026-11-25, soir)
- Corrigé avant le tour 3 : « Can you claim? » (ancienneté, date du licenciement) sur les outils délai et indemnité ; bouton « Next step » (Money Claim Online, Simple Procedure, Courts.ie, CRT) ; blocs pays repliés (accueil, tribunal, aide juridique, divorce) ; exemple unique de petite créance 2 000 £ (`EXAMPLE_CLAIM`, courts.ts) sur toutes les pages.
- Tour 3 (502f96d) : Sarah 8/8/8, Jordan 6/6/8, Brenda 5/5/6 → moyennes 6,3 / 6,3 / 7,3 : non atteint. Corrections (synthèse tour 3) : jargon, exception violences conjugales pour l'aide juridique, boutons d'étape suivante (solicitor d'aide juridique GOV.UK, Citizens Advice), Help with Fees visible, encadré « avant de déposer » + aiguillage licenciement sur l'accueil, comparateur clarifié, menu « Legal aid & family » / « Lost your job ».
- Seuil (consigne du coordinateur) : chaque note ≥ 7 et chaque moyenne ≥ 7 → `check-test-naif.py <site> --moyenne-min=7`.
- git local initialisé (aucun remote). Tour 4 = commit noté dans reports/test-naif-2026-11-25-tour4/version.txt.
