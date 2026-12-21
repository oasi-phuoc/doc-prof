# Compréhension orale · A1 et A2

Dans les paramètres de la compréhension orale, choisir une écoute et ouvrir **Transcription**. La mention **À enregistrer** indique qu’il faut lire le texte deux fois. L’élève voit le titre et les questions. Le texte reste réservé à la personne qui donne le cours. Le corrigé présente les réponses.

## Écriture et enregistrement

- Préparer dix textes par sous-thème. Alterner les dialogues de six à douze prises de parole, les messages, les présentations et les annonces. Ancrer chaque situation dans la vie quotidienne. Vérifier cinq informations distinctes et leurs réponses dans le texte.
- Conserver les entrées dans le même ordre. La référence technique associe le sous-thème au numéro de la transcription. Le titre sert à retrouver la prise. Les deux rôles alternent à chaque tiret.
- Au moment de l’enregistrement, ajouter le chemin réel dans le champ `src` de la transcription, inscrire le même titre et un code inédit dans `src/fle/dossier/titres-ecoutes.json`, puis vérifier les deux écoutes, la sonnerie et les pauses. La fiche n’affiche le QR et le lecteur que pour un enregistrement disponible.
- Les codes de [retraits](../../src/fle/co/retraits.json) écartent les répliques isolées et les échanges trop courts de la sélection. Les sources restent dans leur banque pour les documents déjà imprimés. Ne jamais attribuer un ancien code à une nouvelle prise.

Vérifier le rendu avec `node --test scripts/test-fle-transcriptions.cjs scripts/test-fle-selection.cjs scripts/test-fle-audios.cjs`.
