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

## Tours 6 et 7 (2026-11-25, nuit)
- Tour 6 (ec52273) : Claire 8/8/7, Callum 8/7/8, Sandra 6/6/7 → moyennes 7,3 / 7,0 / 7,3 : non atteint (senior à 6). Corrigé : Help with Fees calculé dans l'outil divorce (question Pension Credit), carte d'exemple de l'aide juridique, libellés simples des champs d'aide, question « Are you working? », exemple étiqueté sur l'outil délai, Écosse nommée, « Dismissed on… », bouton Money Claim Online après « écrivez d'abord ».
- Tour 7 (65ee6f9) : Mark 8/8/7, Jade 7/7/6, Margaret 6/6/7 → 7,0 / 7,0 / 6,7 : non atteint. Corrigé : règle des 30 jours (entreprise contre particulier), jugement sans audience si le défendeur ne répond pas, ligne « moins de 2 ans » toujours visible, « Maximum the law allows », intro et encadré Pension Credit de l'aide juridique, libellés du divorce, légende du comparateur.
- Défaut de trame : captures.mjs dédoublonne par chemin, impossible de capturer une même page avec paramètres (second cas senior, §15.8).
- Tour 8 (bb8f116) : Aisha 8/7/7, Ryan (26 ans, Édimbourg) 7/6/8, Patricia (70 ans, Swansea) 7/6/8 → 7,3 / 6,3 / 7,7 : non atteint (facilité). Corrigé : semaines sans emploi au lieu du montant des pertes, motifs légitimes de licenciement, règle de l'indemnité de base, aide juridique « Your answer will show here », « Under the limit is not a yes », divorce « Myself / A solicitor » et « Could be £0… », bouton GOV.UK raccourci. Tour 9 = c3e2c36.
- Tour 9 (c3e2c36) : Tom 8/8/7, Kayleigh 8/7/9, Doreen 6/6/7 → 7,3 / 7,0 / 7,7 : moyennes OK, senior à 6. Corrigé : aiguillage « divorce sans violences » dans le test d'aide juridique, résultat d'exemple non contradictoire (under ✓ / over ✗), Pension Credit en premier dans l'outil divorce, voie papier (D8), FAQ séparation ouverte. Tour 10 = b177acb.
- Tour 10 (b177acb) : Daniel 8/8/7, Megan 7/7/8, Joan 7/6/8 → 7,3 / 7,0 / 7,7 : senior facilité 6. Corrigé : « What is it for? » en liste, £0 dans la carte du divorce, Help with Fees sur papier, bloc « Can you claim? » raccourci.
- Tour 11 (b2db255) : Gary 8/8/7, Chloe 8/7/8, Irene 7/6/8 → 7,7 / 7,0 / 7,7 : senior facilité 6. Corrigé : chevauchement de la ligne de rappel (aide juridique), exemple sans verdict en gros, choix vide « What is it for? », Help with Fees en une phrase.

## État final (2026-11-25, fin de session)
- **Tour 12 (ca763b8) : Steve 8/8/7, Ellie 8/7/8, Maureen 7/7/8 → moyennes 7,7 / 7,3 / 7,7. `check-test-naif.py . --moyenne-min=7` : 0 défaut. Seuil atteint.**
- `npm run check` : EXIT 0 au dernier commit de code (ca763b8). git local uniquement (aucun remote, aucun push).
- Dossiers de tours renommés tour01…tour12 (tri alphabétique du script, voir défaut de trame ci-dessous).
- **Volumes Keyword Planner : non mesurés** (l'onglet Chrome était occupé par un autre agent dans Google Ads ; règle « un onglet à soi » respectée).
- **Reste avant mise en ligne :** achat du domaine ; volumes KP par page ; vérif. manuelle des sources 403 (citizensinformation.ie, qcat) ; règles non confirmées (Ontario 15 % s.29 CJA, séparation 12 mois AU, délais Écosse/IN) ; copie de l'icône dans _trame/icones-propres + registre ; pistes non retenues des testeurs : résultat d'exemple du test d'aide juridique (une seule conclusion), ligne « under the limits, but divorce only if abuse » quand la liste vaut divorce, modèle de lettre avant small claim, coût du recouvrement, paie au mois sur l'indemnité, présélection « emploi » sur no win no fee depuis les pages licenciement, jargon des textes explicatifs (Keycard 62, consent order…), pays étrangers à replier davantage.
- **Défauts de trame ajoutés :** (8) check-test-naif.py trie les dossiers par nom : « tour10 » passe avant « tour9 » → numéroter tour01…; (9) captures.mjs dédoublonne par chemin, impossible de capturer une même page avec paramètres (second cas senior) ; (10) la ligne de rappel du kit (`whitespace-nowrap`) chevauche le libellé si la valeur est un texte long — check-layout ne l'a pas vu.

## Portage de la factory du 27/11 (2026-11-27, en cours)
- Commits 7ff38ea + a4c7d54 : trame du 25/11, du 26/11, correctifs C, D, D3, D4 (et D5 en cours dans _trame : MiniSim, mini-types, test 27d) portés en une fusion trois voies (base = `_trame` au commit bafbf2e, d'où le site est parti ; trame = `_trame` du 27/11). Le site garde ses textes plus foncés (navy-700), sa prop `rappel` de Shell, son Toggle « ✓ », son NumberField `placeholder`/`help` en ReactNode.
- Le site n'a aucune spec MiniSim (outils maison `lc/`) : les tests 26c/27/27b/27c/27d passent sans contenu propre. Portage à la main : aide juridique = verdict en gros (`<Head verdict reponse>`) + seuil dessous, tu tant que les valeurs sont l'exemple (raison, lignes ✓/✗ et « Under the limit is not a yes » tues aussi) ; tarifs horaires : barème sous le gros chiffre, lignes = argent ; exemples des résumés (4 pages) étiquetés « Example: » et cachés à la 1re saisie ; `params.exemple` ; Toggle `[data-choix]`.
- `npm run check:statique` : 0. Plan : reports/PLAN-TEST.md. Tour 13 : captures en cours.
