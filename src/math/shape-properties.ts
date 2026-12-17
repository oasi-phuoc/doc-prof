import { shuffle, type Rng } from './rng'
import type { MathTheoryGuideDetails, MathTheoryLesson } from './theory-lessons'
import type { Difficulty, Figure, FigureDims, MathItem } from './types'

export const SHAPE_PROPERTIES_TOPIC = 'proprietes-formes'
export const MIXED_PROPERTIES = 'proprietes-formes-mixtes'
export const ALL_PROPERTIES_THEORY = 'math-theorie-proprietes-formes-ensemble'
export const SHAPE_PROPERTIES_REVIEW = 'proprietes-formes-deviner'

type Fact = readonly [label: string, answer: string]
type ShapeStudy = {
  id: string
  figure: Figure
  dims?: FigureDims
  name: string
  clue: string
  object: string
  facts: readonly Fact[]
  application: Fact
  warning: string
}

export const shapeStudies: readonly ShapeStudy[] = [
  {
    id: 'carre', figure: 'square', name: 'Le carré', object: 'un carreau de mosaïque',
    clue: 'J’ai quatre côtés de même longueur et quatre angles droits.',
    facts: [['Côtés', '4 de même longueur'], ['Sommets', '4'], ['Angles droits', '4'], ['Paires de côtés parallèles', '2'], ['Axes de symétrie', '4']],
    application: ["Je tourne un carreau carré d’un quart de tour.", "Ses côtés et ses angles gardent les mêmes propriétés."],
    warning: 'Un carré tourné reste un carré. Regarde ses côtés et ses angles.',
  },
  {
    id: 'rectangle', figure: 'rectangle', name: 'Le rectangle', object: 'une feuille de papier',
    clue: 'J’ai quatre angles droits. Deux côtés voisins ont des longueurs différentes.',
    facts: [['Côtés', '4'], ['Côtés de même longueur', 'les côtés opposés'], ['Angles droits', '4'], ['Paires de côtés parallèles', '2'], ['Axes de symétrie de ce rectangle', '2']],
    application: ["Un rectangle mesure 8 cm sur 4 cm.", "Les deux côtés de 8 cm sont opposés. Les quatre angles sont droits."],
    warning: 'Un carré est aussi un rectangle. Un rectangle non carré a deux axes de symétrie.',
  },
  {
    id: 'losange', figure: 'rhombus', name: 'Le losange', object: 'un motif en forme de diamant',
    clue: 'J’ai quatre côtés de même longueur et aucun angle droit.',
    facts: [['Côtés', '4 de même longueur'], ['Sommets', '4'], ['Angles droits de ce losange', '0'], ['Paires de côtés parallèles', '2'], ['Axes de symétrie de ce losange', '2']],
    application: ["Les côtés d’un motif valent tous 5 cm. Ses angles ne sont pas droits.", "Le motif est un losange non carré."],
    warning: 'Un carré est aussi un losange. Les deux diagonales d’un losange non carré sont ses axes de symétrie.',
  },
  {
    id: 'parallelogramme', figure: 'parallelogram', name: 'Le parallélogramme', object: 'un motif incliné sur un tissu',
    clue: 'Mes côtés opposés sont parallèles. Je n’ai ni angle droit ni quatre côtés égaux.',
    facts: [['Côtés', '4'], ['Paires de côtés parallèles', '2'], ['Côtés de même longueur', 'les côtés opposés'], ['Angles opposés', 'égaux'], ['Axes de symétrie de cette figure', '0']],
    application: ["Sur un motif, chaque côté est parallèle à celui qui lui fait face.", "Les côtés parallèles forment deux paires."],
    warning: 'Un rectangle et un losange sont des parallélogrammes particuliers. Ils ont leurs propres axes.',
  },
  {
    id: 'trapeze', figure: 'trapezoid', dims: { trapezoidKind: 'scalene' }, name: 'Le trapèze', object: 'le contour d’un abat-jour vu de face',
    clue: 'J’ai quatre côtés et une seule paire de côtés parallèles. Mes autres côtés sont différents et aucun angle n’est droit.',
    facts: [['Côtés', '4'], ['Paires de côtés parallèles', '1'], ['Nom des côtés parallèles', 'les bases'], ['Angles droits de ce trapèze', '0'], ['Axes de symétrie de ce trapèze', '0']],
    application: ["Sur un plan, le haut d’une pièce et le bas sont parallèles.", "Si les bords latéraux ne le sont pas, il y a une seule paire de parallèles."],
    warning: 'Dans ces exercices, les trapèzes ont une seule paire de côtés parallèles.',
  },
  {
    id: 'trapeze-isocele', figure: 'trapezoid', dims: { trapezoidKind: 'isosceles' }, name: 'Le trapèze isocèle', object: 'une jardinière vue de face',
    clue: 'Mes deux bases sont parallèles et mes deux autres côtés ont la même longueur.',
    facts: [['Côtés', '4'], ['Paires de côtés parallèles', '1'], ['Côtés non parallèles', 'égaux'], ['Angles droits', '0'], ['Axes de symétrie', '1']],
    application: ["Les côtés inclinés d’une jardinière ont la même longueur.", "La coupe a un axe au milieu, perpendiculaire aux bases."],
    warning: 'Les côtés non parallèles sont égaux. Les deux bases ont des longueurs différentes.',
  },
  {
    id: 'trapeze-rectangle', figure: 'trapezoid', dims: { trapezoidKind: 'rectangle' }, name: 'Le trapèze rectangle', object: 'un panneau dont un côté est incliné',
    clue: 'J’ai quatre côtés, une seule paire de côtés parallèles et deux angles droits.',
    facts: [['Côtés', '4'], ['Paires de côtés parallèles', '1'], ['Angles droits', '2'], ['Axes de symétrie', '0']],
    application: ["Je place mon équerre le long du côté vertical du dessin.", "Ce côté forme un angle droit avec chacune des deux bases."],
    warning: 'Les deux angles droits touchent le même côté. Ce côté est perpendiculaire aux deux bases.',
  },
  {
    id: 'triangle', figure: 'triangle', dims: { triangleKind: 'scalene' }, name: 'Le triangle scalène', object: 'un motif triangulaire irrégulier',
    clue: 'J’ai trois côtés de longueurs différentes et aucun angle droit.',
    facts: [['Côtés', '3 de longueurs différentes'], ['Sommets', '3'], ['Angles droits de ce triangle', '0'], ['Axes de symétrie', '0']],
    application: ["Un triangle a des côtés de 4 cm, 5 cm et 6 cm.", "Les trois côtés sont différents. Le triangle est scalène."],
    warning: 'Un triangle scalène possède trois côtés différents. Il peut aussi avoir un angle droit.',
  },
  {
    id: 'triangle-equilateral', figure: 'triangle', dims: { triangleKind: 'equilateral' }, name: 'Le triangle équilatéral', object: 'un panneau de danger',
    clue: 'J’ai trois côtés égaux et chacun de mes angles mesure 60°.',
    facts: [['Côtés', '3 de même longueur'], ['Sommets', '3'], ['Mesure de chaque angle', '60°'], ['Angles droits', '0'], ['Axes de symétrie', '3']],
    application: ["Un panneau triangulaire a trois côtés de 40 cm.", "Le triangle est équilatéral. Ses trois angles mesurent 60° chacun."],
    warning: 'Teste les trois côtés. Deux côtés égaux ne suffisent pas pour conclure.',
  },
  {
    id: 'triangle-isocele', figure: 'triangle', dims: { triangleKind: 'isosceles' }, name: 'Le triangle isocèle', object: 'un toit vu de face',
    clue: 'J’ai exactement deux côtés égaux et aucun angle droit.',
    facts: [['Côtés de même longueur sur ce dessin', '2'], ['Sommets', '3'], ['Angles à la base', 'égaux'], ['Angles droits de ce triangle', '0'], ['Axes de symétrie de ce triangle', '1']],
    application: ["Les deux pans d’un toit ont la même longueur de chaque côté du sommet.", "Le contour triangulaire a au moins deux côtés égaux."],
    warning: 'Un triangle isocèle peut avoir un angle droit. Le dessin de cette fiche n’en a aucun.',
  },
  {
    id: 'triangle-rectangle', figure: 'triangle', dims: { triangleKind: 'right' }, name: 'Le triangle rectangle', object: 'une équerre',
    clue: 'J’ai trois côtés de longueurs différentes et un angle à 90°.',
    facts: [['Côtés', '3'], ['Sommets', '3'], ['Angles droits', '1'], ['Côté en face de l’angle droit', 'l’hypoténuse'], ['Axes de symétrie de ce triangle', '0']],
    application: ["Je reconnais le coin droit d’une équerre.", "Le côté en face de ce coin est l’hypoténuse."],
    warning: 'Un triangle rectangle peut aussi être isocèle. Il a alors un axe de symétrie.',
  },
  {
    id: 'pentagone', figure: 'pentagon', name: 'Le pentagone', object: 'une plaque à cinq côtés',
    clue: 'Mon contour est formé de cinq segments. J’ai cinq sommets.',
    facts: [['Côtés', '5'], ['Sommets', '5'], ['Angles', '5'], ['Nom de la famille', 'polygones']],
    application: ["Un plan représente une parcelle avec cinq bords droits.", "La parcelle a la forme d’un pentagone."],
    warning: 'Un pentagone peut avoir des côtés de longueurs différentes.',
  },
  {
    id: 'cercle', figure: 'circle', name: 'Le cercle', object: 'le bord d’une assiette',
    clue: 'Mon bord est courbe. Tous ses points sont à la même distance de mon centre.',
    facts: [['Côtés droits', '0'], ['Sommets', '0'], ['Rayon', 'du centre au bord'], ['Diamètre', 'deux fois le rayon'], ['Axes de symétrie', 'une infinité']],
    application: ["Sur le plan d’une table ronde, le rayon mesure 40 cm.", "Le diamètre mesure 80 cm."],
    warning: 'Le cercle est le contour. Le disque comprend aussi toute la surface intérieure.',
  },
  {
    id: 'ovale', figure: 'oval', name: 'L’ellipse', object: 'un miroir ovale',
    clue: 'Mon contour est ovale, plus large que haut. J’ai un axe horizontal et un axe vertical.',
    facts: [['Côtés droits', '0'], ['Sommets', '0'], ['Axes de symétrie de cette ellipse', '2'], ['Longueur des deux axes de cette ellipse', 'différente']],
    application: ["Je plie un dessin d’ellipse suivant sa largeur ou sa longueur.", "Les deux moitiés se superposent pour chacun des deux plis."],
    warning: 'Cette ellipse a deux axes. Tous les contours ovales n’en ont pas forcément deux.',
  },
  {
    id: 'cube', figure: 'cube', name: 'Le cube', object: 'un dé',
    clue: 'Je suis un solide à six faces carrées. Toutes mes arêtes ont la même longueur.',
    facts: [['Faces planes', '6'], ['Forme des faces', 'carrés'], ['Arêtes', '12'], ['Sommets', '8']],
    application: ["Une boîte a six faces de 4 cm sur 4 cm et toutes ses arêtes sont égales.", "C’est un cube."],
    warning: 'Une face est une surface. Une arête est le segment entre deux faces.',
  },
  {
    id: 'pave', figure: 'cuboid', name: 'Le pavé droit', object: 'une boîte à chaussures',
    clue: 'Je suis un solide à six faces rectangulaires. Mes arêtes n’ont pas toutes la même longueur.',
    facts: [['Faces planes', '6'], ['Forme des faces', 'rectangles'], ['Arêtes', '12'], ['Sommets', '8']],
    application: ["Une boîte mesure 20 cm de long, 12 cm de large et 8 cm de haut.", "Elle a la forme d’un pavé droit qui n’est pas un cube."],
    warning: 'Le cube est un pavé droit particulier. Ses six faces sont des carrés.',
  },
  {
    id: 'cylindre', figure: 'cylinder', name: 'Le cylindre', object: 'une boîte de conserve',
    clue: 'J’ai deux bases planes rondes et identiques. Une surface courbe les relie.',
    facts: [['Bases planes', '2'], ['Forme d’une base', 'disque'], ['Surfaces courbes', '1'], ['Sommets', '0']],
    application: ["Je retourne une boîte de conserve et je regarde le dessous.", "Le dessous et le dessus sont deux disques identiques."],
    warning: 'En perspective, les bases semblent ovales. Vues de face, ce sont des disques.',
  },
  {
    id: 'cone', figure: 'cone', name: 'Le cône', object: 'un cornet de glace',
    clue: 'J’ai une base ronde et une seule pointe.',
    facts: [['Bases planes', '1'], ['Forme de la base', 'disque'], ['Surfaces courbes', '1'], ['Sommets', '1']],
    application: ["Je pose un cornet à l’envers sur la table.", "Son ouverture dessine un disque et la pointe reste en haut."],
    warning: 'Un cône garde sa base ronde. Une pyramide possède une base polygonale.',
  },
  {
    id: 'sphere', figure: 'sphere', name: 'La sphère', object: 'un ballon',
    clue: 'Je suis la surface d’un solide rond dans toutes les directions. Je n’ai aucune face plane.',
    facts: [['Faces planes', '0'], ['Surfaces courbes', '1'], ['Arêtes', '0'], ['Sommets', '0']],
    application: ["Je mesure la distance du centre du ballon à sa surface dans deux directions.", "Pour une sphère, cette distance est le même rayon dans les deux directions."],
    warning: 'La sphère est la surface. La boule comprend aussi tout le volume intérieur.',
  },
]

export function shapePropertyType(study: ShapeStudy) {
  return `${SHAPE_PROPERTIES_TOPIC}-${study.id}`
}

const byType = new Map(shapeStudies.map((study) => [shapePropertyType(study), study]))

export const shapeStudyById = new Map(shapeStudies.map(study => [study.id, study]))

export function shapePropertyItem(study: ShapeStudy, limit: number, rng?: Rng, mixed = true): MathItem {
  const facts = (rng ? shuffle(rng, study.facts) : study.facts).slice(0, limit)
  return {
    layout: 'geo', figure: study.figure, dims: study.dims,
    ...(mixed && { propertyShape: study.id, propertyLimit: limit }),
    propertyLines: facts.map(([label, answer]) => ({ label, answer })),
    answer: facts.map(([label, answer]) => `${label} : ${answer}`).join(' · '),
  }
}

// When a question is locked or outside the requested selection, its shape
// also has to be reserved before drawing the other questions.
export function redrawMixedProperties(items: MathItem[], selections: readonly string[] | undefined, difficulty: Difficulty,
  rng: Rng, eligible: (item: MathItem, index: number) => boolean) {
  const choices = items.map((item, index) => (eligible(item, index) ? selections?.[index] : item.propertyShape) ?? '')
  const fresh = tryGenerateShapeProperties(MIXED_PROPERTIES, rng, items.length, difficulty, choices)!
  return items.map((item, index) => {
    if (!eligible(item, index) || !fresh[index]) return item
    const replacement = fresh[index]
    if (replacement.answer === item.answer && replacement.propertyShape === item.propertyShape) {
      const lines = replacement.propertyLines!
      replacement.propertyLines = [...lines.slice(1), lines[0]!]
      replacement.answer = replacement.propertyLines.map(({label, answer}) => `${label} : ${answer}`).join(' · ')
    }
    return { ...item, ...replacement }
  })
}

export function tryGenerateShapeProperties(type: string, rng: Rng, count: number, difficulty: Difficulty,
  selections: readonly string[] = []): MathItem[] | undefined {
  if (type === SHAPE_PROPERTIES_REVIEW) {
    return shuffle(rng, shapeStudies).slice(0, count).map((study) => ({
      layout: 'text', prompt: study.clue, answer: study.name,
    }))
  }
  const limit = difficulty === 'facile' ? 3 : difficulty === 'moyen' ? 4 : Math.max(...shapeStudies.map(study => study.facts.length))
  if (type === MIXED_PROPERTIES) {
    // Reserve even the shapes pinned later on the sheet before drawing the other questions.
    const reserved = new Set(selections.slice(0, count))
    const available = shuffle(rng, shapeStudies.filter(study => !reserved.has(study.id)))
    return Array.from({ length: Math.min(count, shapeStudies.length) }, (_, index) => {
      const study = shapeStudyById.get(selections[index]) ?? available.pop()!
      return shapePropertyItem(study, limit, rng)
    })
  }
  const study = byType.get(type)
  return study ? [shapePropertyItem(study, limit, rng, false)] : undefined
}

export function shapePropertyLesson(study: ShapeStudy, numeral: string): MathTheoryLesson & { guide: MathTheoryGuideDetails } {
  const solid = ['cube', 'cuboid', 'cylinder', 'cone', 'sphere'].includes(study.figure)
  const words: MathTheoryLesson['words'] = solid
    ? [['Face plane', 'Une surface plate.', 'given'], ['Arête', 'Le bord entre deux faces.', 'step'], ['Sommet', 'Une pointe ou un coin.', 'result']]
    : [['Côté', 'Un segment sur le bord.', 'given'], ['Angle droit', 'Un angle de 90°.', 'step'], ['Axe de symétrie', 'Une ligne de pliage qui superpose les deux parties.', 'result']]
  if (study.figure === 'circle') {
    words.splice(0, 2, ['Rayon', 'Du centre à un point du cercle.', 'given'], ['Diamètre', 'D’un point du cercle à l’autre en passant par le centre.', 'step'])
  }
  if (study.id === 'triangle-rectangle') {
    words[2] = ['Hypoténuse', 'Le côté face à l’angle droit.', 'result']
  }
  if (study.figure === 'trapezoid') {
    words[0] = ['Bases', 'Les deux côtés parallèles du trapèze.', 'given']
  }
  return {
    title: study.name,
    goal: study.clue,
    words,
    steps: study.facts.map(([label, value]) => `${label} : ${value}.`),
    example: '',
    visualAlt: study.name,
    illustration: `propriete-${study.id}`,
    guide: {
      numeral,
      warning: study.warning,
      takeaway: study.clue,
      geometry: {
        objectives: [`Reconnaître ${study.name[0]!.toLowerCase()}${study.name.slice(1)}.`, 'Décrire ses propriétés.'],
        recall: solid ? 'Un solide occupe de la place. Je peux le regarder de plusieurs côtés.' : 'Une figure plane se dessine sur une feuille.',
        context: `J’observe ${study.object}. Je compare son contour ou sa forme au dessin.`,
        examples: [
          { label: 'Décrire le modèle', text: `Je repère la propriété « ${study.facts[0]![0].toLowerCase()} ».`, calculation: study.facts[0]![1] },
          { label: 'Autre situation', text: study.application[0], calculation: study.application[1] },
        ],
      },
    },
  }
}
