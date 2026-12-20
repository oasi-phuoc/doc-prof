import { tcfExerciseById } from '@/tcf/loader'
import { tcfAudioEntries } from '@/tcf/audio-bank'
import { tcfAudioSrc } from '@/tcf/media'
import { anatomyLabel, anatomyVocabulary } from '@/sante/anatomie'
import sequences from '@/sante/sequences.json'
import pistes from './pistes.json'
import selection from './questions.json'
import illustrations from './trios.json'

const prompts: Record<string, string[]> = selection
const trios: Record<string, { enonce: string, images: Record<string, string> }> = illustrations

// L’identifiant du support et le chemin de la piste résistent au reclassement
// de la banque. La transcription et les réponses viennent de la même entrée.
export const tracks: Record<string, string[][]> = pistes
// Les pistes du corps restent celles de Sciences et santé. On réutilise
// les consignes de l’échauffement et les phrases courtes de l’anatomie.
function bodyQuestions(id: string, src: string) {
  if (id === 'sante-corps-co-a1') {
    const source = sequences.find(s => s.topic === 'corps' && s.level === 'A1')!.co!
    return { ...source, questions: [...source.questions,
      ['Quelle partie du corps faut-il plier ?', 'Les genoux', 'Les bras', 'Les doigts'],
      ['Avec quoi faut-il toucher le nez ?', 'Un doigt', 'Un coude', 'Un genou'],
    ] }
  }
  const topic = id.startsWith('sante-visage-') ? 'visage' : 'corps'
  const entries = anatomyVocabulary[topic]
  const term = entries.find(t => id === 'sante-' + topic + '-' + t.id)
  if (!term || !src.endsWith('/phrase-' + term.id + '.mp3')) throw new Error('Piste d’anatomie introuvable · ' + id)
  // Chaque trio travaille trois gestes différents avec le lexique de la fiche.
  const group = [
    ['nez', 'yeux', 'bouche'], ['oreilles', 'joues', 'menton'],
    ['bras', 'main', 'dos'], ['jambe', 'genou', 'pied'],
  ].find(ids => ids.includes(term.id))!
  const choices = [term, ...group.filter(k => k !== term.id).map(k => entries.find(t => t.id === k)!)]
  return {
    text: term.action.replace('|', ' '),
    questions: [
      ['Quel début de phrase entendez-vous ?', ...choices.map(t => t.action.split('|')[0])],
      ['Quelle partie du ' + topic + ' est nommée ?', ...choices.map(t => anatomyLabel(t))],
    ],
  }
}
function bodyTrack(id: string, src: string) {
  const { text: transcription, questions: rows } = bodyQuestions(id, src)
  return { id, src, transcription, questions: rows.map(([enonce, ...options], i) => {
    const choix = options.map((texte, k) => ({ id: String(k), texte, correct: k === 0, image: undefined }))
    choix.splice((src.length + i) % choix.length, 0, choix.shift()!)
    return { enonce, illustrated: false, choix }
  }) }
}
function readTrack(unit: string, index: number) {
  const [id, path] = tracks[unit][index]
  if (id.startsWith('sante-')) return bodyTrack(id, path)
  const source = tcfExerciseById(id)
  const row = source && tcfAudioEntries([source]).find(entry => entry.audio === path)
  if (!row) throw new Error('Piste TCF introuvable · ' + id)
  const text = 'transcription' in source.support ? source.support.transcription : ''
  const transcription = Array.isArray(text) ? text[(row.dialogueIndex ?? 1) - 1] : text
  const pool = (row.questionPool ?? []).filter(q => q.type_reponse === 'qcm_texte').filter(q =>
    (unit !== 'nationalites' || !/métier/.test(q.enonce)))
  const priority = pool
    .filter(q => !prompts[id] || prompts[id].includes(q.enonce))
    .filter(q => unit !== 'nationalites' || /nationalité/.test(q.enonce))
    .filter(q => unit !== 'dateInvitation' || /quel jour|quelle date|matin|quelle heure|quel événement/i.test(q.enonce))
    .filter(q => unit !== 'heureInvitation' || /quelle heure|matin|lieu le pique-nique|propose le rendez-vous/i.test(q.enonce))
    .filter(q => unit !== 'buffet' || /plat|gâteau|boisson|apporter|pour jouer/i.test(q.enonce))
    .filter(q => unit !== 'a1-l03' || /quel jour|pourquoi|où est-ce|quelle heure/i.test(q.enonce))
    .filter(q => unit !== 'adresse' || /comment envoyer|quelle rue|quel est le numéro|à quel numéro|où récupérer|quand est-ce/i.test(q.enonce))
    .filter(q => unit !== 'logements' || /type de logement|étage|taille|meublé|visiter/.test(q.enonce))
    .filter(q => unit !== 'a1-l04' || /cuisine|dehors|salle de bains|chambres|balcon/i.test(q.enonce))
    .filter(q => unit !== 'pannes' || /équipement|toilettes|fuite|cliente appelle|aujourd.hui|quelle adresse/i.test(q.enonce))
    .filter(q => unit !== 'reparateurs' || /problème|serrurier|professionnel|technicien|déplace/i.test(q.enonce))
    .filter(q => unit !== 'a1-l06' || /nom est inscrit|local à vélos|lire le règlement/.test(q.enonce))
    .filter(q => unit !== 'voisinage' || !q.enonce.startsWith('Qui '))
    .filter(q => unit !== 'inscription' || id !== 'tcf-ss-a1-s6-co-3' ||
      /document|horaire|finalement/.test(q.enonce))
  const questions = [...priority,...pool.filter(q=>!priority.includes(q))]
    .filter((q,i,all)=>all.findIndex(other=>other.enonce===q.enonce)===i)
    .map((q, i) => {
      // La banque range souvent la réponse correcte en tête. Ne pas modifier la source.
      const choix = q.choix.filter(c => !c.correct)
      const answer = q.choix.find(c => c.correct)!
      choix.splice((path.length + i) % q.choix.length, 0, answer)
      // Associer chaque illustration à son libellé, même après mélange.
      const trio = trios[id]
      const illustrated = trio?.enonce === q.enonce && choix.every(c => trio.images[c.texte])
      return { ...q, illustrated, choix: choix.map(c => ({
        ...c, image: illustrated ? trio.images[c.texte] : undefined,
      })) }
    })
  return { id, src: tcfAudioSrc(path), transcription, questions }
}
const cache = new Map<string, ReturnType<typeof readTrack>>()
export function listening(unit: string, index = 0) {
  const current = tracks[unit][index] ? index : 0
  const key = unit + '/' + current
  if (!cache.has(key)) cache.set(key, readTrack(unit, current))
  return cache.get(key)!
}
