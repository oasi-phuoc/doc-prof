type FactSplit = readonly [index: number, pattern: RegExp, first: string, second: string]

const factSplits = new Map<string, FactSplit>([
  ['illustration-cartes-postales-de-bienvenue', [0, /^(.+) et (.+) pour celles de jeudi\.$/u, '$1.', 'Les élèves préparent $2 cartes pour les personnes qui arrivent jeudi.']],
  ['illustration-des-coquillages-pour-le-presentoir', [0, /^(.+) et (.+)\.$/u, '$1.', 'Ils déposent aussi $2.']],
  ['illustration-deux-cartons-a-porter', [0, /^(.+) et un carton de cahiers (.+)\.$/u, '$1.', 'Un carton de cahiers $2.']],
  ['illustration-deux-couleurs-pour-les-costumes', [0, /^(.+) et (.+)\.$/u, '$1.', 'Le groupe utilise aussi $2.']],
  ['illustration-deux-creneaux-de-visite-au-moulin', [0, /^(.+) et (.+) à (.+)\.$/u, '$1.', '$2 entrées sont réservées à $3.']],
  ['illustration-deux-fichiers-a-reunir-pour-la-projection', [0, /^(.+) et (.+) sur (.+)\.$/u, '$1.', 'La présentation contient aussi $2 diapositives sur $3.']],
  ['illustration-deux-sources-pour-le-compost', [0, /^(.+) et (.+) avant de les mélanger\.$/u, '$1.', 'Oksana pèse aussi $2 avant de les mélanger.']],
  ['illustration-l-inventaire-du-refuge-pour-oiseaux', [0, /^(.+) et (.+) dans la volière\.$/u, '$1.', 'On compte $2 oiseaux dans la volière.']],
  ['illustration-la-longueur-des-deux-guirlandes', [0, /^Pour traverser la salle, Nour relie une guirlande de (.+) à une autre de (.+)\.$/u, 'Nour a une guirlande de $1.', 'Elle la relie à une autre guirlande de $2.']],
  ['illustration-la-peinture-murale-en-couleurs', [0, /^Pour peindre la fresque, le groupe mélange (.+) et (.+)\.$/u, 'Pour peindre la fresque, le groupe verse $1.', 'Le groupe y ajoute $2.']],
  ['illustration-la-preparation-des-paniers-solidaires', [0, /^(.+) et (.+)\.$/u, '$1.', 'Les bénévoles préparent aussi $2.']],
  ['illustration-le-fil-des-deux-fanions', [0, /^(.+) et (.+) pour celui de l’arrivée\.$/u, '$1.', 'Ihor utilise $2 de ficelle pour le fanion de l’arrivée.']],
  ['illustration-le-parcours-audio-du-musee', [0, /^(.+) et (.+)\.$/u, '$1.', 'La visite comprend aussi $2.']],
  ['illustration-les-bandes-dessinees-pretees-et-lues-sur-place', [0, /^(.+) et (.+)\.$/u, '$1.', '$2.']],
  ['illustration-les-deux-listes-de-traduction', [0, /^(.+) et (.+) pour un plan du bâtiment\.$/u, '$1.', 'Hanna doit aussi traduire $2 mots pour un plan du bâtiment.']],
  ['illustration-les-deux-panneaux-de-mosaique', [0, /^(.+) et celui de la cour (.+)\.$/u, '$1.', 'Le panneau de la cour $2.']],
  ['illustration-les-enregistrements-du-journal-de-classe', [0, /^(.+) et (.+)\.$/u, '$1.', 'Farid enregistre aussi $2.']],
  ['illustration-les-files-au-guichet-municipal', [0, /^(.+) et (.+) qui viennent (.+)\.$/u, '$1.', 'Il y a aussi $2 personnes qui viennent $3.']],
  ['illustration-les-jeux-et-leurs-regles-imprimees', [0, /^(.+) et (.+)\.$/u, '$1.', 'L’atelier imprime aussi $2.']],
  ['illustration-les-pages-du-carnet-de-terrain', [0, /^(.+) et (.+) sur la forêt\.$/u, '$1.', 'Andriy rédige aussi $2 pages d’observations sur la forêt.']],
  ['illustration-les-pieces-du-jeu-en-bois', [0, /^(.+) et (.+)\.$/u, '$1.', 'Les élèves préparent aussi $2.']],
  ['illustration-les-radios-du-bivouac', [0, /^(.+) et (.+) pour (.+)\.$/u, '$1.', 'Le groupe utilise $2 radios pour $3.']],
  ['illustration-partage-de-partitions', [0, /^(.+) et (.+)\.$/u, '$1.', 'L’association reçoit aussi $2.']],
  ['illustration-photos-pour-le-jeu-des-differences', [0, /^Pour le jeu, Samir rassemble (.+) et (.+) du quartier\.$/u, 'Samir rassemble $1 du quartier pour le jeu.', 'Samir rassemble aussi $2 du quartier.']],
  ['illustration-pique-nique-sans-emballage', [0, /^(.+) et (.+)\.$/u, '$1.', '$2.']],
  ['illustration-une-lampe-et-de-quoi-la-fixer', [0, /^(.+) et (.+) pour son crochet\.$/u, '$1.', 'Maryam paie $2 pour le crochet de la lampe.']],
  ['illustration-une-portion-de-chaque-rouleau-de-ficelle', [1, /^(.+) puis crée (.+)\.$/u, '$1.', 'Kateryna crée $2.']],
  ['problemes-courts-prix-1', [0, /^(.+) et (.+)\.$/u, '$1.', 'Camille choisit aussi $2.']],
  ['wp-deux-groupes', [0, /^(.+) et (.+)\.$/u, '$1.', 'Inès a aussi $2.']],
  ['wp2-deux-depenses', [0, /^(.+) et l’hôtel (.+)\.$/u, '$1.', 'L’hôtel coûte $2.']],
  ['wp2-deux-sortes', [0, /^(.+) et (.+)\.$/u, '$1.', 'Il reste aussi $2.']],
  ['wp2-photos-animaux', [0, /^Il y a (.+) photos de montagnes, (.+) de forêts, (.+) de chevaux et (.+) de souris\.$/u, 'Il y a $1 photos de montagnes et $2 photos de forêts.', 'Il y a $3 photos de chevaux et $4 photos de souris.']],
  ['wp2-tulipes', [1, /^(.+) et l’adulte en plante (.+) de plus\.$/u, '$1.', 'L’adulte plante $2 tulipes de plus.']],
])

const factGroups = new Map<string, readonly number[]>([
  ['illustration-les-feuilles-reutilisees-de-plusieurs-classeurs', [2, 1]],
  ['illustration-les-plants-du-balcon-partage', [2, 1]],
  ['illustration-un-compartiment-de-chaque-boite-de-vis', [2, 1]],
  ['illustration-un-dessin-de-chaque-rangee-de-cartes', [2, 1]],
  ['problemes-falc-addition-soustraction-9', [1, 2]],
  ['wp-prix-unitaire', [2, 1]],
  ['wp2-taille', [2, 1]],
])

export function problemImageFacts(id: string, facts: string[]) {
  const split = factSplits.get(id)
  if (split) {
    const [index, pattern, first, second] = split
    const sentence = facts[index]
    if (sentence && pattern.test(sentence)) {
      const next = sentence.replace(pattern, second)
      return [...facts.slice(0, index), sentence.replace(pattern, first), next[0].toLocaleUpperCase('fr-CH') + next.slice(1), ...facts.slice(index + 1)]
    }
  }
  const groups = factGroups.get(id)
  if (!groups || groups.reduce((sum, group) => sum + group, 0) !== facts.length) return facts
  let offset = 0
  return groups.map(length => {
    const caption = facts.slice(offset, offset + length).join(' ')
    offset += length
    return caption
  })
}
