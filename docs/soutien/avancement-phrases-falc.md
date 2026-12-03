# Relecture des phrases en français clair

Relecture des 41 banques terminée le 3 décembre 2026.

Les fichiers d’une lettre ou d’un son sont communs aux exercices de Soutien français et aux exercices correspondants d’Alphabétisation. Pour chaque phrase, la relecture garde le mot travaillé, le niveau et le nombre grammatical. Elle privilégie une situation plausible, une action claire et un vocabulaire courant. La relecture tient compte de la prononciation quand une même graphie peut se lire de plusieurs façons.

## Banques relues

| Source | A1 | A2 | B1 | Total |
|---|---:|---:|---:|---:|
| [a](../../src/francais/soutien/phrases/a.json) | 120 | 124 | 110 | 354 |
| [an](../../src/francais/soutien/phrases/an.json) | 76 | 77 | 72 | 225 |
| [au](../../src/francais/soutien/phrases/au.json) | 72 | 77 | 72 | 221 |
| [b](../../src/francais/soutien/phrases/b.json) | 73 | 74 | 72 | 219 |
| [c-k](../../src/francais/soutien/phrases/c-k.json) | 78 | 80 | 72 | 230 |
| [c-s](../../src/francais/soutien/phrases/c-s.json) | 71 | 81 | 72 | 224 |
| [ch](../../src/francais/soutien/phrases/ch.json) | 76 | 78 | 72 | 226 |
| [d](../../src/francais/soutien/phrases/d.json) | 74 | 76 | 72 | 222 |
| [e](../../src/francais/soutien/phrases/e.json) | 110 | 106 | 88 | 304 |
| [eu](../../src/francais/soutien/phrases/eu.json) | 20 | 20 | 20 | 60 |
| [f](../../src/francais/soutien/phrases/f.json) | 400 | 400 | 400 | 1 200 |
| [g-g](../../src/francais/soutien/phrases/g-g.json) | 72 | 78 | 70 | 220 |
| [g-j](../../src/francais/soutien/phrases/g-j.json) | 73 | 74 | 72 | 219 |
| [gn](../../src/francais/soutien/phrases/gn.json) | 68 | 78 | 72 | 218 |
| [h](../../src/francais/soutien/phrases/h.json) | 300 | 300 | 300 | 900 |
| [i](../../src/francais/soutien/phrases/i.json) | 121 | 125 | 110 | 356 |
| [ill](../../src/francais/soutien/phrases/ill.json) | 73 | 74 | 73 | 220 |
| [in](../../src/francais/soutien/phrases/in.json) | 72 | 76 | 72 | 220 |
| [j](../../src/francais/soutien/phrases/j.json) | 380 | 380 | 380 | 1 140 |
| [k](../../src/francais/soutien/phrases/k.json) | 360 | 360 | 360 | 1 080 |
| [l](../../src/francais/soutien/phrases/l.json) | 77 | 80 | 72 | 229 |
| [m](../../src/francais/soutien/phrases/m.json) | 77 | 77 | 72 | 226 |
| [n](../../src/francais/soutien/phrases/n.json) | 67 | 74 | 72 | 213 |
| [o](../../src/francais/soutien/phrases/o.json) | 120 | 115 | 110 | 345 |
| [oi](../../src/francais/soutien/phrases/oi.json) | 75 | 75 | 72 | 222 |
| [on](../../src/francais/soutien/phrases/on.json) | 360 | 360 | 360 | 1 080 |
| [ou](../../src/francais/soutien/phrases/ou.json) | 390 | 390 | 390 | 1 170 |
| [p](../../src/francais/soutien/phrases/p.json) | 75 | 75 | 72 | 222 |
| [ph](../../src/francais/soutien/phrases/ph.json) | 340 | 340 | 340 | 1 020 |
| [q](../../src/francais/soutien/phrases/q.json) | 360 | 360 | 360 | 1 080 |
| [r](../../src/francais/soutien/phrases/r.json) | 76 | 76 | 72 | 224 |
| [s-s](../../src/francais/soutien/phrases/s-s.json) | 410 | 410 | 410 | 1 230 |
| [s-z](../../src/francais/soutien/phrases/s-z.json) | 340 | 340 | 340 | 1 020 |
| [t](../../src/francais/soutien/phrases/t.json) | 490 | 490 | 490 | 1 470 |
| [u](../../src/francais/soutien/phrases/u.json) | 116 | 122 | 110 | 348 |
| [v](../../src/francais/soutien/phrases/v.json) | 410 | 410 | 410 | 1 230 |
| [w](../../src/francais/soutien/phrases/w.json) | 340 | 340 | 340 | 1 020 |
| [x-gz](../../src/francais/soutien/phrases/x-gz.json) | 210 | 210 | 210 | 630 |
| [x-ks](../../src/francais/soutien/phrases/x-ks.json) | 350 | 350 | 350 | 1 050 |
| [y](../../src/francais/soutien/phrases/y.json) | 690 | 690 | 690 | 2 070 |
| [z](../../src/francais/soutien/phrases/z.json) | 340 | 340 | 340 | 1 020 |
| **Total des banques partagées** | **8 402** | **8 462** | **8 313** | **25 177** |

Les 15 récits du thème « Les phrases » ont aussi été relus. Les 80 phrases servent à la lecture et à la remise en ordre. Les identifiants, les titres et les niveaux des récits sont conservés. [Récits d’Alphabétisation](../../src/alphabetisation/data/stories.ts)

## Génération des séries

Soutien français et Alphabétisation s’ouvrent sur la série de la lettre A et du son /a/. Un changement de lettre ou de son génère immédiatement toutes les pages de la série choisie et affiche sa première page. Une fiche enregistrée se rouvre avec sa propre sélection et ses pages.

Les listes calculées par leçon sont réutilisées pendant la génération de la série. Le test de navigation vérifie le changement de lettre, de thème et de son dans les deux domaines, ainsi que la réouverture de fiches enregistrées.

## Vérifications

```sh
node scripts/check-soutien-phrases.mjs --summary
node --test tests/soutien/shared-words.test.mjs
node tests/soutien/series-browser.mjs
```

Le script vérifie la présence du mot cible, les doublons, la longueur et le compteur de la leçon. Le compteur et le surlignage distinguent le C prononcé /k/ du C prononcé /s/. Ils tiennent aussi compte du C muet dans des mots comme « blanc ». Le script vérifie aussi les graphies « eu » et « œu » dans les 60 phrases de la banque `eu`. Le catalogue propose ces graphies dans la leçon E. [Critères des phrases](../../.claude/skills/soutien-phrases/SKILL.md)

## Corrections transversales

Les 41 banques passent le contrôle du format, des niveaux, du mot cible et des doublons. Les libellés ont été harmonisés et les variantes dont le nombre était incohérent ont été corrigées. Trois groupes de 30 doublons ont été remplacés par de nouvelles phrases pour « pâquerette », « boucles d’oreilles » et « tour Eiffel ». Le compteur reconnaît Y dans « gymnase » et « hymne » ainsi que /u/ dans « coûte » et « où ».

Dans la banque PH, « cerf-volant » et « chou-fleur » regroupent chacun 60 phrases sous une seule orthographe, soit 20 phrases par niveau.

Dans la banque OU, les entrées de « chou-fleur », « boucles d’oreilles » et « bouteille d’eau » ont été regroupées par mot. Les phrases sur l’alouette font entendre /u/ dans les mots qui l’accompagnent, car « ou » se prononce /w/ dans « alouette ».

Dans la banque F, « cerf-volant » et « chou-fleur » regroupent chacun 60 phrases distinctes, soit 20 phrases par niveau.

Pour les leçons I et Y, les listes de mots retiennent les marques prononcées /i/. Le compteur du Soutien français compte /i/ avec les deux graphies et propose des phrases de contraste avec « noyau », « crayon », « yoga » ou « voyage ». Les réponses tiennent compte des sons entendus dans le reste de la phrase. Les 69 mots cibles de la banque Y font entendre /i/ avec la lettre Y.

Dans la banque Q, les 60 phrases de « pâquerette » sont regroupées sous la même entrée, avec 20 phrases par niveau.

Dans la banque S prononcé /s/, « asperge » réunit les variantes au singulier et au pluriel. Les 60 phrases de « boucles d’oreilles » sont réunies sous la même entrée, avec 20 phrases par niveau.

Dans la banque T, « tour Eiffel » et « agente d’entretien » regroupent chacune 60 phrases, soit 20 par niveau.

Dans la banque V, « crevette » réunit les variantes au singulier et au pluriel. Les 60 phrases de « cerf-volant » sont réunies sous la même entrée, avec 20 phrases par niveau.

Dans la banque W, « cow-boy », « walkie-talkie » et « western » regroupent chacun 60 phrases. Des mots comme « wagon » et « bowling » servent de contexte lexical. Les phrases contiennent aussi le son /w/ dans des mots comme « William », « week-end », « voir » ou « trois ».

Dans la banque X prononcé /ks/, les 60 phrases d’« oxygène » sont réunies sous la même entrée. « Exposition » remplace « exercice » comme mot cible pour cette prononciation. Les mots de contexte comme « noix » restent entourés de mots qui font entendre /ks/.

Dans la banque Z, les phrases autour de mots comme « nez » et « maison » s’appuient aussi sur des mots comme « zone », « gazon » et « douze » pour faire entendre /z/. La transcription phonétique a servi de vérification complémentaire aux contrôles du générateur.

## Vérifications à poursuivre

- [ ] Vérifier le compteur pour les autres lettres à plusieurs prononciations, notamment G, S et X.
- [ ] Vérifier les phrases de repli et les phrases générées pour la remise en ordre, y compris les combinaisons de réglages du type 13.

## Mots et mise en évidence des sons

- [x] Le vocabulaire de la leçon E utilise des noms courants. Le filtre retient « e » comme dans « cheval », « eu » comme dans « bleu » ou « beurre » et « œu » comme dans « cœur ». Les voyelles accentuées et le e final muet de « table » sont écartés. Dans « bleu » ou « vœu », le groupe final est audible. Les 304 phrases de la banque E et les 60 de la banque EU ont été contrôlées. 119 phrases de la banque E et 25 de la banque EU ont été adaptées.
- [x] Le surlignage partagé analyse le mot entier, y compris dans les mots à compléter et les syllabes à relier. Les règles distinguent aussi les lectures de G, S et X et les groupes qui forment un autre son. Dans « alouette », le « ou » se prononce /w/. Dans « roue » et « citrouille », il se prononce /u/.
- [x] L’aperçu et l’impression PDF affichent les mêmes graphies en gras et en violet sur les fiches vérifiées. Le contrôle couvre les cartes de vocabulaire et les phrases de la leçon E dans les deux domaines, ainsi que des phrases de Soutien français pour OU.
