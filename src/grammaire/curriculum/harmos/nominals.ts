type Inflections = readonly [masculine: string, feminine: string, masculinePlural: string, femininePlural: string]
type NominalRow = readonly [
  noun: string, agreement: 0 | 1 | 2 | 3, adjective: keyof typeof adjectives,
  extension: string, options: readonly [string, string],
]

export const adjectives = {
  bleu: ['bleu', 'bleue', 'bleus', 'bleues'],
  vert: ['vert', 'verte', 'verts', 'vertes'],
  petit: ['petit', 'petite', 'petits', 'petites'],
  grand: ['grand', 'grande', 'grands', 'grandes'],
  neuf: ['neuf', 'neuve', 'neufs', 'neuves'],
  ancien: ['ancien', 'ancienne', 'anciens', 'anciennes'],
  froid: ['froid', 'froide', 'froids', 'froides'],
  chaud: ['chaud', 'chaude', 'chauds', 'chaudes'],
  rond: ['rond', 'ronde', 'ronds', 'rondes'],
  gris: ['gris', 'grise', 'gris', 'grises'],
  blanc: ['blanc', 'blanche', 'blancs', 'blanches'],
  long: ['long', 'longue', 'longs', 'longues'],
  ouvert: ['ouvert', 'ouverte', 'ouverts', 'ouvertes'],
  fermé: ['fermé', 'fermée', 'fermés', 'fermées'],
  fleuri: ['fleuri', 'fleurie', 'fleuris', 'fleuries'],
  léger: ['léger', 'légère', 'légers', 'légères'],
  violet: ['violet', 'violette', 'violets', 'violettes'],
  lourd: ['lourd', 'lourde', 'lourds', 'lourdes'],
  frais: ['frais', 'fraîche', 'frais', 'fraîches'],
  mûr: ['mûr', 'mûre', 'mûrs', 'mûres'],
  propre: ['propre', 'propre', 'propres', 'propres'],
  sec: ['sec', 'sèche', 'secs', 'sèches'],
  étroit: ['étroit', 'étroite', 'étroits', 'étroites'],
  épais: ['épais', 'épaisse', 'épais', 'épaisses'],
  fin: ['fin', 'fine', 'fins', 'fines'],
  joli: ['joli', 'jolie', 'jolis', 'jolies'],
  carré: ['carré', 'carrée', 'carrés', 'carrées'],
  fruité: ['fruité', 'fruitée', 'fruités', 'fruitées'],
  sucré: ['sucré', 'sucrée', 'sucrés', 'sucrées'],
  salé: ['salé', 'salée', 'salés', 'salées'],
  rayé: ['rayé', 'rayée', 'rayés', 'rayées'],
  tordu: ['tordu', 'tordue', 'tordus', 'tordues'],
  prêt: ['prêt', 'prête', 'prêts', 'prêtes'],
  mouillé: ['mouillé', 'mouillée', 'mouillés', 'mouillées'],
  plein: ['plein', 'pleine', 'pleins', 'pleines'],
  vide: ['vide', 'vide', 'vides', 'vides'],
  bas: ['bas', 'basse', 'bas', 'basses'],
  haut: ['haut', 'haute', 'hauts', 'hautes'],
  doré: ['doré', 'dorée', 'dorés', 'dorées'],
  noir: ['noir', 'noire', 'noirs', 'noires'],
  abîmé: ['abîmé', 'abîmée', 'abîmés', 'abîmées'],
  coloré: ['coloré', 'colorée', 'colorés', 'colorées'],
  cassé: ['cassé', 'cassée', 'cassés', 'cassées'],
  brûlé: ['brûlé', 'brûlée', 'brûlés', 'brûlées'],
  lavé: ['lavé', 'lavée', 'lavés', 'lavées'],
  isolé: ['isolé', 'isolée', 'isolés', 'isolées'],
  mobile: ['mobile', 'mobile', 'mobiles', 'mobiles'],
  réputé: ['réputé', 'réputée', 'réputés', 'réputées'],
} as const satisfies Record<string, Inflections>

const simple: readonly NominalRow[] = [
  ['ballon', 0, 'bleu', 'de basket', ['de laine', 'à thé']],
  ['gomme', 1, 'vert', 'à dessin', ['de train', 'en bois']],
  ['livres', 2, 'neuf', 'de recettes', ['à roulettes', 'de pluie']],
  ['pommes', 3, 'mûr', 'du verger', ['de station', 'à portes vitrées']],
  ['chapeau', 0, 'rond', 'de paille', ['à boire', 'de lecture']],
  ['étagère', 1, 'blanc', 'en métal', ['pour voyager', 'de cerise']],
  ['crayons', 2, 'long', 'de couleur', ['de randonnée', 'd’eau']],
  ['chaussettes', 3, 'gris', 'en laine', ['à roulettes', 'de papier']],
  ['avion', 0, 'léger', 'en papier', ['à soupe', 'de jardin']],
  ['antenne', 1, 'tordu', 'de radio', ['à couture', 'en chocolat']],
  ['œufs', 2, 'frais', 'de poule', ['en tissu', 'de ski']],
  ['étoiles', 3, 'doré', 'de Noël', ['à bicyclette', 'pour la soupe']],
  ['banc', 0, 'bas', 'du parc', ['à lait', 'de glace']],
  ['tasse', 1, 'violet', 'de thé', ['à pédales', 'de couture']],
  ['gants', 2, 'noir', 'de ski', ['à rames', 'de croisière']],
  ['bottes', 3, 'mouillé', 'de pluie', ['à dessin', 'de jus']],
  ['atelier', 0, 'ouvert', 'de peinture', ['en laine', 'à dos']],
  ['école', 1, 'fleuri', 'du village', ['de farine', 'à pois']],
  ['oiseaux', 2, 'petit', 'du jardin', ['en cuir', 'à glissière']],
  ['armoires', 3, 'fermé', 'du vestiaire', ['de sel', 'à manger']],
  ['tablier', 0, 'propre', 'de cuisine', ['de vélo', 'à fleurs en papier']],
  ['soupe', 1, 'chaud', 'aux carottes', ['de métro', 'en fer']],
  ['cahiers', 2, 'épais', 'de lecture', ['à neige', 'de tomate']],
  ['assiettes', 3, 'rond', 'en céramique', ['au fromage', 'de montagne']],
  ['jardin', 0, 'fleuri', 'de l’école', ['à tartiner', 'en porcelaine']],
  ['allée', 1, 'étroit', 'du cimetière', ['de miel', 'à encre']],
  ['rideaux', 2, 'rayé', 'de la salle', ['à hélice', 'de glace']],
  ['serviettes', 3, 'sec', 'de bain', ['à lait', 'de géographie']],
  ['verre', 0, 'plein', 'de jus', ['à clous', 'de cartable']],
  ['valise', 1, 'lourd', 'de ma tante', ['à coudre', 'au citron']],
  ['sandwichs', 2, 'frais', 'au fromage', ['en laine', 'de terre']],
  ['poires', 3, 'sucré', 'du marché', ['à couture', 'en tissu']],
  ['armoire', 1, 'haut', 'du couloir', ['de sport', 'de miel']],
  ['île', 1, 'isolé', 'du lac', ['à dessin', 'de bouteille']],
  ['anneau', 0, 'doré', 'en métal', ['à boire', 'de jardinage']],
  ['abricot', 0, 'mûr', 'du jardin', ['à écrire', 'en laine']],
  ['sacs', 2, 'lourd', 'de sport', ['de soupe', 'à écouter']],
  ['fenêtres', 3, 'ouvert', 'du grenier', ['de miel', 'à pédales']],
  ['cube', 0, 'vert', 'de glace', ['à vélo', 'de concert']],
  ['table', 1, 'bas', 'en bois', ['à la fraise', 'de laine']],
  ['boutons', 2, 'blanc', 'de chemise', ['à barbe', 'de grammaire']],
  ['branches', 3, 'cassé', 'du sapin', ['à boire', 'de robe']],
  ['papier', 0, 'fin', 'à lettres', ['au chocolat', 'de poire']],
  ['lampe', 1, 'joli', 'de bureau', ['de sable', 'à tarte']],
  ['gâteaux', 2, 'sucré', 'aux amandes', ['en coton', 'de cuillère']],
  ['fraises', 3, 'lavé', 'du potager', ['à coudre', 'de route']],
  ['panier', 0, 'vide', 'en osier', ['à encre', 'de concert']],
  ['porte', 1, 'fermé', 'de la cave', ['en papier à lettres', 'au poivre']],
  ['dessins', 2, 'coloré', 'de l’atelier', ['pour cuisiner', 'de fromage']],
  ['vignes', 3, 'haut', 'du coteau', ['à roulettes', 'de laine']],
]

const developed: readonly NominalRow[] = [
  ['cartable', 0, 'neuf', 'à deux poches', ['de yaourt', 'en dentelle']],
  ['veste', 1, 'léger', 'en coton', ['de la fontaine', 'à rames']],
  ['horloges', 3, 'ancien', 'du musée', ['à tartiner', 'de train en jouet']],
  ['hélicoptères', 2, 'blanc', 'de secours', ['de sucre', 'en chaussettes']],
  ['jus', 0, 'frais', 'de raisin', ['de caillou', 'à lacer']],
  ['brouette', 1, 'plein', 'de terre', ['de ski de fond', 'au cacao']],
  ['poteaux', 2, 'tordu', 'du terrain', ['à laine', 'de lecture']],
  ['lampes', 3, 'rond', 'de chevet', ['de saucisse', 'au lait']],
  ['écran', 0, 'cassé', 'de téléphone', ['de carton à œufs', 'à confiture']],
  ['oreille', 1, 'froid', 'du lapin', ['à couverts', 'de copie']],
  ['images', 3, 'coloré', 'du journal', ['au chocolat', 'à trottinette']],
  ['abris', 2, 'bas', 'des poules', ['de soupe', 'à musique']],
  ['fauteuil', 0, 'gris', 'du salon', ['au yaourt', 'de plume']],
  ['couverture', 1, 'épais', 'de voyage', ['à soupe', 'de bouteille']],
  ['marqueurs', 2, 'violet', 'du tableau', ['de carotte', 'en jus']],
  ['bouteilles', 3, 'plein', 'de lait', ['de bricolage', 'à neige']],
  ['hameau', 0, 'isolé', 'de la vallée', ['à dessert', 'de savon']],
  ['écharpe', 1, 'long', 'à franges', ['à voile', 'de casserole']],
  ['écureuils', 2, 'petit', 'de la forêt', ['en chocolat chaud', 'à cirer']],
  ['housses', 3, 'propre', 'de coussins', ['de poire', 'pour ouvrir un bocal']],
  ['classeur', 0, 'vert', 'de géographie', ['de chocolat', 'à fromage']],
  ['galette', 1, 'salé', 'au sarrasin', ['en papier peint', 'de stylo']],
  ['tickets', 2, 'abîmé', 'de théâtre', ['à tartiner', 'd’amandes']],
  ['balançoires', 3, 'mouillé', 'du parc', ['de sable fin', 'en jus']],
  ['abri', 0, 'fermé', 'pour les vélos', ['de limonade', 'au beurre']],
  ['adresse', 1, 'ancien', 'du club', ['à laver', 'de carton']],
  ['insectes', 2, 'léger', 'du pré', ['de farine', 'à peindre les murs']],
  ['affiches', 3, 'grand', 'du festival', ['de ski pour enfant', 'aux fraises']],
  ['corbeau', 0, 'noir', 'du grenier', ['à lire', 'de lavabo']],
  ['carafe', 1, 'vide', 'en verre', ['de fleurs séchées', 'à roulettes']],
  ['paquets', 2, 'prêt', 'de biscuits', ['de cartable', 'en argent']],
  ['planches', 3, 'long', 'de sapin', ['à beurre chaud', 'de poisson']],
  ['tunnel', 0, 'étroit', 'du chemin de fer', ['de couture', 'à salade']],
  ['caravane', 1, 'mobile', 'de chantier', ['de soupe', 'à ciseaux']],
  ['gobelets', 2, 'rayé', 'en carton', ['de grange', 'à tirer']],
  ['fougères', 3, 'vert', 'du sous-bois', ['de cartable', 'en tissu lavé']],
  ['stade', 0, 'ouvert', 'de la commune', ['de jus de pomme', 'à chausser']],
  ['cloche', 1, 'doré', 'du clocher', ['de biscuits', 'à coudre']],
  ['glaçons', 2, 'carré', 'du congélateur', ['de football', 'à noter']],
  ['cuillères', 3, 'petit', 'à café', ['de ski', 'en laine']],
  ['pain', 0, 'brûlé', 'de campagne', ['de cahier', 'à pédales']],
  ['glace', 1, 'sucré', 'à la mangue', ['de carrelage', 'à enfiler']],
  ['murs', 2, 'épais', 'du château', ['d’orange', 'à linge']],
  ['pistes', 3, 'étroit', 'de ski', ['de lait', 'à café']],
  ['pont', 0, 'haut', 'en pierre', ['de raisins', 'à écrire']],
  ['pêche', 1, 'mûr', 'du verger', ['à dessin', 'en laine vierge']],
  ['foulards', 2, 'sec', 'en soie', ['de bibliothèque', 'à faire cuire']],
  ['cartes', 3, 'joli', 'de vœux', ['de la casserole', 'en cailloux']],
  ['local', 0, 'vide', 'des scouts', ['de chocolat', 'à mesurer']],
  ['bibliothèque', 1, 'réputé', 'du quartier', ['à thé', 'de collation']],
]

const vow = /^[aàâäeéèêëiîïoôöuùûüyœh]/iu
const nonElidedH = new Set(['hélicoptères', 'hameau', 'housses'])
const pronouns = ['il', 'elle', 'ils', 'elles'] as const
const possessives = [
  ['mon', 'ma', 'mes'], ['ton', 'ta', 'tes'], ['son', 'sa', 'ses'],
  ['notre', 'notre', 'nos'], ['votre', 'votre', 'vos'], ['leur', 'leur', 'leurs'],
] as const
const owners = ['à moi', 'à toi', 'à Nora', 'à nous', 'à vous', 'aux enfants'] as const

function nominal([noun, agreement, adjective, extension, extensionOptions]: NominalRow, index: number) {
  const plural = agreement >= 2
  const feminine = agreement % 2 === 1
  const vowel = vow.test(noun) && !nonElidedH.has(noun)
  const number = plural ? 'pluriel' : 'singulier'
  const gender = feminine ? 'féminin' : 'masculin'
  const definite = plural ? 'les' : vowel ? 'l’' : feminine ? 'la' : 'le'
  const indefinite = plural ? 'des' : feminine ? 'une' : 'un'
  const demonstrative = plural ? 'ces' : feminine ? 'cette' : vowel ? 'cet' : 'ce'
  const ownerIndex = index % possessives.length
  const ownForms = possessives[ownerIndex]!
  const possessive = ownForms[plural ? 2 : feminine && !vowel ? 1 : 0]
  const owner = owners[ownerIndex]!
  const adj = adjectives[adjective][agreement]
  const det = [definite, indefinite, demonstrative, possessive][index % 4]!
  const base = articleNoun(det, noun)
  const composition = index % 4
  const modifiers = composition === 0 ? '' : composition === 1 ? adj : composition === 2 ? extension : `${adj} ${extension}`
  return {
    noun, agreement, vowel, feminine, plural, number, gender, definite, indefinite, demonstrative, possessive,
    pronoun: pronouns[agreement], owner, ownForms, adjective: adj,
    forms: [...new Set(adjectives[adjective])], inflections: adjectives[adjective],
    extension, extensionOptions, det, base, expanded: [base, modifiers].filter(Boolean).join(' '),
    withAdjective: `${base} ${adj}`, withExtension: `${base} ${extension}`, composition,
  }
}

export function articleNoun(article: string, noun: string) {
  return article.endsWith('’') ? article + noun : `${article} ${noun}`
}

export const simpleNominals = simple.map(nominal)
export const developedNominals = developed.map(nominal)
