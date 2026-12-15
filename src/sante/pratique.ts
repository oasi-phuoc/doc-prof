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
import { diseaseGaps, santeDiseases, santeSymptomImage, santeSymptoms, symptomArticlePhrases } from './maladies'
import { careVocabulary, dentalAlternatives, dentalCards, dentalGaps, dentalReplies, movementGaps, movementReplies, specialistCards, specialistGaps } from './cabinet-vocabulaire'
import type { SanteChoice, SanteGap, SanteMatchEdit, SantePracticeActivity, SantePracticeItem } from './pratique-types'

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
const injuryTerms = [
  ['douleur', 'la douleur'], ['chute', 'une chute'], ['blessure', 'une blessure'],
  ['egratignure', 'une égratignure'], ['coupure', 'une coupure'], ['bleu', 'un bleu'],
  ['bosse', 'une bosse'], ['brulure', 'une brûlure'], ['ampoule', 'une ampoule'],
  ['entorse', 'une entorse'], ['fracture', 'une fracture'], ['pansement', 'un pansement'],
] as const
const recordedInjuryTerms = new Set<string>(['douleur', 'blessure', 'coupure', 'brulure', 'fracture', 'pansement'])
const injuryVocabulary = injuryTerms.map(([id, label]) => ({
  id, label, imageSrc: `/lib/images/sante/blessures/${id}.webp`,
  audioSrc: recordedInjuryTerms.has(id) ? `/lib/audio/vocabulaire/sante/${id}.mp3` : undefined,
}))

const glossaryImage = (term: AnatomyTerm) => ({ src: term.image, alt: anatomyLabel(term) })
const select = <T>(rng: Rng, array: readonly T[], count: number): T[] => shuffle(rng, [...array]).slice(0, count)

export function describePainChoice(choice: SanteChoice, bodyPartOnly: boolean): SanteChoice {
  for (const term of painTerms) {
    for (const plural of [false, true]) {
      const label = anatomyLabel(term, plural)
      if (choice.value === label || choice.value.endsWith(` mal ${anatomyPainPlace(term, plural)}.`)) {
        return {
          ...choice,
          value: bodyPartOnly ? label : choice.value,
          image: choice.image ?? { src: term.image, alt: label },
        }
      }
    }
  }
  return choice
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

function vocabulary(entries: NonNullable<MathItem['vocabEntries']>, columns = 3): MathItem[] {
  const rows = 4
  const cardsPerPage = columns * rows
  const cards: MathItem[] = []
  for (let start = 0; start < entries.length; start += cardsPerPage) {
    const vocabEntries = entries.slice(start, start + cardsPerPage)
    cards.push({
      layout: 'vocab-table', vocabEntries, vocabCols: Math.min(columns, vocabEntries.length),
      vocabRows: rows, noPoints: true, answer: vocabEntries.map(({ label }) => label).join(' · '),
    })
  }
  return cards
}

export function santeMatchingItem(left: Extract<SantePracticeItem, { kind: 'match' }>['left'], answers: readonly string[], rng: Rng) {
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
      return vocabulary(pool.map((term) => ({ id: term.id, label: anatomyLabel(term), imageSrc: term.image, audioSrc: term.audio })))
    case 'relier': {
      const answers = terms.map((term) => matchEdits?.[term.id]?.label ?? anatomyLabel(term))
      const images = terms.map((term, index) => ({
        id: term.id, image: { src: matchEdits?.[term.id]?.imageSrc || term.image, alt: answers[index]! },
      }))
      return [santeMatchingItem(images, answers, rng)]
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
    case 'definition-images':
    case 'definition-relier': {
      const definitions = terms.map((term) => ({ term, prompt: pick(rng, [...term.definitions]) }))
      if (activity.kind === 'definition-relier') {
        return [santeMatchingItem(terms.map((term) => ({ image: glossaryImage(term) })), definitions.map(({ prompt }) => prompt), rng)]
      }
      return definitions.map(({ term, prompt }) => {
        const answer = anatomyLabel(term)
        return item({ kind: 'choice', prompt, stacked: true, choices: chooseWords(term, pool, rng, true) }, answer)
      })
    }
    case 'phrases':
      return terms.map((term) => anatomyPhrase(term, rng))
    case 'dessiner':
      return terms.map((term) => item({ kind: 'draw', label: anatomyLabel(term), image: glossaryImage(term) }, anatomyLabel(term)))
    case 'verbes': {
      const selected = select(rng, faceVerbs, count)
      return [santeMatchingItem(selected.map(([key]) => ({ text: anatomyLabel(allTerms.get(key)!) })), selected.map(([, verb]) => verb), rng)]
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
    case 'vocabulaire':
      return vocabulary(injuryVocabulary)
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
    case 'mal-image': {
      const terms = select(rng, painImageTerms, count)
      const pronouns = shuffle(rng, Object.keys(painVerb))
      return terms.map((term, index) => {
        const pronoun = pronouns[index % pronouns.length]!
        const answer = `${painVerb[pronoun]} mal ${anatomyPainPlace(term)}.`
        return item({ kind: 'line', image: glossaryImage(term), prompt: pronoun, answer }, answer)
      })
    }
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
        const distractors = painImageTerms.filter(({ image }) => image !== term.image)
        const terms = [term, ...select(rng, distractors, 2)]
        const choices = shuffle(rng, terms.map((choice) => ({
          value: anatomyLabel(choice), image: glossaryImage(choice), correct: choice.id === term.id,
        })))
        return item({
          kind: 'choice', audio: term.audio, prompt: '', stacked: true,
          choices,
        }, anatomyLabel(term))
      })
    case 'mal-situation':
      return select(rng, painSituations, count).map(([prompt, person, key]) => {
        const answer = painAnswer(person, key)
        return item({ kind: 'line', prompt: `${prompt} ([[c]]${interpret(key).word}[[/c]])`, answer }, answer)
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

function diseaseExercises(kind: SantePracticeActivity['kind'], count: number, rng: Rng,
  edits?: Record<string, SanteMatchEdit>,
): MathItem[] {
  if (kind === 'vocabulaire') {
    return vocabulary(santeDiseases.map(({ id, name, image, audio }) => ({
      id, label: name.toLocaleLowerCase('fr'), imageSrc: image,
      audioSrc: audio ? `/lib/audio/vocabulaire/sante/${audio}.mp3` : undefined,
    })))
  }
  if (kind === 'texte') return select(rng, diseaseGaps, count).map((row) => gapsItem(row.map(([text, blank, imageId]) => {
    if (!blank) return { text }
    const characters = [...blank].filter(letter => /\p{L}/u.test(letter))
    const letters = shuffle(rng, characters)
    if (letters.join('') === characters.join('')) letters.push(letters.shift()!)
    return { text, blank, clue: { letters: letters.join(' '), image: imageId ? santeSymptomImage(imageId) : undefined } }
  })))
  const splitLabel = (label: string) => /^(le |la |les |l’)(.+)$/u.exec(label)!
  if (kind === 'articles') {
    return select(rng, symptomArticlePhrases, count).map(([before, label, after]) => {
      const [, article, noun] = splitLabel(label)
      const answer = article!.trim()
      return item({ kind: 'gaps', parts: [{ text: before, blank: answer },
        { text: (answer === 'l’' ? '' : ' ') + noun + after }] }, answer)
    })
  }
  const symptoms = select(rng, santeSymptoms, count)
  const illustration = ({ image, alt }: (typeof santeSymptoms)[number]) => ({ src: image, alt })
  switch (kind) {
    case 'relier': {
      const answers = symptoms.map(({ id, label }) => edits?.[id]?.label ?? label)
      return [santeMatchingItem(symptoms.map((term, index) => ({
        id: term.id, image: { src: edits?.[term.id]?.imageSrc || term.image, alt: answers[index]! },
      })), answers, rng)]
    }
    case 'genre': {
      const entries = symptoms.map(({ label, gender }) => ({ label: splitLabel(label)[2]!, gender }))
      return [item({ kind: 'gender', entries }, entries.map(({ label, gender }) => `${label} (${gender})`).join(' · '), true)]
    }
    case 'definition-relier':
      return [santeMatchingItem(symptoms.map((term) => ({ image: illustration(term) })), symptoms.map(({ text }) => text), rng)]
    case 'definition-images':
      return symptoms.map((term) => {
        const { label: answer, text: prompt } = term
        const options = shuffle(rng, [term, ...select(rng, santeSymptoms.filter(({ id }) => id !== term.id), 2)])
        return item({ kind: 'choice', prompt, stacked: true, choices: options.map((option) => ({
          value: option.label, correct: option.id === term.id,
          image: illustration(option),
        })) }, answer)
      })
    case 'phrases':
      return symptoms.map((term) => {
        const answer = term.text.split('. ')[0]!.replace(/\.?$/, '.')
        return item({ kind: 'line', image: illustration(term), answer }, answer)
      })
    default:
      return []
  }
}

function gapsItem(parts: readonly SanteGap[]) {
  return item({ kind: 'gaps', parts }, parts.flatMap(({ blank }) => blank ? [blank] : []).join(' · '))
}

function linesFromReplies(replies: readonly (readonly [string, string])[], count: number) {
  return replies.slice(0, count).map(([prompt, answer]) => item({ kind: 'line', prompt, answer }, answer))
}

export function santePracticeMaxCount({ kind, anatomy, lexicon, defaultCount }: SantePracticeActivity): number {
  if (lexicon === 'maladies') return kind === 'vocabulaire' ? defaultCount
    : kind === 'texte' ? diseaseGaps.length
    : kind === 'articles' ? symptomArticlePhrases.length
    : kind === 'relier' || kind === 'definition-relier' ? 8 : santeSymptoms.length
  if (lexicon) return defaultCount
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

export function resizeSanteListeningExercise(previous: TcfCoComplet, topic: AnatomyTopic, count: number, rng: Rng): TcfCoComplet | undefined {
  if (count === previous.questions.length) return previous
  const removeCount = Math.max(0, previous.questions.length - count)
  const removable = previous.questions.map((question, index) => question.libreLocked ? -1 : index).filter(index => index >= 0)
  if (removable.length < removeCount) return undefined
  const removed = new Set(removable.slice(removable.length - removeCount))
  const questions = previous.questions.filter((_, index) => !removed.has(index))
  const support = previous.support
  const audios = [...(support.audios ?? (support.audio ? [support.audio] : []))]
  const transcription = typeof support.transcription === 'string' ? [support.transcription] : [...support.transcription]
  if (questions.length < count) {
    const bank = santeListeningExercise(topic, anatomyVocabulary[topic].length, rng)
    for (const question of bank.questions) {
      const index = (question.audio ?? 1) - 1
      const audio = bank.support.audios?.[index]
      if (!audio || audios.includes(audio)) continue
      audios.push(audio)
      transcription[audios.length - 1] = bank.support.transcription[index] ?? ''
      questions.push({ ...question, audio: audios.length })
      if (questions.length === count) break
    }
  }
  if (questions.length !== count) return undefined
  const keep = [...new Set(questions.map(question => (question.audio ?? 1) - 1))].sort((a, b) => a - b)
  return { ...previous, questions: questions.map(question => ({ ...question, audio: keep.indexOf((question.audio ?? 1) - 1) + 1 })),
    support: { ...support, audio: undefined, audios: keep.map(i => audios[i] ?? ''), transcription: keep.map(i => transcription[i] ?? ''),
      images: support.images && keep.map(i => support.images?.[i] ?? ''),
      images_descriptions: support.images_descriptions && keep.map(i => support.images_descriptions?.[i] ?? ''),
    },
  }
}

export function generateSantePractice(activity: SantePracticeActivity, count: number, rng: Rng,
  matchEdits?: Record<string, SanteMatchEdit>,
): MathItem[] {
  const requested = Number.isFinite(count) && count > 0 ? Math.floor(count) : activity.defaultCount
  const size = Math.max(1, Math.min(santePracticeMaxCount(activity), requested))
  if (activity.lexicon === 'maladies') return diseaseExercises(activity.kind, size, rng, matchEdits)
  if (activity.lexicon === 'specialistes' && activity.kind === 'vocabulaire') return vocabulary(specialistCards, 2)
  if (activity.lexicon === 'specialistes' && activity.kind === 'texte') return specialistGaps.slice(0, size).map(gapsItem)
  if (activity.lexicon === 'soins' || activity.lexicon === 'pharmacie' || activity.lexicon === 'specialistes') {
    const lexicon = careVocabulary[activity.lexicon]
    const terms = select(rng, lexicon, size)
    const images = terms.map(({ id, label, image }) => ({
      id, image: { src: matchEdits?.[id]?.imageSrc || image, alt: matchEdits?.[id]?.label ?? label },
    }))
    if (activity.kind === 'relier' || activity.kind === 'definition-relier') {
      const definitions = activity.kind === 'definition-relier'
      return [santeMatchingItem(images, terms.map(({ id, label, text }) => definitions ? text : matchEdits?.[id]?.label ?? label), rng)]
    }
    return terms.map(term => {
      const candidates = [term, ...select(rng, lexicon.filter(option => option.id !== term.id), 2)]
      const choices = shuffle(rng, candidates.map(option => ({
        value: option.label,
        correct: option.id === term.id,
        image: { src: option.image, alt: option.label },
      })))
      return item({ kind: 'choice', prompt: term.text, stacked: true, choices }, term.label)
    })
  }
  if (activity.lexicon === 'deplacements') return activity.kind === 'texte'
    ? movementGaps.slice(0, size).map(([text, blank, rest]) => gapsItem([{ text, blank }, { text: rest }]))
    : linesFromReplies(movementReplies, size)
  if (activity.lexicon === 'dentiste') {
    if (activity.kind === 'vocabulaire') return vocabulary(dentalCards)
    if (activity.kind === 'texte') return [{ ...gapsItem(dentalGaps), hideItemNumber: true }]
    if (activity.kind === 'barrer') return dentalAlternatives.slice(0, size).map(([before, first, second, after, answer]) =>
      item({ kind: 'alternatives', before, after, options: [first, second], answer }, answer))
    return linesFromReplies(dentalReplies, size)
  }
  return activity.anatomy ? anatomyExercises(activity, activity.anatomy, size, rng, matchEdits) : painExercises(activity, size, rng)
}
