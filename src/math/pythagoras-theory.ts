import { areaSquares, namedTriangle, pythagorasDrawing, sidesInCm } from './pythagoras-drawings'
import type { MathTheoryLesson } from './theory-lessons'

const triangle = ['A', 'B', 'C'] as const
const standardTriangle = { labels: triangle, turn: 0 } as const

const lessons = [
  {
    illustration: 'pythagore-reperer-theorie',
    title: 'Reconnaître un triangle rectangle',
    goal: 'Je repère le sommet de l’angle droit et je nomme l’hypoténuse.',
    words: [
      ['Angle droit', 'Un angle de 90°. Un petit carré le signale sur la figure.'],
      ['Hypoténuse', 'Le côté opposé à l’angle droit. C’est le plus long côté du triangle rectangle.'],
    ],
    steps: [
      'Je cherche le petit carré. Ici, le triangle ABC est rectangle en A.',
      'Les côtés [AB] et [AC] forment l’angle droit. Le côté [BC] est en face.',
      'Je retrouve les mêmes côtés quand le triangle est tourné.',
    ],
    example: 'Angle droit en A. Hypoténuse [BC]. BC désigne la longueur du segment [BC].',
    visualAlt: 'Triangle tourné, rectangle en A. Le côté BC est mis en évidence.',
    studyDiagram: { ...namedTriangle(6, 4, 115, triangle, { right: true, reveal: true }), questions: [] },
  },
  {
    illustration: 'pythagore-aires-theorie',
    title: 'Comprendre le théorème avec trois carrés',
    goal: 'Je relie les trois longueurs du triangle rectangle aux aires des carrés.',
    words: [
      ['Carré d’un nombre', 'Ce nombre multiplié par lui-même. 4² = 4 × 4 = 16.'],
      ['Aire du carré', 'La longueur du côté multipliée par elle-même. Si le côté est en cm, l’aire est en cm².'],
    ],
    steps: [
      'Sur chaque côté du triangle, je construis un carré.',
      'Le carré de 5 cm est construit sur l’hypoténuse. Son aire vaut 25 cm².',
      'Les deux autres carrés ont des aires de 9 cm² et 16 cm². Leur somme vaut aussi 25 cm².',
    ],
    example: 'Dans tout triangle ABC rectangle en A, BC² = AB² + AC².',
    visualAlt: 'Un triangle rectangle de côtés 3, 4 et 5 cm. Les carrés construits sur les côtés couvrent respectivement 9, 16 et 25 cm².',
    studyDiagram: { ...areaSquares([3, 4, 5], true), questions: [] },
  },
  {
    illustration: 'pythagore-hypotenuse-theorie',
    title: 'Calculer l’hypoténuse',
    goal: 'J’additionne les carrés des côtés de l’angle droit, puis je prends la racine carrée.',
    words: [
      ['Racine carrée', 'Le nombre positif ou nul dont le carré donne le nombre de départ. √25 = 5.'],
      ['Valeur approchée', 'Une valeur arrondie. Le signe ≈ indique « environ égal à ».'],
    ],
    steps: [
      'J’écris BC² = AB² + AC², puis je remplace AB et AC par leurs mesures dans la même unité.',
      'J’obtiens BC² = 5² + 7² = 74 cm².',
      'Je prends la racine carrée. Je garde √74 pour une valeur exacte, ou j’arrondis à la précision demandée.',
    ],
    example: 'BC = √74 cm ≈ 8,6 cm. Avec des côtés de 3 cm et 4 cm, la racine est exacte et BC = 5 cm.',
    visualAlt: 'Triangle ABC rectangle en A. AB mesure 5 cm et AC mesure 7 cm. BC est à calculer.',
    studyDiagram: pythagorasDrawing({ kind: 'length', ...standardTriangle, a: 5, given: 7, missing: 'hypotenuse', round: true }),
  },
  {
    illustration: 'pythagore-cote-theorie',
    title: 'Calculer un côté de l’angle droit',
    goal: 'Je pars du carré de l’hypoténuse et je soustrais le carré du côté connu.',
    words: [['Isoler', 'Écrire la longueur cherchée seule d’un côté de l’égalité.']],
    steps: [
      'J’écris BC² = AB² + AC², donc AC² = BC² − AB².',
      'Je calcule AC² = 13² − 5² = 169 − 25 = 144 cm².',
      'Je prends la racine carrée. Je vérifie que le résultat est plus petit que l’hypoténuse.',
    ],
    example: 'AC = √144 cm = 12 cm. Je vérifie avec 5² + 12² = 13².',
    visualAlt: 'Triangle ABC rectangle en A, avec AB de 5 cm et BC de 13 cm. AC est à calculer.',
    studyDiagram: pythagorasDrawing({ kind: 'length', ...standardTriangle, a: 5, given: 13, missing: 'leg', round: false }),
  },
  {
    illustration: 'pythagore-reciproque-theorie',
    title: 'Vérifier si un triangle est rectangle',
    goal: 'Je compare le carré du plus long côté à la somme des carrés des autres côtés.',
    words: [
      ['Réciproque', 'Si les deux valeurs sont égales, le triangle est rectangle.'],
      ['Contraposée', 'Si les deux valeurs sont différentes, le triangle est non rectangle.'],
    ],
    steps: [
      'Je repère le plus long côté BC. Je calcule séparément BC² et AB² + AC².',
      'Pour 6, 8 et 10 cm, les deux valeurs valent 100 cm². Le triangle est rectangle en A, en face de BC.',
      'Pour 6, 8 et 11 cm, j’obtiens 121 cm² et 100 cm². Le triangle est non rectangle.',
    ],
    example: '10² = 6² + 8². Avec 11 cm comme plus grand côté, 11² ≠ 6² + 8².',
    visualAlt: 'Triangle aux côtés de 6, 8 et 11 cm. Les longueurs permettent de vérifier si l’angle A est droit.',
    studyDiagram: { ...namedTriangle(6, 8, 35, triangle, { right: false, dimensions: sidesInCm([6, 8, 11]) }, 11), questions: [] },
  },
  {
    illustration: 'pythagore-quadrillage-theorie',
    title: 'Calculer une distance sur un quadrillage',
    goal: 'Je complète un triangle rectangle pour retrouver la distance directe entre deux points.',
    words: [['Distance directe', 'La longueur du segment qui relie les deux points.']],
    steps: [
      'Je trace un côté horizontal et un côté vertical entre les deux niveaux de A et B.',
      'Je compte 6 carreaux à l’horizontale et 8 à la verticale. Ici, un carreau représente 1 cm.',
      'Le segment AB est l’hypoténuse. Je calcule son carré, puis sa longueur.',
    ],
    example: 'AB² = 6² + 8² = 100 cm². AB = 10 cm.',
    visualAlt: 'Les points A et B sont distants de 6 carreaux à l’horizontale et de 8 à la verticale. Les pointillés forment les côtés de l’angle droit.',
    studyDiagram: pythagorasDrawing({ kind: 'grid', columns: 6, rows: 8, flip: false, round: false }),
  },
  {
    illustration: 'pythagore-situations-theorie',
    title: 'Utiliser Pythagore dans une situation',
    goal: 'Je choisis l’addition ou la soustraction selon la longueur demandée.',
    words: [['Schéma', 'Un dessin qui fait ressortir l’angle droit, les longueurs connues et la longueur cherchée.']],
    steps: [
      'Une échelle de 5 m est posée à 3 m d’un mur vertical. Le mur et le sol forment l’angle droit.',
      'L’échelle est l’hypoténuse. Je cherche la hauteur sur le mur, donc je soustrais les carrés.',
      'Je prends la racine carrée et je réponds avec l’unité.',
    ],
    example: 'Hauteur au carré = 5² − 3² = 16 m². L’échelle touche le mur à 4 m du sol.',
    visualAlt: 'Une échelle de 5 m touche le mur. Son pied est à 3 m du mur. La hauteur est indiquée par un point d’interrogation.',
    studyDiagram: pythagorasDrawing({ kind: 'context', scene: 'ladder', a: 3, given: 5, missing: 'leg', round: false }),
  },
] satisfies MathTheoryLesson[]

const [introduction, ...continuation] = lessons
export const pythagorasTheory = { ...introduction!, continuation }
