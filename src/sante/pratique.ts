import { pick, shuffle, type Rng } from '@/math/rng'
import type { MathItem } from '@/math/types'
import { ANATOMY_IMAGES, anatomyLabel, anatomyPainArticle, anatomyPainPlace, anatomyVocabulary,
  extraPainTerms, type AnatomyTerm, type AnatomyTopic } from './anatomie'
import { anatomyModels } from './anatomie-modeles'
import { anatomyTexts, painComprehension, painContractions, painNumber, painPronouns, painScenes, painSituations, painVerb } from './anatomie-textes'
import type { SanteChoice, SanteGap, SantePracticeActivity, SantePracticeItem } from './pratique-types'

const allTerms = new Map([...Object.values(anatomyVocabulary).flat(), ...extraPainTerms].map((term) => [term.id, term]))
const painTerms = [...allTerms.values()].filter(({ id }) => [
  'tete', 'epaule', 'bras', 'coude', 'main', 'ventre', 'dos', 'jambe', 'genou', 'pied',
  'nez', 'yeux', 'oreilles', 'dents', 'bouche', 'visage', 'cou', 'poignet', 'cheville', 'gorge',
].includes(id))

const glossaryImage = (term: AnatomyTerm) => ({ src: term.image, alt: anatomyLabel(term) })
const select = <T>(rng: Rng, array: readonly T[], count: number): T[] => shuffle(rng, [...array]).slice(0, count)

function interpret(key: string) {
  const [id, number] = key.split(':')
  const term = allTerms.get(id!)!
  const plural = number === 'p' || (number !== 's' && term.shownPlural)
  return { term, plural, word: plural ? term.plural : term.singular }
}

function item(practice: SantePracticeItem, answer: string, hideItemNumber = false): MathItem {
  return { layout: 'sante-practice', santePractice: practice, answer, ...(hideItemNumber ? { hideItemNumber } : {}) }
}

function chooseWords(term: AnatomyTerm, pool: readonly AnatomyTerm[], rng: Rng, images = false): SanteChoice[] {
  const terms = [term, ...select(rng, pool.filter((candidate) => candidate.singular !== term.singular), 2)]
  return shuffle(rng, terms.map((candidate) => ({
    value: anatomyLabel(candidate),
    ...(images ? { image: glossaryImage(candidate) } : {}),
    correct: candidate.id === term.id,
  })))
}

function plainChoices(values: readonly string[], answer: string, rng: Rng): SanteChoice[] {
  return shuffle(rng, values.map((value) => ({ value, correct: value === answer })))
}

function vocabulary(terms: readonly AnatomyTerm[], cardsPerPage: number): MathItem[] {
  const cards: MathItem[] = []
  for (let start = 0; start < terms.length; start += cardsPerPage) {
    const vocabEntries = terms.slice(start, start + cardsPerPage).map((term) => ({
      id: term.id, label: anatomyLabel(term), imageSrc: term.image, audioSrc: term.audio,
    }))
    cards.push({
      layout: 'vocab-table', vocabEntries, vocabCols: Math.min(3, vocabEntries.length),
      vocabRows: Math.ceil(vocabEntries.length / 3), noPoints: true, answer: vocabEntries.map(({ label }) => label).join(' · '),
    })
  }
  return cards
}

function match(left: readonly { text?: string; image?: ReturnType<typeof glossaryImage> }[], answers: readonly string[], rng: Rng) {
  const order = shuffle(rng, answers.map((_, index) => index))
  if (order.length > 1 && order.every((value, index) => value === index)) order.push(order.shift()!)
  const links = answers.map((_, index) => order.indexOf(index))
  return item({ kind: 'match', left, right: order.map((index) => answers[index]!), links }, answers.join(' · '), true)
}

function diagram(topic: AnatomyTopic, count: number, qcm: boolean, rng: Rng) {
  const model = pick(rng, [...anatomyModels[topic]])
  const markers: { x: number; y: number; label: string; choices?: SanteChoice[] }[] = []
  for (const [id, x, y] of shuffle(rng, [...model.points])) {
    if (markers.length >= Math.min(8, count)) break
    if (markers.some((marker) => Math.hypot(marker.x - x, marker.y - y) < 10)) continue
    const term = allTerms.get(id)!
    markers.push({ x, y, label: anatomyLabel(term), ...(qcm ? { choices: chooseWords(term, anatomyVocabulary[topic], rng) } : {}) })
  }
  return item({ kind: 'diagram', image: model.image, markers }, markers.map(({ label }) => label).join(' · '), true)
}

function readingGap(topic: AnatomyTopic, rng: Rng) {
  const passage = pick(rng, [...anatomyTexts[topic]])
  const parts: SanteGap[] = []
  let cursor = 0
  for (const found of passage.matchAll(/\{([a-z:-]+)\}/g)) {
    const at = found.index!
    parts.push({ text: passage.slice(cursor, at), blank: interpret(found[1]!).word })
    cursor = at + found[0].length
  }
  parts.push({ text: passage.slice(cursor) })
  const answers = parts.flatMap(({ blank }) => blank ?? [])
  return item({ kind: 'gaps', parts, wordBank: shuffle(rng, [...new Set(answers)]) }, answers.join(' · '), true)
}

function articleExercise(term: AnatomyTerm, rng: Rng): MathItem {
  const plural = rng() < .45
  const noun = plural ? term.plural : term.singular
  const article = plural ? 'les' : term.article
  // Cinq cadres par mot et par nombre, sans contractions qui changeraient l’article attendu.
  const [before, after] = pick(rng, [
    ['Sur le dessin, je montre ', ' pour expliquer.'],
    ['Pour répondre, l’élève indique ', ' avec son doigt.'],
    ['Sur la fiche de sciences, je colorie ', ' en jaune.'],
    ['Avec une flèche, la professeure repère ', ' sur le schéma.'],
    ['Dans le manuel, nous cherchons ', ' sur l’illustration.'],
  ])
  return item({ kind: 'gaps', parts: [{ text: before!, blank: article }, {
    text: (article === 'l’' ? '' : ' ') + noun + after,
  }] }, article)
}

function anatomyExercises(activity: SantePracticeActivity, topic: AnatomyTopic, count: number, rng: Rng): MathItem[] {
  const pool = anatomyVocabulary[topic]
  const concepts = [...new Map(pool.map((term) => [term.singular, term])).values()]
  const terms = select(rng, activity.kind === 'genre' || activity.kind === 'articles' ? concepts : pool, count)
  switch (activity.kind) {
    case 'vocabulaire':
      return vocabulary(pool, topic === 'corps' ? 12 : 6)
    case 'relier':
      return [match(terms.map((term) => ({ image: glossaryImage(term) })), terms.map((term) => anatomyLabel(term)), rng)]
    case 'genre': {
      const entries = terms.map((term) => ({ label: term.shownPlural ? term.plural : term.singular, gender: term.gender }))
      return [item({ kind: 'gender', entries }, entries.map(({ label, gender }) => `${label} (${gender})`).join(' · '), true)]
    }
    case 'reperes':
    case 'reperes-qcm':
      return [diagram(topic, count, activity.kind === 'reperes-qcm', rng)]
    case 'texte':
      return [readingGap(topic, rng)]
    case 'singulier':
    case 'pluriel': {
      const plural = activity.kind === 'pluriel'
      return select(rng, concepts, count).map((term) => {
        const answer = anatomyLabel(term, plural)
        return item({ kind: 'line', prompt: anatomyLabel(term, !plural), answer }, answer)
      })
    }
    case 'articles':
      return terms.map((term) => articleExercise(term, rng))
    case 'definition':
    case 'definition-qcm':
    case 'definition-images':
      return terms.map((term) => {
        const prompt = pick(rng, [...term.definitions])
        const answer = anatomyLabel(term)
        if (activity.kind === 'definition') return item({ kind: 'line', prompt, answer }, answer)
        return item({ kind: 'choice', prompt, choices: chooseWords(term, pool, rng, activity.kind === 'definition-images') }, answer)
      })
    case 'phrases':
    case 'phrases-orale':
      return terms.map((term) => {
        const [prefix, completion] = term.action.split('|')
        const answer = `${prefix} ${completion}`
        return item({ kind: 'line', image: glossaryImage(term), prefix, answer }, answer)
      })
    case 'dessiner':
      return terms.map((term) => item({ kind: 'draw', label: anatomyLabel(term), image: glossaryImage(term) }, anatomyLabel(term)))
    case 'verbes': {
      const pairs = [
        ['cheveux', 'brosser'], ['yeux', 'voir'], ['oreilles', 'écouter'], ['nez', 'sentir'],
        ['bouche', 'parler'], ['levres', 'sourire'], ['dents', 'mordre'], ['langue', 'goûter'],
      ] as const
      const selected = select(rng, pairs, count)
      return [match(selected.map(([key]) => ({ text: anatomyLabel(allTerms.get(key)!) })), selected.map(([, verb]) => verb), rng)]
    }
    case 'ecouter':
      return select(rng, pool.filter(({ audio }) => audio), count).map((term) => item({
        kind: 'choice', audio: term.audio, prompt: 'Quel mot entendez-vous ?', choices: chooseWords(term, pool, rng, true),
      }, anatomyLabel(term)))
    default:
      return []
  }
}

function painAnswer(person: string, key: string): string {
  const { term, plural } = interpret(key)
  return `${painVerb[person]} mal ${anatomyPainPlace(term, plural)}.`
}

function painExercises(activity: SantePracticeActivity, count: number, rng: Rng): MathItem[] {
  switch (activity.kind) {
    case 'mal-preposition':
    case 'mal-preposition-qcm': {
      const qcm = activity.kind === 'mal-preposition-qcm'
      return select(rng, painContractions, count).map(([start, key]) => {
        const { term, word, plural } = interpret(key)
        const blank = anatomyPainArticle(term, plural)
        return item({
          kind: 'gaps',
          parts: [{ text: start + ' ', blank, ...(qcm ? { choices: plainChoices(['à la', 'au', 'à l’', 'aux'], blank, rng) } : {}) },
            { text: (blank === 'à l’' ? '' : ' ') + word + '.' }],
        }, blank)
      })
    }
    case 'mal-personne':
      return select(rng, painPronouns, count).map(([person, key]) => {
        const { word } = interpret(key)
        const answer = painAnswer(person, key)
        return item({ kind: 'line', prompt: `${person} / ${word}`, answer }, answer)
      })
    case 'mal-nombre':
      return select(rng, painNumber, count).map(([from, first, to, second]) => {
        const answer = painAnswer(to, second)
        return item({ kind: 'line', prompt: painAnswer(from, first), prefix: to, answer }, answer)
      })
    case 'mal-image':
      return select(rng, painTerms.filter(({ id }) => id !== 'gorge'), count).map((term) => {
        const answer = `J’ai mal ${anatomyPainPlace(term)}.`
        return item({ kind: 'line', image: glossaryImage(term), answer }, answer)
      })
    case 'mal-comprendre':
      return select(rng, painComprehension, count).map(({ text, person, places, question }) => {
        const choices = places.map((place) => painAnswer(person, place))
        return item({ kind: 'choice', passage: text, prompt: question, choices: plainChoices(choices, choices[0]!, rng) }, choices[0]!)
      })
    case 'mal-ecouter':
      return select(rng, painTerms.filter(({ audio }) => audio), count).map((term) => {
        const choices = [term, ...select(rng, painTerms.filter(({ id }) => id !== term.id), 2)]
          .map((choice) => `J’ai mal ${anatomyPainPlace(choice)}.`)
        return item({
          kind: 'choice', audio: term.audio, prompt: 'Quelle phrase correspond au mot entendu ?',
          choices: plainChoices(choices, choices[0]!, rng),
        }, choices[0]!)
      })
    case 'mal-situation':
      return select(rng, painSituations, count).map(([prompt, person, key]) => {
        const answer = painAnswer(person, key)
        return item({ kind: 'line', prompt: `${prompt} (${interpret(key).word})`, answer }, answer)
      })
    case 'mal-scene':
      return select(rng, painScenes, count).map(({ clip, term, alt }) => {
        const answer = `La personne a mal ${anatomyPainPlace(allTerms.get(term)!)}.`
        return item({ kind: 'line', image: { src: ANATOMY_IMAGES + 'douleur-' + clip + '.webp', alt }, answer }, answer)
      })
    default:
      return []
  }
}

export function generateSantePractice(activity: SantePracticeActivity, count: number, rng: Rng): MathItem[] {
  const size = Number.isFinite(count) && count > 0 ? Math.max(1, Math.min(20, Math.floor(count))) : activity.defaultCount
  return activity.anatomy ? anatomyExercises(activity, activity.anatomy, size, rng) : painExercises(activity, size, rng)
}
