import { tcfAudioSrc, tcfImageSrc } from '@/tcf/media'
import type { TcfCadreQuestion, TcfCeExercise, TcfSheetItem } from '@/tcf/types'
import type { WorksheetBlock } from '@/math/types'
import { sourceTranscript } from '../domain/transcripts'
import { maxListensFor } from '../domain/listening'
import type { Issue } from '../domain/types'
import { invalidQuestion, type Question } from './catalog'
import type { Task } from './tasks'

type Rendered = TcfCadreQuestion | Extract<TcfSheetItem, { kind: 'qcm' | 'lignes' }>
type Row = { item: number; part: number; form: Rendered; audio?: string; proof?: string }
type Material = { questions: Question[]; tasks: Task[]; issues: Issue[] }
const lines = (...pieces: (string | undefined)[]) => pieces.filter(Boolean).join('\n')
const folded = (s: string) => s.toLocaleLowerCase('fr').replace(/[’']/g, '’').replace(/\s+/g, ' ').trim()

function documentText(ex: TcfCeExercise) {
  const s = ex.support
  if ('expediteur' in s) return lines('De · ' + s.expediteur, s.texte)
  if ('objet' in s) return lines('De · ' + s.de, 'À · ' + s.a, 'Objet · ' + s.objet, s.texte)
  return lines(s.titre, s.texte, s.fiche?.nom, ...s.fiche?.lignes.map(row => row.label + ' · ' + row.valeur) ?? [])
}

function strategy(prompt: string) {
  if (/quand|quelle (?:heure|date)|jour|durée|combien de temps|quel moment/i.test(prompt)) return 'Repère les dates et les heures. Distingue le moment demandé des autres indications.'
  if (/^où|adresse|quel endroit|quel lieu|dans quel/i.test(prompt)) return 'Repère les lieux. Vérifie où se déroule précisément l’action demandée.'
  if (/^qui|chez qui|à qui|quelle personne/i.test(prompt)) return 'Relève les noms et les pronoms. Identifie le rôle de chaque personne.'
  if (/combien|tarif|prix|montant/i.test(prompt)) return 'Repère les nombres et les unités. À quoi correspond chacun de ces chiffres ?'
  if (/pourquoi|quelle raison|dans quel but/i.test(prompt)) return 'Cherche la cause ou le but de l’action. Vérifie les mots qui relient les phrases.'
  return 'Repère les mots importants de la question et relis le passage correspondant.'
}

// Only cite a sentence when it contains the full answer, not a substring
// inside another value or word. Ambiguous passages remain teacher-reviewed.
function evidence(text: string, answer: string) {
  const phrase = folded(answer).replace(/[.!?]+$/g, '')
  if (!phrase || /^(oui|non|vrai|faux|je ne sais pas)$/.test(phrase)) return
  const word = new RegExp('(?:^|[^\\p{L}\\d])' + phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\d])', 'u')
  const excerpts = text.split(/\n+|(?<=[.!?])\s+/).filter(line => word.test(folded(line)))
  if (excerpts.length === 1 && excerpts[0].length <= 300) return excerpts[0].trim()
}

/** Use the actual forms drawn on paper. The legacy converter prefers hidden
 * picture variants and can silently turn a free response into a marked QCM. */
export function tcfSheet(block: WorksheetBlock, page: number, index: number,
  replacements?: Record<string, string>): Material | undefined {
  const support = block.items.find(i => i.tcf?.kind === 'support')?.tcf
  if (support?.kind !== 'support') return
  const ex = support.exercise
  if (ex.competence !== 'CE' && ex.competence !== 'CO') return
  const audioOnly = ex.competence === 'CO'
  const baseAudio = audioOnly && 'audio' in ex.support ? ex.support.audio : undefined
  const rows: Row[] = []
  for (const [item, value] of block.items.entries()) {
    const t = value.tcf
    if (value.grammarCoTrueFalse && ex.competence === 'CE') {
      for (const [part, row] of value.grammarCoTrueFalse.entries()) {
        rows.push({ item, part, proof: row.evidence, form: {
          kind: 'qcm', mode: 'texte', numero: part + 1, enonce: row.text,
          choix: [{ lettre: 'A', texte: 'Vrai', correct: row.correct },
            { lettre: 'B', texte: 'Faux', correct: !row.correct }],
        } })
      }
      continue
    }
    if (!t || t.kind === 'support') continue
    if (t.kind === 'audio_cadre') {
      t.questions.forEach((form, part) => rows.push({ item, part, form, audio: t.audioSrc ?? baseAudio }))
    } else if (t.kind === 'qcm' || t.kind === 'lignes') {
      rows.push({ item, part: 0, form: t, audio: t.audioSrc ?? baseAudio })
    } else return
  }
  if (!rows.length) return
  const result: Material = { questions: [], tasks: [], issues: [] }
  const reject = (reason: string) => ({ questions: [], tasks: [], issues: [{
    source: (page + 1) + '/' + (index + 1) + ' ' + block.exerciseType, reason,
  }] })
  if (ex.libreSupportReview || ex.questions.some(q => q.correctionARevoir)) return reject('Corrigé de la fiche à vérifier avant de jouer.')
  if (audioOnly && rows.some(row => !row.audio?.trim())) return reject('Enregistrement du document indisponible.')
  const image = (src: string) => replacements?.[src] ?? replacements?.[tcfImageSrc(src)] ?? tcfImageSrc(src)
  const words = ex.mots_banque?.join(' · ')
  const context = lines(words, ex.competence === 'CE' ? documentText(ex) : undefined) || undefined
  const scenes = ex.type_exercice === 'complet' ? ex.support : undefined
  const maxListens = audioOnly ? maxListensFor([{ instruction: block.instruction }]) ?? 2 : undefined
  const recordings = [...new Set(rows.map(r => r.audio && tcfAudioSrc(r.audio)))]
  const groups = new Set<number>()
  const guided = rows.some(row => row.form.kind === 'lignes')
  const prompts: string[] = []
  const models: string[] = []
  const images: string[] = []
  const labels: string[] = []
  const header = ex.competence === 'CE' && ex.type_exercice === 'annonce' && ex.support.image ? image(ex.support.image) : undefined
  if (header) { images.push(header); labels.push('Document') }
  let lastTrack = -1
  for (const [n, { form, audio: raw, item, part, proof }] of rows.entries()) {
    const audio = raw && tcfAudioSrc(raw)
    const track = recordings.indexOf(audio)
    const number = n + 1 + '. '
    const trackStart = audio && lastTrack !== track
    if (trackStart) {
      if (groups.has(track)) return reject('Une piste revient après une autre. Vérifie l’ordre des questions de la fiche.')
      groups.add(track)
      lastTrack = track
      if (guided) prompts.push('Piste ' + (track + 1))
    }
    const sourceIndex = audio && scenes?.audios?.findIndex(src => tcfAudioSrc(src) === audio)
    const scene = typeof sourceIndex === 'number' && sourceIndex >= 0 ? scenes?.images?.[sourceIndex] : scenes?.image
    const pictures = [...form.image ? [form.image] : [], ...form.images ?? []].map(image)
    const prompt = form.enonce
    if (guided) {
      if (trackStart && scene) { images.push(image(scene)); labels.push('Piste ' + (track + 1)) }
      prompts.push(number + prompt)
      pictures.forEach(src => { images.push(src); labels.push('Question ' + (n + 1)) })
      if (form.kind === 'lignes') {
        const table = form.tableau
        if (table?.length) prompts.push(...table.map(cell => cell.label))
        models.push(number + (table?.length ? table.map(cell => cell.label + ' · ' + cell.reponse).join('\n')
          : form.reponseModele?.trim() || 'Réponse à discuter avec l’enseignant.'))
        continue
      }
      const correct = form.choix.filter(c => c.correct)
      if (correct.length !== 1) return reject('Corrigé du QCM à vérifier.')
      for (const c of form.choix) {
        if (c.image) { images.push(image(c.image)); labels.push('Question ' + (n + 1) + ' · ' + c.lettre) }
        if (c.texte) prompts.push(c.lettre + '. ' + c.texte)
      }
      models.push(number + lines(correct[0].lettre, correct[0].texte))
      continue
    }
    if (form.kind !== 'qcm' || form.choix.filter(c => c.correct).length !== 1) return reject('Corrigé du QCM à vérifier.')
    const source = { page, block: index, item, part, exerciseType: block.exerciseType, documentId: ex.id }
    const group = ['tcf', page, index, track].join('/')
    const correct = form.choix.findIndex(c => c.correct)
    const transcript = audio ? sourceTranscript(ex.support, audio) : undefined
    const answer = form.choix[correct].texte || form.formSelect?.variants.lignes?.reponseModele || ''
    const original = ex.questions.filter(q => q.enonce === prompt)
    const quote = ex.competence === 'CO' && original.length === 1 && !ex.libreSupportEdited &&
      original[0].ecoute?.preuve?.trim()
    const excerpt = proof || quote || evidence((audioOnly ? transcript : context) ?? '', answer)
    const illustrations = [...header ? [header] : [], ...scene ? [image(scene)] : [], ...pictures]
    const question: Question = {
      origin: { id: group + '/' + item + '/' + part, source }, unit: block.title,
      group, prompt, context, audio, transcript, maxListens,
      images: illustrations.length ? illustrations : undefined,
      choices: form.choix.map(c => c.texte ?? ''), correct,
      choiceImages: form.choix.some(c => c.image) ? form.choix.map(c => c.image && image(c.image)) : undefined,
      hint: audioOnly ? '' : strategy(prompt),
      explanation: excerpt ? '« ' + excerpt + ' »' : '',
    }
    const issue = invalidQuestion(question, [], false)
    if (issue) return reject(issue)
    result.questions.push(question)
  }
  if (guided) {
    const audio = recordings.filter((src): src is string => !!src)
    const transcripts = audio.map(src => sourceTranscript(ex.support, src)).filter(Boolean)
    result.tasks.push({ unit: block.title, context, skill: ex.competence, prompt: prompts.join('\n'),
      model: lines(...models, ...transcripts), images, labels, audio, maxListens })
  }
  // Keep one document intact when one correction could disclose a later
  // answer. Only independently justified answers can be played as a duel.
  if (!audioOnly && result.questions.length > 1) {
    const passages = result.questions.map(q => q.explanation)
    const linked = passages.some((passage, i) => !passage || result.questions.some((q, j) =>
      i !== j && evidence(passage, q.choices[q.correct])))
    if (linked) for (const q of result.questions) q.delayed = true
  }
  return result
}
