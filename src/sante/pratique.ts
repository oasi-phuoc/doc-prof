import { pick, shuffle, type Rng } from '@/math/rng'
import type { MathItem } from '@/math/types'
import type { TcfCoComplet, TcfQuestion } from '@/tcf/types'
import { ANATOMY_IMAGES, anatomyLabel, anatomyPainArticle, anatomyPainPlace, anatomyVocabulary,
  extraPainTerms, type AnatomyTerm, type AnatomyTopic } from './anatomie'
import { anatomyModels, type AnatomyModel } from './anatomie-modeles'
import { anatomyArticlePhrases } from './anatomie-articles'
import { actionPronouns, anatomyActions, conjugateAnatomyAction } from './anatomie-actions'
import { drawAnatomyReading } from './anatomie-lectures'
import { painComprehension, painContractions, painNumber, painPronouns, painScenes, painSituations, painVerb } from './anatomie-textes'
import { SANTE_PAIN_ARTICLES } from './pratique-catalogue'
import type { SanteChoice, SanteMatchEdit, SantePracticeActivity, SantePracticeItem } from './pratique-types'

const allTerms = new Map([...Object.values(anatomyVocabulary).flat(), ...extraPainTerms].map((term) => [term.id, term]))
const painTerms = [...allTerms.values()].filter(({ id }) => [
  'tete', 'epaule', 'bras', 'coude', 'main', 'ventre', 'dos', 'jambe', 'genou', 'pied',
  'nez', 'yeux', 'oreilles', 'dents', 'bouche', 'visage', 'cou', 'poignet', 'cheville', 'gorge',
].includes(id))
const faceVerbs = [
  ['cheveux', 'brosser'], ['yeux', 'voir'], ['oreilles', 'écouter'], ['nez', 'sentir'],
  ['bouche', 'parler'], ['levres', 'sourire'], ['dents', 'mordre'], ['langue', 'goûter'],
] as const
const painImageTerms = painTerms.filter(({ id }) => id !== 'gorge')
const painAudioTerms = painTerms.filter(({ audio }) => audio)

const glossaryImage = (term: AnatomyTerm) => ({ src: term.image, alt: anatomyLabel(term) })
const select = <T>(rng: Rng, array: readonly T[], count: number): T[] => shuffle(rng, [...array]).slice(0, count)

export function painChoiceImage(value: string): SanteChoice['image'] {
  const term = painTerms.find(candidate => [false, true].some(plural =>
    value.endsWith(` mal ${anatomyPainPlace(candidate, plural)}.`)))
  return term ? glossaryImage(term) : undefined
}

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
      vocabRows: Math.ceil(cardsPerPage / 3), noPoints: true, answer: vocabEntries.map(({ label }) => label).join(' · '),
    })
  }
  return cards
}

function match(left: Extract<SantePracticeItem, { kind: 'match' }>['left'], answers: readonly string[], rng: Rng) {
  const order = shuffle(rng, answers.map((_, index) => index))
  if (order.length > 1 && order.every((value, index) => value === index)) order.push(order.shift()!)
  const links = answers.map((_, index) => order.indexOf(index))
  return item({ kind: 'match', left, right: order.map((index) => answers[index]!), links }, answers.join(' · '), true)
}

function spacedPoints(points: AnatomyModel['points']) {
  const selected: AnatomyModel['points'][number][] = []
  for (const point of points) {
    const [, x, y] = point
    if (selected.every(([, left, top]) => Math.hypot(left - x, top - y) >= 10)) selected.push(point)
  }
  return selected
}

function diagram(topic: AnatomyTopic, count: number, qcm: boolean, rng: Rng) {
  const model = pick(rng, anatomyModels[topic].filter(({ points }) => spacedPoints(points).length >= count))
  const shuffled = spacedPoints(shuffle(rng, [...model.points]))
  const points = shuffled.length >= count ? shuffled : shuffle(rng, spacedPoints(model.points))
  const markers = points.slice(0, count).map(([id, x, y]) => {
    const term = allTerms.get(id)!
    return { x, y, label: anatomyLabel(term), ...(qcm ? { choices: chooseWords(term, anatomyVocabulary[topic], rng) } : {}) }
  })
  return item({ kind: 'diagram', image: model.image, markers }, markers.map(({ label }) => label).join(' · '), true)
}

function readingGap(topic: AnatomyTopic, rng: Rng) {
  const rows = drawAnatomyReading(topic, rng).map(({ sentence, image }) => {
    const [before, key, after] = sentence.split(/\{([a-z:-]+)\}/)
    return { image, parts: [{ text: before!, blank: interpret(key!).word }, { text: after! }] }
  })
  const answers = rows.map(({ parts }) => parts[0]!.blank!)
  return item({ kind: 'reading-table', rows, wordBank: shuffle(rng, [...answers]) }, answers.join(' · '), true)
}

function articlePhrases(term: AnatomyTerm): readonly string[] {
  return anatomyArticlePhrases[term.id === 'oeil' ? 'yeux' : term.id]!
}

function articleExercise(term: AnatomyTerm, phrase: string): MathItem {
  const plural = phrase.includes('#')
  const noun = plural ? term.plural : term.singular
  const article = plural ? 'les' : term.article
  const [before, after] = phrase.split(/[@#]/)
  return item({ kind: 'gaps', parts: [{ text: before!, blank: article }, {
    text: (article === 'l’' ? '' : ' ') + noun + after,
  }] }, article)
}

function anatomyPhrase(term: AnatomyTerm, rng: Rng): MathItem {
  const [verb, before, after] = pick(rng, [...anatomyActions[term.id]!])
  const person = Math.floor(rng() * actionPronouns.length)
  const verbForm = conjugateAnatomyAction(verb, person)
  const pronoun = actionPronouns[person]!
  const start = pronoun === 'Je' && /^[aeiouéèêëîïôù]/i.test(verbForm) ? 'J’' : pronoun + ' '
  const noun = term.shownPlural ? term.plural : term.singular
  const article = term.shownPlural ? 'les' : term.article
  const link = ` ${before ? before + ' ' : ''}${article}${article === 'l’' ? '' : ' '}`
  const end = after ? ` ${after}.` : '.'
  const image = term.id === 'dents' ? { src: ANATOMY_IMAGES + 'bouche.webp', alt: 'Une bouche ouverte laisse voir les dents.' }
    : glossaryImage(term)
  return item({ kind: 'image-phrase', image, verb, parts: [{ text: start, blank: verbForm },
    { text: link, blank: noun }, { text: end }],
  }, start + verbForm + link + noun + end)
}

function anatomyExercises(activity: SantePracticeActivity, topic: AnatomyTopic, count: number, rng: Rng,
  matchEdits?: Record<string, SanteMatchEdit>,
): MathItem[] {
  const pool = anatomyVocabulary[topic]
  const concepts = [...new Map(pool.map((term) => [term.singular, term])).values()]
  const terms = select(rng, activity.kind === 'genre' || activity.kind === 'articles' ? concepts : pool, count)
  switch (activity.kind) {
    case 'vocabulaire':
      return vocabulary(pool, 12)
    case 'relier': {
      const answers = terms.map((term) => matchEdits?.[term.id]?.label ?? anatomyLabel(term))
      const images = terms.map((term, index) => ({
        id: term.id, image: { src: matchEdits?.[term.id]?.imageSrc || term.image, alt: answers[index]! },
      }))
      return [match(images, answers, rng)]
    }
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
      const rows = select(rng, concepts, count).map((term) => ({ source: anatomyLabel(term, !plural), answer: anatomyLabel(term, plural) }))
      return [item({ kind: 'number-table', plural, rows }, rows.map(({ answer }) => answer).join(' · '), true)]
    }
    case 'articles': {
      const chosen = terms.map((term) => ({ term, phrase: pick(rng, articlePhrases(term)) }))
      if (chosen.length < count) {
        const unused = chosen.flatMap(({ term, phrase }) => articlePhrases(term)
          .filter((candidate) => candidate !== phrase)
          .map((candidate) => ({ term, phrase: candidate })))
        chosen.push(...select(rng, unused, count - chosen.length))
      }
      return chosen.map(({ term, phrase }) => articleExercise(term, phrase))
    }
    case 'definition':
    case 'definition-qcm':
    case 'definition-images':
    case 'definition-relier': {
      const definitions = terms.map((term) => ({ term, prompt: pick(rng, [...term.definitions]) }))
      if (activity.kind === 'definition-relier') {
        return [match(terms.map((term) => ({ image: glossaryImage(term) })), definitions.map(({ prompt }) => prompt), rng)]
      }
      return definitions.map(({ term, prompt }) => {
        const answer = anatomyLabel(term)
        if (activity.kind === 'definition') return item({ kind: 'line', prompt, answer }, answer)
        return item({ kind: 'choice', prompt, stacked: true, choices: chooseWords(term, pool, rng, activity.kind === 'definition-images') }, answer)
      })
    }
    case 'phrases':
      return terms.map((term) => anatomyPhrase(term, rng))
    case 'dessiner':
      return terms.map((term) => item({ kind: 'draw', label: anatomyLabel(term), image: glossaryImage(term) }, anatomyLabel(term)))
    case 'verbes': {
      const selected = select(rng, faceVerbs, count)
      return [match(selected.map(([key]) => ({ text: anatomyLabel(allTerms.get(key)!) })), selected.map(([, verb]) => verb), rng)]
    }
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
    case 'mal-preposition': {
      return select(rng, painContractions, count).map(([start, key]) => {
        const { term, word, plural } = interpret(key)
        const blank = anatomyPainArticle(term, plural)
        return item({
          kind: 'gaps',
          parts: [{ text: start + ' ', blank, choices: plainChoices(SANTE_PAIN_ARTICLES, blank, rng) },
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
      return select(rng, painImageTerms, count).map((term) => {
        const answer = `J’ai mal ${anatomyPainPlace(term)}.`
        return item({ kind: 'line', image: glossaryImage(term), answer }, answer)
      })
    case 'mal-comprendre':
    case 'mal-ecouter-situations':
      return select(rng, painComprehension, count).map(({ id, text, question, person, places }) => {
        const choices = places.map((place) => painAnswer(person, place))
        const media = new Map(places.map((place, index) => [choices[index], glossaryImage(interpret(place).term)]))
        const support = activity.kind === 'mal-ecouter-situations'
          ? { audio: `/lib/audio/sante/phrases/douleur-${id}.mp3`, transcript: text }
          : { passage: text }
        return item({
          kind: 'choice', ...support, prompt: question, stacked: true,
          choices: plainChoices(choices, choices[0]!, rng).map(choice => ({ ...choice, image: media.get(choice.value) })),
        }, choices[0]!)
      })
    case 'mal-ecouter':
      return select(rng, painAudioTerms, count).map((term) => {
        const terms = [term, ...select(rng, painTerms.filter(({ id }) => id !== term.id), 2)]
        const choices = terms.map((choice) => `J’ai mal ${anatomyPainPlace(choice)}.`)
        const media = new Map(terms.map((choice, index) => [choices[index], glossaryImage(choice)]))
        return item({
          kind: 'choice', audio: term.audio, prompt: '', stacked: true,
          choices: plainChoices(choices, choices[0]!, rng).map(choice => ({ ...choice, image: media.get(choice.value) })),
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

export function santePracticeMaxCount({ kind, anatomy }: SantePracticeActivity): number {
  const terms = anatomy ? anatomyVocabulary[anatomy] : []
  switch (kind) {
    case 'vocabulaire':
    case 'texte': return 1
    case 'relier':
    case 'definition-relier': return 8
    case 'reperes':
    case 'reperes-qcm': return Math.min(8, Math.max(...anatomyModels[anatomy!].map(({ points }) => spacedPoints(points).length)))
    case 'articles': return 20
    case 'genre':
    case 'singulier':
    case 'pluriel': return new Set(terms.map(({ singular }) => singular)).size
    case 'ecouter': return terms.filter(({ audio }) => audio).length
    case 'verbes': return faceVerbs.length
    case 'mal-preposition': return painContractions.length
    case 'mal-personne': return painPronouns.length
    case 'mal-nombre': return painNumber.length
    case 'mal-image': return painImageTerms.length
    case 'mal-ecouter': return painAudioTerms.length
    case 'mal-comprendre':
    case 'mal-ecouter-situations': return painComprehension.length
    case 'mal-situation': return painSituations.length
    case 'mal-scene': return painScenes.length
    default: return terms.length
  }
}

export function santeListeningExercise(topic: AnatomyTopic, count: number, rng: Rng, tracks?: readonly string[]): TcfCoComplet {
  const pool = anatomyVocabulary[topic]
  const spokenTerms = pool.filter(({ audio }) => audio)
  const chosenTracks = tracks?.length ? spokenTerms.filter(({ id }) => tracks.includes(id)) : []
  const selected = chosenTracks.length ? chosenTracks : select(rng, spokenTerms, count)
  const transcription = selected.map((term) => {
    const article = term.shownPlural ? 'des' : term.gender === 'f' ? 'une' : 'un'
    const word = term.shownPlural ? term.plural : term.singular
    return topic === 'organes' ? word : `Sur l’image, on voit ${article} ${word}.`
  })
  const audios = selected.map((term) => topic === 'organes' ? term.audio! : `/lib/audio/sante/anatomie/phrase-${term.id}.mp3`)
  const questions = selected.map((term, index): TcfQuestion => {
    const terms = [term, ...select(rng, pool.filter((candidate) => candidate.singular !== term.singular), 2)]
    return {
      audio: index + 1, enonce: 'Identifiez la partie du corps.', type_reponse: 'qcm_image', melanger: true, points: 1,
      choix: terms.map(({ image }, i) => ({ id: String(i + 1), image, correct: i === 0 })),
      formes: {
        qcm_texte: { melanger: true, choix: terms.map((candidate, i) => ({ id: String(i + 1), texte: anatomyLabel(candidate), correct: i === 0 })) },
        lignes: { nb_lignes: 1, reponse_modele: anatomyLabel(term) },
      },
    }
  })
  return { id: `sante-${topic}-pistes-anatomie`, niveau: topic === 'organes' ? 'A1-A2' : 'A0-A1',
    competence: 'CO', type_exercice: 'complet', support: { audios, transcription }, questions }
}

export function generateSantePractice(activity: SantePracticeActivity, count: number, rng: Rng,
  matchEdits?: Record<string, SanteMatchEdit>,
): MathItem[] {
  const requested = Number.isFinite(count) && count > 0 ? Math.floor(count) : activity.defaultCount
  const size = Math.max(1, Math.min(santePracticeMaxCount(activity), requested))
  return activity.anatomy ? anatomyExercises(activity, activity.anatomy, size, rng, matchEdits) : painExercises(activity, size, rng)
}
