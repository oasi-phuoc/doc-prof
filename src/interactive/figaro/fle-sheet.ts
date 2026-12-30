import { hash } from '../domain/seeds'
import type { WorksheetBlock } from '@/math/types'
import type { Face } from '@/fle/dossier/parcours'
import { scenarioPlay } from '@/fle/dossier/RoleCards'
import { oralPractice, writtenPractice } from '@/fle/scenarios/production-practice'
import { speakingStories } from '@/fle/scenarios/speakingStories'
import { production, scenarios } from '@/fle/scenarios/scenes'
import { extraReading, extraWriting, originalLayout, writtenChoices, type Layout } from '@/fle/documents'
import { writingImage } from '@/fle/ecriture/a1/illustrations'
import { monthImages } from '@/fle/ecriture/a1/mois'
import { greetingArt } from '@/fle/salutations-texts'
import { readingFocus } from '@/fle/lectures/a1/faire-connaissance'
import { heureInvitation } from '@/fle/lectures/a1/heureInvitation'
import { readingScene } from '@/fle/lectures/a1/readingScene'
import { readingBank } from '@/fle/lectures/bank'
import { picked, editedQuestion, type Pool, type Picked } from '@/fle/comprehension/questions'
import { scenePool } from '@/fle/comprehension/scenarios'
import { sceneRevisionFor } from '@/fle/co/scene-revision'
import { listeningSet, dialogueTracks } from '@/fle/listening-set'
import { documentsFor } from '@/fle/co/media'
import { documentPool } from '@/fle/co/document'
import { listeningTopics } from '@/fle/co/selection'
import { scripts } from '@/fle/co/banque'
import { tcfImageSrc } from '@/tcf/media'
import { invalidQuestion, type Question } from './catalog'
import type { Task } from './tasks'
import type { Issue } from '../domain/types'

export const transcripts = new Map(Object.values(scripts).flat().filter(s => s.src).map(s => [s.src, s.texte]))
type Contents = { tasks: Task[]; questions: Question[]; issues: Issue[] }
type Source = NonNullable<Question['origin']>['source']
type Media = (src: string) => string
type Support = { unit: string; clock?: Question['clock']; context?: string; images?: string[]; audio?: string; transcript?: string }
const lines = (...items: (string | undefined)[]) => items.filter(Boolean).join('\n')
const letter = (n: number) => String.fromCharCode(65 + n)

function content(layout: Layout | undefined, text: string) {
  return lines(layout?.from && 'De · ' + layout.from, layout?.to && 'À · ' + layout.to, text)
}

// An obsolete selection must not be replaced by the first questions of a new bank.
function check(pool: Pool, saved?: Picked) {
  const ids = picked(pool, saved)
  if (!ids.length || (saved && (saved.key !== pool.key || ids.length !== saved.ids.length))) {
    throw Error('Sélection de questions indisponible.')
  }
  return ids
}

function comprehension(target: Contents, support: Support, pool: Pool, source: Source, face: Face,
  modes: WorksheetBlock['tcfFormModes'], image: Media) {
  const selection = face.options.questions
  const group = ['fle', source.page, source.block, source.item].join('/')
  const images = [...support.images ?? []]
  const labels = images.map(() => 'Document')
  const prompts: string[] = []
  const models: string[] = []
  const playable: Question[] = []
  const ids = check(pool, selection)
  ids.forEach((id, i) => {
    const q = editedQuestion(pool.questions[id], selection?.edits?.[id])
    // The sheet stores a form by source slot, even after a permutation.
    const selected = modes?.[source.item * 32 + id]
    const filled = (form: string) => form === 'lignes' || (form === 'qcm_image' ? q.images?.length : q.choices.length > 1)
    const mode = selected && filled(selected) ? selected : selected === 'qcm_image' && filled('qcm_texte')
      ? 'qcm_texte' : filled(q.initial) ? q.initial : 'lignes'
    const choices = mode === 'qcm_image' ? q.images! : mode === 'qcm_texte' ? q.choices : []
    const correct = choices.findIndex(c => c.correct)
    if (choices.length && (choices.filter(c => c.correct).length !== 1 ||
      (mode === 'qcm_image' && choices.some(c => !c.image)))) throw Error('Proposition manquante.')
    const number = (i + 1) + '. '
    if (q.image) { images.push(image(q.image)); labels.push('Question ' + (i + 1)) }
    const choiceImages = mode === 'qcm_image' ? choices.map(c => image(c.image!)) : undefined
    choiceImages?.forEach((src, j) => { images.push(src); labels.push(number + letter(j)) })
    prompts.push(lines(number + q.prompt, !choiceImages ? choices.map((c, j) => letter(j) + '. ' + c.text).join('\n') : undefined))
    models.push(number + (correct < 0 ? q.answer : letter(correct) + ' · ' + choices[correct].text))
    const item: Question = {
      ...support, group, maxListens: support.audio ? 2 : undefined, prompt: q.prompt,
      origin: { id: group + '/' + id, source: { ...source, part: id } },
      choices: choices.map(c => c.text), correct, choiceImages,
      images: q.image ? [...support.images ?? [], image(q.image)] : support.images,
      explanation: '', hint: '',
    }
    if (!invalidQuestion(item, [], false)) playable.push(item)
  })
  // Keep mixed open and closed questions on the same document, with one
  // shared listening allowance and the answer key after the entire activity.
  if (playable.length === ids.length) target.questions.push(...playable)
  else target.tasks.push({
    unit: support.unit, context: support.context, clock: support.clock, skill: support.audio ? 'CO' : 'CE',
    prompt: prompts.join('\n\n'), model: lines(...models, support.transcript),
    images, labels, audio: support.audio ? [support.audio] : undefined,
  })
}

export function readingClock(unit: string, index: number) {
  if (unit !== 'heureInvitation') return
  // Expose only what the learner can see. The source row also carries answers.
  const { clock, digital } = heureInvitation[index]
  return { clock, digital }
}

function reading(face: Face, image: Media) {
  const { unit, options: { scenario = 0, advanced = false } } = face
  const other = extraReading(unit, scenario)
  const document = readingBank(unit)?.[scenario]
  const scene = document || other ? undefined : production(scenarios(unit)[scenario], advanced)
  const title = other?.title ?? document?.[0] ?? scene!.title
  const text = other?.source.support.texte ?? document?.[advanced ? 2 : 1] ?? scene!.content
  const layout = other ?? originalLayout(title, text)
  const art = other ? other.image : unit === 'salutations' ? greetingArt(scenario) : document && readingScene(title)
  const support = { unit: title, clock: document && readingClock(unit, scenario), context: lines(title, content(layout, text)), images: art ? [image(art[0])] : undefined }
  return { support, pool: scenePool(unit, scenario, !other && advanced) }
}

function writing(face: Face, image: Media): Task {
  const { unit, options: { scenario = 0, advanced, practice, writingRevision } } = face
  const task = extraWriting(unit, scenario)
  const bank = writtenPractice(face)
  check(bank.pool, practice)
  const row = bank.select(practice)[0]
  const revised = task || writingRevision || practice || readingFocus[unit]?.[scenario]
  const linked = readingBank(unit)?.[scenario]?.[0] === row[0]
  const picture = revised && ((unit === 'mois' && monthImages[row[0]]) || writingImage(unit, row[0]))
  const art = task ? task.image : picture || (unit === 'salutations' ? greetingArt(scenario) : revised && linked && readingScene(row[0]))
  const images = art ? [image(art[0])] : []
  if (row[7]) images.push(image('/lib/images/grammaire/fle/supports/horloge-' + row[7] + '.webp'))
  return { unit: row[0], skill: 'PE', context: content(task, row[advanced ? 2 : 1]), images,
    prompt: row[advanced ? 5 : 3], model: row[advanced ? 6 : 4] }
}

function speaking(face: Face, image: Media): Task {
  if (face.options.poMode === 'scenes') {
    const story = speakingStories(face.unit)[face.options.scenario!]
    return { unit: story.title, skill: 'PO', context: story.images ? undefined : lines(...story.cues),
      images: story.images?.map(image), prompt: lines(story.instruction, ...story.questions), model: story.model }
  }
  check(oralPractice(face).pool, face.options.practice)
  const play = scenarioPlay(face)
  const roles = [...play.actors].sort((a, b) => play.speakers.indexOf(a.letter) - play.speakers.indexOf(b.letter))
  return { unit: play.title, skill: 'PO', context: play.situation, images: [image(play.src)],
    prompt: lines(play.goal, ...roles.map(a => a.letter + ' · ' + a.name + ' · ' + a.task), ...play.questions.map(([q]) => q)),
    model: lines(...roles.map(a => a.letter + ' · ' + a.cue), ...play.questions.map(row => row.join(' '))) }
}

function scenes(face: Face, image: Media): Task {
  const { clips, pictures, selection } = listeningSet(face.options.draw, face.unit, face.options.sceneRevision)
  const parts = dialogueTracks(selection)
  if (!parts?.length || pictures.length !== 6 || clips.length !== 4) throw Error('Écoute incomplète.')
  return { unit: 'Quatre dialogues en images', skill: 'CO', images: pictures.map(image), labels: pictures.map((_, i) => letter(i)),
    prompt: 'Écoutez et notez le numéro de chaque dialogue sous la bonne image. Deux images restent sans numéro.',
    audio: [parts[0]], playlist: parts,
    model: clips.map((c, i) => (i + 1) + '. ' + letter(pictures.indexOf(c.image)) + ' · ' + c.label).join('\n') }
}

export function fleSheet(block: WorksheetBlock, page: number, index: number, modes: WorksheetBlock['tcfFormModes'],
  replacements?: Record<string, string>): Contents | undefined {
  if (!block.items.some(item => item.flePage?.dossier)) return
  const image: Media = src => replacements?.[src] ?? replacements?.[tcfImageSrc(src)] ?? tcfImageSrc(src)
  const result: Contents = { tasks: [], questions: [], issues: [] }
  block.items.forEach((item, i) => {
    const face = item.flePage?.dossier
    const source = { page, block: index, item: i, part: 0, exerciseType: block.exerciseType }
    const location = [page + 1, index + 1, i + 1].join('/')
    const skip = (reason: string) => result.issues.push({ source: location, reason })
    if (!face || face.options.fide || face.options.context) return skip('Activité à conserver dans la fiche.')
    if (face.cardSide) return
    const { part, unit, options } = face
    try {
      if (part === 'CO' && options.coMode && listeningTopics(unit).units.split(' ').includes(unit)) {
        if (options.coMode === 'scenes') { result.tasks.push(scenes(face, image)); return }
        const doc = documentsFor(unit)[options.track ?? 0]
        if (!doc?.src) return skip('Piste d’origine indisponible.')
        const support = { unit: doc.title, audio: doc.src, transcript: transcripts.get(doc.src) }
        comprehension(result, support, documentPool(unit, options.track, options.draw), source, face, modes, image)
      } else if (part === 'CE' && (options.scenario != null || unit === 'salutations')) {
        const { support, pool } = reading(face, image)
        comprehension(result, support, pool, source, face, modes, image)
      } else if (part === 'PE' && options.scenario != null) result.tasks.push(writing(face, image))
      else if (part === 'PO' && options.scenario != null) result.tasks.push(speaking(face, image))
      else skip('Activité à conserver dans la fiche.')
    } catch {
      skip('Support ou sélection à vérifier dans la fiche d’origine.')
    }
  })
  return result
}

// These are explicit alternatives for a new programme draw. The saved-sheet
// path above never changes a response mode to obtain a scored question.
export const activities = {
  ce: 'Compréhension écrite',
  'co-scenes': 'Compréhension orale · Quatre dialogues en images',
  pe: 'Production écrite',
  po: 'Production orale · Cartes de rôles',
  'po-scenes': 'Production orale · Quatre scènes ou indices',
}
export type Activity = keyof typeof activities
export const genres = {
  ce: { dialogue: 'Dialogue', mail: 'Courriel reçu', sent: 'Courriel envoyé', sms: 'Message sur téléphone',
    advert: 'Affiche publicitaire', notice: 'Avis et règlement', news: 'Bulletin d’information',
    announcement: 'Annonce', story: 'Récit et témoignage', situation: 'Situation' },
  pe: { situation: 'Situation de départ', mail: 'Répondre à un courriel', sms: 'Répondre à un message' },
  co: Object.fromEntries(['Dialogue', 'Émission de radio', 'Présentation et récit', 'Annonce', 'Message vocal',
    'Consignes', 'Publicité'].map(label => [label, label])),
}
type Draw = { id: string; name: string }

/** The labels count source entries, not questions or guaranteed distinct draws.
 * A shared document may occur in more than one unit. */
export function formatCounts(unit: string, activity: keyof typeof genres) {
  const counts = new Map<string, number>()
  const entries = activity === 'co' ? documentsFor(unit).filter(doc => doc?.src) :
    writtenChoices(unit, activity === 'ce' ? 'CE' : 'PE')
  for (const { genre } of entries) counts.set(genre, (counts.get(genre) ?? 0) + 1)
  return counts
}

/** New CE and PE selections draw across the same formats and stable indices
 * as the worksheet editor, including the dedicated correspondence banks. */
export function fleActivity({ id: unit, name }: Draw, activity: Activity | 'co', genre: string | undefined,
  seed: number, used: Set<string>): Contents {
  const result: Contents = { tasks: [], questions: [], issues: [] }
  const part = activity === 'co' || activity === 'co-scenes' ? 'CO' : activity === 'ce' ? 'CE' : activity === 'pe' ? 'PE' : 'PO'
  const draw = (seed ^ hash(unit)) >>> 0
  const face: Face = { unit, part, index: 0, count: 1, options: { part, draw } }
  const select = (indices: number[]) => {
    if (!indices.length) throw Error('Pas de support dans cette rubrique.')
    return indices[draw % indices.length]
  }
  const source = { page: 0, block: 0, item: 0, part: 0, exerciseType: unit }
  try {
    if (activity === 'co' || activity === 'co-scenes') {
      if (!listeningTopics(unit).units.split(' ').includes(unit)) throw Error('Rubrique inconnue.')
      if (activity === 'co-scenes') {
        face.options.sceneRevision = sceneRevisionFor(face.unit)
        result.tasks.push(scenes(face, tcfImageSrc))
      } else {
        const docs = documentsFor(unit)
        const index = select(docs.flatMap((doc, i) => doc?.src && doc.genre === genre && !used.has(doc.src) ? [i] : []))
        const doc = docs[index]
        const support = { unit: doc.title, audio: doc.src, transcript: transcripts.get(doc.src) }
        comprehension(result, support, documentPool(unit, index, draw), source, face, undefined, tcfImageSrc)
        used.add(doc.src)
      }
    } else if (activity === 'pe' || activity === 'ce') {
      const rows = writtenChoices(unit, part)
      const selected = select(rows.flatMap((row, i) => (!genre || row.genre === genre) &&
        !used.has(row.title) ? [i] : []))
      face.options.scenario = selected
      if (activity === 'pe') {
        face.options.writingRevision = 1
        result.tasks.push(writing(face, tcfImageSrc))
      } else {
        const { support, pool } = reading(face, tcfImageSrc)
        const modes: WorksheetBlock['tcfFormModes'] = pool.questions.map(q => q.initial === 'qcm_image' ? q.initial : 'qcm_texte')
        comprehension(result, support, pool, source, face, modes, tcfImageSrc)
      }
      used.add(rows[selected].title)
    } else {
      const stories = activity === 'po-scenes' ? speakingStories(unit) : scenarios(unit)
      if (activity === 'po-scenes') face.options.poMode = 'scenes'
      face.options.scenario = select(stories.map((_, i) => i))
      result.tasks.push(speaking(face, tcfImageSrc))
    }
    for (const task of result.tasks) task.unit = name + ' · ' + task.unit
    for (const question of result.questions) {
      const id = 'fle/' + activity + '/' + unit + '/' + hash(question.context ?? question.audio ?? '')
      question.unit = name
      question.group = id
      question.origin = { id: id + '/' + question.origin!.source.part, source: question.origin!.source }
    }
    if (!result.tasks.length && !result.questions.length) throw Error('Support incomplet.')
  } catch {
    return { tasks: [], questions: [], issues: [{ source: name, reason:
      'Aucun autre support disponible pour ce format. Choisis un autre format ou une autre rubrique.' }] }
  }
  return result
}
