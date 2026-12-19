import { planeShapeVocabulary } from './geometry-glossary-content'
import { MATH_GLOSSARY_TOPICS, type IllustratedGlossaryEntry } from './glossary-topics'

export const LEGACY_ALGEBRA_GLOSSARY = 'glossaire-algebre-mots'
export const LEGACY_GEOMETRY_GLOSSARY = 'glossaire-geometrie-mots'
export const MATH_TOPIC_GLOSSARY_PREFIX = 'math-glossaire-'
export const FORMES_VOCABULARY = MATH_TOPIC_GLOSSARY_PREFIX + 'vocabulaire-formes'
export const LEGACY_SHAPE_FAMILY_THEORY = 'math-theorie-figures-formes'

export type GlossaryEntry = {
  id: string
  term: string
  definition: string
  figure: string
}

const topicEntries = Object.entries<readonly IllustratedGlossaryEntry[]>(MATH_GLOSSARY_TOPICS)
topicEntries.push(['vocabulaire-formes', planeShapeVocabulary])

const topicBanks = new Map<string, readonly GlossaryEntry[]>(
  topicEntries.map(([topic, entries]) => [
    MATH_TOPIC_GLOSSARY_PREFIX + topic,
    entries.map(([id, term, definition]) => ({ id, term, definition, figure: `${topic}/${id}` })),
  ]),
)

const figureMetadata = new Map<string, string>(
  topicEntries.flatMap(([topic, entries]) =>
    entries.map(([id, , , alt]) => [`${topic}/${id}`, alt] as const),
  ),
)

export function mathGlossaryFigureDescription(figure: string): string {
  return figureMetadata.get(figure) ?? ''
}

export function isMathTopicGlossary(typeId: string): boolean {
  return topicBanks.has(typeId)
}

export const ALGEBRA_GLOSSARY: GlossaryEntry[] = [
  { id: 'nombre', term: 'Nombre', definition: 'Un nombre sert à compter, à mesurer ou à indiquer une place.', figure: 'nombre' },
  { id: 'chiffre', term: 'Chiffre', definition: 'Un des dix signes de 0 à 9 qui servent à écrire les nombres.', figure: 'chiffre' },
  { id: 'unite', term: 'Unité', definition: 'Dans 352, le chiffre des unités est 2. Il est tout à droite.', figure: 'nombre' },
  { id: 'dizaine', term: 'Dizaine', definition: 'Groupe de dix unités. Dans 352, le 5 vaut 50.', figure: 'nombre' },
  { id: 'centaine', term: 'Centaine', definition: 'Groupe de cent unités. Dans 352, le 3 vaut 300.', figure: 'nombre' },
  { id: 'addition', term: 'Addition', definition: 'Opération qui regroupe des quantités. Symbole : +.', figure: 'addition' },
  { id: 'plus', term: 'Plus', definition: 'Signe + de l’addition : on ajoute.', figure: 'addition' },
  { id: 'somme', term: 'Somme', definition: 'Résultat d’une addition.', figure: 'somme' },
  { id: 'terme', term: 'Terme', definition: 'Chacun des nombres que l’on additionne ou soustrait.', figure: 'terme' },
  { id: 'soustraction', term: 'Soustraction', definition: 'Opération qui retire une quantité d’une autre. Symbole : −.', figure: 'soustraction' },
  { id: 'moins', term: 'Moins', definition: 'Signe − de la soustraction : on retire.', figure: 'soustraction' },
  { id: 'difference', term: 'Différence', definition: 'Résultat d’une soustraction.', figure: 'difference' },
  { id: 'multiplication', term: 'Multiplication', definition: 'Opération d’addition répétée. Symbole : ×.', figure: 'multiplication' },
  { id: 'fois', term: 'Fois', definition: 'Mot qui annonce une multiplication (3 fois 4).', figure: 'multiplication' },
  { id: 'produit', term: 'Produit', definition: 'Résultat d’une multiplication.', figure: 'produit' },
  { id: 'facteur', term: 'Facteur', definition: 'Chacun des nombres que l’on multiplie.', figure: 'produit' },
  { id: 'division', term: 'Division', definition: 'Opération qui partage en parts égales. Symbole : ÷.', figure: 'division' },
  { id: 'quotient', term: 'Quotient', definition: 'Résultat d’une division. Quand on divise 12 par 3, le quotient est 4.', figure: 'quotient' },
  { id: 'reste', term: 'Reste', definition: 'Ce qui reste après une division euclidienne.', figure: 'division' },
  { id: 'dividende', term: 'Dividende', definition: 'Nombre que l’on divise.', figure: 'division' },
  { id: 'diviseur', term: 'Diviseur', definition: 'Nombre par lequel on divise.', figure: 'division' },
  { id: 'egal', term: 'Égal', definition: 'Signe = : les deux membres ont la même valeur.', figure: 'egal' },
  { id: 'superieur', term: 'Supérieur', definition: 'Signe > : plus grand que.', figure: 'compare' },
  { id: 'inferieur', term: 'Inférieur', definition: 'Signe < : plus petit que.', figure: 'compare' },
  { id: 'pair', term: 'Nombre pair', definition: 'Entier qui se termine par 0, 2, 4, 6 ou 8. On peut le diviser par 2 sans reste.', figure: 'pair-impair' },
  { id: 'impair', term: 'Nombre impair', definition: 'Entier qui se termine par 1, 3, 5, 7 ou 9. Quand on le divise par 2, il reste 1.', figure: 'pair-impair' },
  { id: 'operation', term: 'Opération', definition: 'Calcul (+, −, ×, ÷) effectué sur des nombres.', figure: 'addition' },
  { id: 'total', term: 'Total', definition: 'Résultat d’un calcul, souvent d’une addition.', figure: 'somme' },
]

export const GEOMETRY_GLOSSARY: GlossaryEntry[] = [
  { id: 'point', term: 'Point', definition: 'Emplacement précis du plan, sans dimension. On le note souvent avec une majuscule.', figure: 'point' },
  { id: 'droite', term: 'Droite', definition: 'Ligne illimitée dans les deux sens. On la note (AB) ou d.', figure: 'droite' },
  { id: 'segment', term: 'Segment', definition: 'Portion de droite limitée par deux points. On le note [AB].', figure: 'segment' },
  { id: 'demi-droite', term: 'Demi-droite', definition: 'Partie de droite qui part d’un point et s’étend indéfiniment d’un seul côté.', figure: 'demi-droite' },
  { id: 'angle', term: 'Angle', definition: 'Figure formée par deux demi-droites de même origine (le sommet).', figure: 'angle' },
  { id: 'angle-droit', term: 'Angle droit', definition: 'Angle qui mesure 90°. On le marque d’un petit carré.', figure: 'angle-droit' },
  { id: 'angle-aigu', term: 'Angle aigu', definition: 'Angle qui mesure plus de 0° et moins de 90°.', figure: 'angle-aigu' },
  { id: 'angle-obtus', term: 'Angle obtus', definition: 'Angle plus grand qu’un angle droit et plus petit qu’un angle plat (entre 90° et 180°).', figure: 'angle-obtus' },
  { id: 'cote', term: 'Côté', definition: 'Segment qui relie deux sommets voisins sur le contour du polygone.', figure: 'triangle' },
  { id: 'sommet', term: 'Sommet', definition: 'Point de rencontre de deux côtés d’un polygone ou d’un angle.', figure: 'triangle' },
  { id: 'perpendiculaire', term: 'Perpendiculaire', definition: 'Deux droites qui se coupent en formant un angle droit.', figure: 'perpendiculaire' },
  { id: 'parallele', term: 'Parallèle', definition: 'Deux droites qui ne se coupent jamais, même prolongées.', figure: 'parallele' },
  { id: 'triangle', term: 'Triangle', definition: 'Polygone à trois côtés et trois sommets.', figure: 'triangle' },
  { id: 'carre', term: 'Carré', definition: 'Quadrilatère à quatre côtés égaux et quatre angles droits.', figure: 'carre' },
  { id: 'rectangle', term: 'Rectangle', definition: 'Quadrilatère à quatre angles droits. Les côtés opposés ont la même longueur.', figure: 'rectangle' },
  { id: 'cercle', term: 'Cercle', definition: 'Ensemble des points situés à égale distance (le rayon) d’un centre.', figure: 'cercle' },
  { id: 'rayon', term: 'Rayon', definition: 'Segment qui joint le centre d’un cercle à un point du cercle.', figure: 'cercle' },
  { id: 'diametre', term: 'Diamètre', definition: 'Segment qui joint deux points du cercle en passant par le centre (deux rayons).', figure: 'cercle' },
  { id: 'centre', term: 'Centre', definition: 'Point fixe à partir duquel on mesure les rayons d’un cercle.', figure: 'cercle' },
  { id: 'milieu', term: 'Milieu', definition: 'Point d’un segment situé à égale distance des deux extrémités.', figure: 'milieu' },
  { id: 'axe-symetrie', term: 'Axe de symétrie', definition: 'Droite qui partage une figure en deux parties qui se superposent par pliage.', figure: 'axe-symetrie' },
  { id: 'polygone', term: 'Polygone', definition: 'Figure fermée formée de segments de droite (côtés).', figure: 'carre' },
]

export function mathGlossaryBank(typeId: string): readonly GlossaryEntry[] | undefined {
  if (typeId === LEGACY_ALGEBRA_GLOSSARY) return ALGEBRA_GLOSSARY
  if (typeId === LEGACY_GEOMETRY_GLOSSARY) return GEOMETRY_GLOSSARY
  return topicBanks.get(typeId)
}

export function mathGlossaryCompletionType(topic: string): string {
  return topic === 'reperage' ? 'reperage-completer' : `${topic}-completer-glossaire`
}

export function mathGlossaryCompletionBank(typeId: string): readonly GlossaryEntry[] | undefined {
  if (typeId === 'reperage-completer') return topicBanks.get(MATH_TOPIC_GLOSSARY_PREFIX + 'reperage')
  const suffix = '-completer-glossaire'
  if (!typeId.endsWith(suffix)) return
  return topicBanks.get(MATH_TOPIC_GLOSSARY_PREFIX + typeId.slice(0, -suffix.length))
}
