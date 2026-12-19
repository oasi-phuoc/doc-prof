# Phonétique en Alphabétisation et Soutien FR

## Répertoire des mots illustrés

Le [répertoire CSV](mots-illustrables.csv) contient 562 mots illustrés pour les 40 leçons. Il compte 372 mots de deux syllabes, 156 de trois et 34 de quatre. Filtrer sur la leçon et le son permet de distinguer, par exemple, les deux prononciations du X. Un mot peut servir à plusieurs leçons. Les 2 626 lignes représentent ces associations.

Les entrées ont été comparées aux libellés de lecture, aux autres listes d’appui, aux mots des phrases et au registre d’images, avec une vérification des accents, de la ligature œ et des pluriels simples. Chacun des 562 mots dispose d’une image WebP transparente dans `public/lib/images/vocabulaire` et d’un MP3 individuel dans `public/lib/audio/vocabulaire`. Les deux domaines utilisent les mêmes fichiers pour les exercices illustrés et les écoutes. Les mots rares, comme « hexapode », peuvent servir à compléter une leçon peu fournie.

Chaque illustration est générée séparément sur fond transparent, à raison d’un original PNG par mot. Pour les fiches, l’image entière est redimensionnée en conservant ses proportions et centrée dans un cadre WebP de 800 × 600 pixels. Pour les prochains ajouts, gardez ce cadrage et évitez tout découpage de planches.

Le répertoire réutilise 282 pistes existantes. Les 280 autres pistes ont été synthétisées avec la voix française Denise à une vitesse réduite de 25 %. Les pauses sont ajustées aux extrémités du mot. Les prises de « lapereau », « matelot », « caneton », « bûcheron », « matelas », « mappemonde », « chevalier », « éleveur », « liseron », « tisserin », « gobelet » et « souvenirs » font entendre le e intérieur pour correspondre au découpage de la fiche. La piste de « flacon » a été refaite pour que le c se prononce /k/.

## Banque partagée

Les premiers exercices illustrés puisent dans 2 019 mots simples, dont les 562 du répertoire. Chacun dispose d’une piste audio. Les deux graphies de « châtaigne » et « châtaignes » ont chacune leur image et leur enregistrement. Le s final reste muet, comme le x de « gâteaux ». L’image montre la différence de quantité.

Les 2 686 entrées de lecture, les 323 graphies complémentaires et les 3 556 formes supplémentaires des phrases partagent le même format. Les deux dernières listes servent au repérage dans les textes, les mémos et les exemples. Elles ne sont pas ajoutées automatiquement aux tirages illustrés.

Les fichiers `lecture-word-items.ts`, `lecture-word-items-extra.ts` et `phrase-word-readings.ts` se trouvent dans `src/francais/soutien`. Les graphies suivent le mot écrit. Un point sépare deux syllabes orales, un tiret marque un groupe muet et le caractère `_` représente une espace. Chaque groupe prononcé correspond, dans l’ordre, à une entrée de `phonemes`.

| Mot | Groupes | Sons |
| --- | --- | --- |
| ballon | `b a . ll on` | /b/ /a/ /l/ /ɔ̃/ |
| bonbon | `b on . b on` | /b/ /ɔ̃/ /b/ /ɔ̃/ |
| blanche | `b l an ch -e` | /b/ /l/ /ɑ̃/ /ʃ/ |
| cheval | `ch e . v a l` | /ʃ/ /ə/ /v/ /a/ /l/ |
| sœur | `s œu r` | /s/ /œ/ /r/ |
| pain | `p ain` | /p/ /ɛ̃/ |
| bateau | `b a . t eau` | /b/ /a/ /t/ /o/ |

La comparaison aux 1 470 lignes initiales donne 976 suites de sons modifiées. Ce nombre inclut les précisions de notation et les sons répétés qui manquaient. Quatre doublons de graphie ont été regroupés.

## Choix pédagogiques

- La transcription représente un mot lu isolément, sans liaison. La prononciation peut varier selon la région, le contexte ou le sens du mot. La convention de la fiche conserve /r/ et regroupe certaines suites portées par une seule graphie, comme /wa/ pour « oi » ou /ks/ et /gz/ pour « x ».
- La famille E accepte /ə/, /ø/ et /œ/ pour les graphies e, eu, œ et œu prononcées. Les finales muettes restent exclues. Les sons /o/ et /ɔ/ sont également rapprochés. Un h seul se repère à l’écrit.
- Les exercices écrits vérifient la graphie à l’endroit où le son est produit. Pour les écoutes, un mot comme « bateau » contient le son O. Pour les leurres de I, les groupes in et ain sont privilégiés. Pour Y, les réponses contiennent un y prononcé /i/ comme dans « pyramide ». Les leurres contiennent un y prononcé /j/ comme dans « crayon » ou « noyau ». Un mot comme « tuyau », où les deux sons sont associés, est exclu de ces deux listes. O utilise ou et on, A utilise an et au, U utilise ou, eu et au, E utilise en, eau et ei. La présence du son cible ailleurs dans le mot exclut le leurre.
- Pour la première fiche illustrée d’Alphabétisation, le tirage privilégie les mots courants de deux et trois syllabes, avec une majorité de deux. Les mots plus longs complètent la fiche si nécessaire. La leçon X /gz/ dispose de douze mots illustrés distincts, dont « exemple », « exode », « hexapode », « exoplanète », « exaltation » et « exécution ». Les séries qui demandent quatre enregistrements de syllabes isolées ne sont proposées que si ces ressources existent.
- Le contrôle d’écoute porte sur les 562 mots du répertoire illustré. Pour le reste de la banque, les vérifications portent sur les données écrites, le découpage et les références des fichiers.

## Vérification

Depuis la racine du projet, lancer `node --test --test-concurrency=1 tests/soutien/*.test.mjs`. Les tests vérifient la reconstruction du mot, le nombre de noyaux vocaliques, le classement par leçon, les blancs, les leurres, les réponses et les tirages. Les commandes `python scripts/build-soutien-lecture-extra.py` et `node scripts/wire-pays-habitants.mjs lecture` signalent les ajouts à transcrire sans réécrire les lectures validées.

## Source et licence des données phonétiques

Boris New, Christophe Pallier et coll., [Lexique 3.83](https://www.lexique.org/databases/Lexique383/Lexique383.tsv), [Lexique.org](https://www.lexique.org/). Les données phonétiques adaptées et le répertoire sont diffusés sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). La transcription a été convertie en notation pédagogique, alignée sur les groupes de lettres, complétée pour les mots absents et ajustée pour les exercices.
