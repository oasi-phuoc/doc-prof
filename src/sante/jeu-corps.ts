import { pick, type Rng } from '@/math/rng'
import type { TcfCeAnnonce, TcfQuestion } from '@/tcf/types'
import { anatomyLabel, anatomyVocabulary, type AnatomyTerm } from './anatomie'

export const BODY_GAME_TYPE = 'sante-corps-ce-a1'
export const BODY_GAME_QUESTION_COUNT = 8
export type BodyGameLevel = 'A1' | 'A2'
export type BodyGameFormat = 'qcm_texte' | 'qcm_image'

const places = ['Dans la salle de sport', 'Dans la cour', 'Dans la classe', 'Sous le préau', 'Dans la salle de danse'] as const
const objects = ['un banc', 'une chaise', 'un tapis', 'un cerceau', 'une ligne'] as const
const terms = [...anatomyVocabulary.corps, ...anatomyVocabulary.visage]
const positions = ['devant', 'derrière', 'à côté de'] as const
const target = (id: string) => terms.find((term) => term.id === id)!

const scenarios = [
  ['Lina', 'Sami', 0, 0, 'tete', 'genou', 0], ['Jade', 'Malo', 1, 1, 'epaule', 'nez', 1],
  ['Nina', 'Hugo', 2, 2, 'ventre', 'coude', 2], ['Sara', 'Yanis', 3, 3, 'bras', 'main', 0],
  ['Mila', 'Noé', 4, 4, 'dos', 'pied', 1], ['Adam', 'Lina', 2, 1, 'genou', 'menton', 2],
  ['Inès', 'Nora', 3, 0, 'main', 'epaule', 0], ['Noé', 'Mia', 1, 3, 'menton', 'front', 1],
  ['Sami', 'Inès', 0, 4, 'pied', 'bras', 2], ['Zoé', 'Milo', 4, 2, 'coude', 'dos', 0],
  ['Léa', 'Nina', 0, 3, 'front', 'ventre', 1], ['Hugo', 'Léa', 1, 4, 'nez', 'genou', 2],
  ['Nora', 'Jade', 2, 0, 'ventre', 'tete', 0], ['Malo', 'Zoé', 3, 2, 'epaule', 'coude', 1],
  ['Mia', 'Adam', 4, 1, 'tete', 'pied', 2], ['Milo', 'Sara', 1, 2, 'bras', 'nez', 0],
  ['Yanis', 'Mila', 2, 3, 'genou', 'front', 1], ['Sam', 'Nino', 3, 4, 'main', 'menton', 2],
  ['Inès', 'Sam', 4, 0, 'coude', 'epaule', 0], ['Nino', 'Léa', 0, 1, 'pied', 'ventre', 1],
  ['Jade', 'Nino', 3, 1, 'nez', 'dos', 2], ['Mia', 'Hugo', 4, 3, 'menton', 'bras', 0],
  ['Léa', 'Mila', 0, 2, 'front', 'epaule', 1], ['Sara', 'Malo', 1, 0, 'dos', 'genou', 2],
  ['Nora', 'Milo', 2, 4, 'tete', 'main', 0],
] as const

function question(enonce: string, options: readonly string[], images?: readonly AnatomyTerm[]): TcfQuestion {
  const choix = options.map((texte, index) => ({ id: String(index + 1), texte, correct: index === 0 }))
  return {
    enonce, type_reponse: 'qcm_texte', choix, points: 1, melanger: true,
    ...(images ? { formes: { qcm_image: {
      melanger: true, choix: images.map(({ image }, index) => ({ id: String(index + 1), image, correct: index === 0 })),
    } } } : {}),
  }
}

const options = (value: string, pool: readonly string[]) => [value, ...pool.filter((choice) => choice !== value).slice(0, 2)]
const lower = (text: string) => text[0]!.toLowerCase() + text.slice(1)

function makeScenario(level: BodyGameLevel, row: typeof scenarios[number], index: number): TcfCeAnnonce {
  const [host, player, placeIndex, objectIndex, firstId, secondId, relationIndex] = row
  const first = target(firstId)
  const second = target(secondId)
  const place = places[placeIndex]
  const object = objects[objectIndex]
  const relation = positions[relationIndex]
  const side = index % 2 === 0 ? 'gauche' : 'droit'
  const otherSide = side === 'gauche' ? 'droit' : 'gauche'
  const firstLabel = anatomyLabel(first)
  const secondLabel = anatomyLabel(second)
  const position = relation === 'à côté de' && object.startsWith('un ') ? 'à côté d’' + object : relation + ' ' + object
  const a1 = `${place}, ${host} guide le jeu du corps. ${player} se place ${position}. Au premier signal, ${player} lève le bras ${side}. Au deuxième signal, ${player} touche ${firstLabel}. Ensuite, ${player} montre ${secondLabel}. En cas d’erreur, ${player} refait le geste. Pour finir, les deux élèves tapent dans leurs mains.`
  const a2 = `${place}, ${host} organise un jeu de gestes. ${player} attend ${position}, sans bouger. Quand ${host} tape une fois, ${player} lève le bras ${side} et garde le bras ${otherSide} baissé. Au deuxième signal, il faut toucher ${firstLabel} avant de montrer ${secondLabel}. ${host} rappelle la règle : on garde la dernière position jusqu’au troisième signal. Les deux élèves tapent alors dans leurs mains pour terminer.`
  const distractors = [target('pied'), target('tete'), target('ventre'), target('nez'), target('genou'), target('main')]
  const partQuestion = (prompt: string, correct: AnatomyTerm, excluded: AnatomyTerm) => {
    const choices = [correct, ...distractors.filter((term) => term !== correct && term !== excluded).slice(0, 2)]
    return question(prompt, choices.map((term) => anatomyLabel(term)), choices)
  }
  const questions = [
    question('Où se déroule le jeu ?', options(lower(place), places.map(lower))),
    question('Qui guide le jeu ?', [host, player, ['Alice', 'Basile', 'Clara'][index % 3]!]),
    question(`À quel endroit doit attendre ${player} ?`, [position, ...positions.filter((choice) => choice !== relation).map((choice) =>
      choice === 'à côté de' && object.startsWith('un ') ? 'à côté d’' + object : choice + ' ' + object)]),
    question('Quel bras faut-il lever au premier signal ?', [`Le bras ${side}`, `Le bras ${otherSide}`, 'Les deux bras']),
    partQuestion('Quelle partie du corps faut-il toucher au deuxième signal ?', first, second),
    partQuestion('Quelle partie du corps faut-il montrer ensuite ?', second, first),
    level === 'A2'
      ? question('Jusqu’à quand faut-il garder la dernière position ?', ['Jusqu’au troisième signal', 'Jusqu’au premier signal', 'Jusqu’au deuxième signal'])
      : question('Que fait l’élève en cas d’erreur ?', ['Refait le geste', 'Quitte le jeu', 'Change de place']),
    question('Quel geste termine le jeu ?', ['Taper dans ses mains', 'Lever les deux bras', 'S’asseoir sur le banc']),
  ]
  return {
    id: `sante-jeu-du-corps-${level.toLowerCase()}-${index + 1}`,
    niveau: level === 'A1' ? 'A0-A1' : 'A1-A2', competence: 'CE', type_exercice: 'annonce',
    scene: 'Le jeu du corps',
    support: { titre: 'Le jeu du corps', texte: level === 'A1' ? a1 : a2, image: null },
    questions,
  }
}

export const bodyGameBank = {
  A1: scenarios.map((row, i) => makeScenario('A1', row, i)),
  A2: scenarios.map((row, i) => makeScenario('A2', row, i)),
}

export function drawBodyGame(level: BodyGameLevel, rng: Rng, id?: string): TcfCeAnnonce {
  const bank = bodyGameBank[level]
  return bank.find((exercise) => exercise.id === id) ?? pick(rng, bank)
}
