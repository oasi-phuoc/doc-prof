import { illustratedPractice, type Practice } from './bank'

const identities = [
  ['theorie/dire-son-prenom-au-premier-cours', 'Lina', 'dans la salle', 'un cahier', 'en avance', 'une place près de la porte'],
  ['theorie/attendre-seule-devant-la-gare', 'Anissa', 'devant la gare', 'un billet', 'en retard', 'un petit sac'],
  ['theorie/montrer-son-sac-aux-objets-trouves', 'Joana', 'à l’accueil', 'une pièce d’identité', 'prête à partir', 'un sac à récupérer'],
  ['theorie/indiquer-qui-travaille-dans-un-atelier', 'Milan', 'à l’atelier', 'des outils', 'au travail', 'un tablier'],
  ['theorie/entrer-a-la-poste-avec-une-lettre', 'Mehdi', 'à la poste', 'une lettre', 'dans la file', 'un timbre'],
  ['theorie/arriver-au-marche', 'Awa', 'au marché', 'un panier', 'au stand des fruits', 'deux francs'],
  ['theorie/montrer-un-sac-au-comptoir', 'Noé', 'au comptoir', 'un sac', 'prêt pour le départ', 'un billet'],
  ['theorie/vous-demander-a-l-accueil', 'Daria', 'au centre de cours', 'un formulaire', 'près de l’entrée', 'un rendez-vous'],
  ['theorie/montrer-sa-cle-aux-objets-trouves', 'Yasmin', 'aux objets trouvés', 'une clé à montrer', 'au guichet', 'une carte avec son nom'],
  ['theorie/detourees/remplir-une-gourde', 'Hugo', 'près du robinet', 'une gourde', 'prêt à partir', 'un sac de sport'],
] as const

const presenting = illustratedPractice({
  subtheme: 'a1', topic: 'gram-se-presenter', level: 'A1', title: 'Se présenter avec être, avoir et s’appeler',
  objective: 'Choisir le verbe selon que la phrase donne un nom, un lieu, un état ou une possession.',
  reference: 'La grammaire au quotidien A1, fiches 1 et 3–4 (p. 10–13 et 19–26). Portraits originaux.',
}, 'verbes', {
  choice: 'Lisez la phrase.\nCochez le bon verbe.',
  gap: 'Complétez avec être, avoir ou s’appeler.\nConjuguez le verbe.',
}, identities.flatMap(([image, name, place, object, status, other]): Practice[] => {
  const row = (prompt: string, answers: string[], explanation: string, ...distractors: string[]): Practice => [image, {
    kind: 'completion', prompt, answers, explanation,
    options: [answers[0]!, ...distractors].map((text, index) => ({ id: `choix-${index + 1}`, text })),
  }]
  return [
    row(`Je ___ ${name}.`, ['m’appelle', 'suis'], '« Je m’appelle » est une formule pour donner son prénom.', 'ai', 'est'),
    row(`Je ___ ${place}.`, ['suis'], 'On peut utiliser « être » pour se situer.', 'ai', 'm’appelle'),
    row(`J’___ ${object}.`, ['ai'], '« J’ai » sert ici à dire ce que je possède.', 'est', 'as'),
    row(`${name} ___ ${status}.`, ['est'], 'Le verbe « être » permet de décrire la situation.', 'a', 's’appelle'),
    row(`${name} ___ ${other}.`, ['a'], 'Avec cette personne, on écrit « a » au présent.', 'est', 's’appelle'),
  ]
}))

const belongings = [
  ['theorie/montrer-une-valise-au-comptoir', 'sac', 'valise', 'billets'],
  ['theorie/ranger-ses-cahiers-en-fin-de-cours', 'cahier', 'trousse', 'stylos'],
  ['theorie/detourees/remplir-une-gourde', 'sac de sport', 'gourde', 'chaussures'],
  ['theorie/montrer-sa-cle-aux-objets-trouves', 'porte-clés', 'clé', 'papiers'],
  ['theorie/entrer-a-la-poste-avec-une-lettre', 'colis', 'lettre', 'timbres'],
  ['theorie/comparer-deux-piles-de-livres', 'livre', 'fiche', 'notes'],
  ['theorie/prendre-la-tasse-bleue', 'bol', 'tasse', 'verres'],
  ['theorie/laver-le-velo', 'vélo', 'pompe', 'outils'],
  ['theorie/preparer-le-repas-de-ce-soir', 'plat', 'serviette', 'couverts'],
  ['theorie/consulter-son-agenda-avant-de-partir', 'calendrier', 'montre', 'rendez-vous'],
] as const

const possessives = illustratedPractice({
  subtheme: 'f6', topic: 'gram-decrire', level: 'A1', title: 'Relier chaque objet à son déterminant possessif',
  objective: 'Tenir compte de la personne et du genre ou du nombre de l’objet.',
  reference: 'La grammaire au quotidien A1, fiches 8–9 (p. 40–46). Situations originales.',
}, 'possessifs', {
  match: 'Reliez chaque phrase au déterminant qui manque.',
}, belongings.flatMap(([image, masculine, feminine, plural]): Practice[] => {
  const task = (instructions: Array<readonly [string, string]>): Practice => [image, {
    kind: 'match',
    prompt: 'À qui est chaque objet ?',
    pairs: instructions.map(([left, right], index) => ({ id: `paire-${index + 1}`, left, right, sourceId: `objet-${index + 1}` })),
    answers: instructions.map(([_, right]) => right),
    explanation: 'D’abord, repérez qui possède l’objet. Puis regardez le genre ou le nombre du nom.',
  }]
  return [
    task([[`J’ai ___ ${masculine}.`, 'mon'], [`Tu as ___ ${feminine}.`, 'ta'], [`Nous avons ___ ${plural}.`, 'nos']]),
    task([[`Tu regardes ___ ${masculine}.`, 'ton'], [`Je regarde ___ ${feminine}.`, 'ma'], [`Vous regardez ___ ${plural}.`, 'vos']]),
    task([[`Il montre ___ ${masculine}.`, 'son'], [`Nous montrons ___ ${feminine}.`, 'notre'], [`Je montre ___ ${plural}.`, 'mes']]),
    task([[`Vous cherchez ___ ${masculine}.`, 'votre'], [`Elle cherche ___ ${feminine}.`, 'sa'], [`Tu cherches ___ ${plural}.`, 'tes']]),
    task([[`Ils retrouvent ___ ${masculine}.`, 'leur'], [`Tu retrouves ___ ${feminine}.`, 'ta'], [`Elle retrouve ___ ${plural}.`, 'ses']]),
  ]
}))

export const foundationDecks = [presenting, possessives]
