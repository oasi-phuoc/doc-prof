import type { WorksheetBlock } from '@/math/types'
import { cfrMatchingFor } from '@/tcf/cfr-ce-documents'
import { associationAnswersFromExercise, isAssociationAnnonce } from '@/tcf/association-documents'
import { tcfAudioSrc, tcfImageSrc } from '@/tcf/media'
import type { TcfReplique } from '@/tcf/types'
import { adaptGuidedOral } from '../domain/guided-oral'
import type { Task } from './tasks'

const dialogue = (lines: TcfReplique[], model = false) => lines.map(line =>
  line.locuteur === 'eleve' ? 'Vous · ' + (model ? line.texte : '________') : 'Partenaire · ' + line.texte).join('\n')
const lines = (...pieces: (string | undefined)[]) => [...new Set(pieces.filter(Boolean))].join('\n\n')
const answers = (values: Record<string, number>) => Object.entries(values).map(([letter, n]) => letter + ' → ' + n).join(' · ')

/** Open and matching activities stay together. A blank answer, role or model
 * is never turned into a scored multiple-choice answer. */
export function tcfTasks(block: WorksheetBlock, replacements?: Record<string, string>): Task[] {
  const items = block.items.flatMap(i => i.tcf ? [i.tcf] : [])
  const support = items.find(t => t.kind === 'support')
  const ex = support?.exercise
  const common = { unit: block.title, prompt: block.instruction }
  const image = (src: string) => replacements?.[src] ?? replacements?.[tcfImageSrc(src)] ?? tcfImageSrc(src)
  const byTeacher = 'L’enseignant apprécie la production.'
  const tasks: Task[] = []
  if (items.length === 1 && ex?.competence === 'CE') {
    const match = support?.ceCfr && cfrMatchingFor(ex)
    if (match) return [{ ...common, skill: 'CE',
      prompt: 'Associez chaque document à une personne. Deux personnes restent sans document.',
      context: lines(match.documents.intro, ...match.documents.cards.map(c => c.heading + '\n' + c.text),
        ...match.profiles.map(p => p.letter + '. ' + p.text)),
      model: answers(match.answers),
    }]
    if (ex.type_exercice === 'annonce' && isAssociationAnnonce(ex)) return [{ ...common, skill: 'CE',
      context: ex.support.texte, model: answers(associationAnswersFromExercise(ex)) || byTeacher,
    }]
  }
  if (ex?.competence === 'CO') {
    const audio = 'audios' in ex.support && ex.support.audios?.length
      ? ex.support.audios.map(tcfAudioSrc) : ['audio' in ex.support ? tcfAudioSrc(ex.support.audio) : '']
    if (audio.some(src => !src)) return []
    const activity = items.find(i => i.kind === 'association' || i.kind === 'images_a_cocher')
    if (activity?.kind === 'association' && activity.situations.every(s => s.image)) {
      return [{ ...common, audio, images: activity.situations.map(s => image(s.image)),
        labels: activity.situations.map(s => s.lettre),
        model: activity.situations.flatMap(s => s.dialogue ? [s.lettre + ' → ' + s.dialogue] : []).join(' · ') }]
    }
    if (activity?.kind === 'images_a_cocher') return [{ ...common, audio,
      images: activity.images.map(s => image(s.image)), labels: activity.images.map((_, i) => String(i + 1)),
      model: 'Images à cocher · ' + activity.images.flatMap((s, i) => s.correct ? [i + 1] : []).join(', '),
    }]
  }
  if (ex?.competence === 'PO') {
    const task = { ...common, skill: 'PO' as const }
    switch (ex.type_exercice) {
      case 'entretien':
        return [{ ...task, model: ex.support.echanges?.map(e => e.question + '\n' + e.reponse).join('\n\n') ||
          ex.support.questions.join('\n') || byTeacher }]
      case 'trois_themes':
        return ex.support.themes.map(theme => ({ ...task, context: theme.theme,
          images: theme.images.map(image), model: theme.exemples_questions.join('\n') || byTeacher }))
      case 'lecture_progressive':
        return [{ ...task, context: lines(ex.support.titre, ex.support.texte), model: ex.support.description?.join('\n') || byTeacher }]
      case 'mots_theme':
        return [{ ...task, context: lines(ex.support.theme, ex.support.mots.join(' · ')),
          model: ex.support.exemples_questions.join('\n') || byTeacher }]
      case 'dialogue': break
      default: {
        const adapted = adaptGuidedOral(ex, block.instruction)
        if (adapted?.question) return [{ ...task, images: adapted.question.images.map(image),
          context: adapted.question.oralSituation, model: adapted.model ?? byTeacher, criteria: adapted.question.hints }]
      }
    }
  }
  const turns = items.filter(i => i.kind === 'dialogue')
  if (turns.length) {
    const first = turns[0], oral = first.oralExercise?.support
    const replies = turns.flatMap(i => i.repliques)
    return [{ ...common, skill: oral ? 'PO' : 'PE', images: oral?.images?.map(image),
      context: lines(first.situation, !first.auCorrige ? dialogue(replies) : undefined),
      model: dialogue(replies, true), criteria: oral?.grille?.criteres }]
  }
  for (const item of items) {
    if (item.kind === 'formulaire') tasks.push({ ...common, skill: 'PE',
      context: lines(item.titre, ...item.champs.map(c => lines(c.label, c.options?.join(' · ')))),
      model: item.champs.map(c => c.label + ' · ' + c.corrige).join('\n') })
    if (item.kind === 'texte_images') tasks.push({ ...common, skill: 'PE', context: item.texte,
      images: item.mots.map(m => image(m.image)), labels: item.mots.map((_, i) => String(i + 1)),
      model: item.mots.map((m, i) => (i + 1) + '. ' + m.mot).join('\n') })
    if (item.kind === 'ecriture' && ex?.competence === 'PE') {
      const task: Task = { ...common, skill: 'PE', model: item.reponseModele || byTeacher }
      if (ex.type_exercice === 'sms_reponse') task.context = lines(ex.support.expediteur, ex.support.sms_recu)
      if (ex.type_exercice === 'email_reponse') {
        const { de, objet, texte } = ex.support.email_recu
        task.context = lines('De · ' + de, 'Objet · ' + objet, texte)
      }
      if (ex.type_exercice === 'image_question') {
        const { fiche, images, image: src } = ex.support
        task.images = (images?.length ? images : [src]).filter(Boolean).map(image)
        if (fiche) task.context = lines(fiche.nom, ...fiche.lignes.map(l => l.label + ' · ' + l.valeur))
      }
      const { min, max } = item.nbMots ?? {}
      task.prompt = lines(block.instruction, 'consigne' in ex.support ? ex.support.consigne : undefined,
        item.email && 'À · ' + item.email.a + '\nObjet · ' + item.email.objet, item.consigneSupplementaire,
        min && max ? min + ' à ' + max + ' mots' : min ? min + ' mots au minimum' : max ? max + ' mots au maximum' : '')
      tasks.push(task)
    }
  }
  return tasks
}

/** Independent practice only for the programme. Never replace an empty slot in a teacher's sheet. */
export function writingWithPictures(seed: number): Task {
  const activities = [
    {
      story: 'Samedi, je prépare un pique-nique. Je coupe deux tranches de _____ (1). Je mets du fromage et une _____ (2) dans mon sandwich. Je lave une _____ (3) pour le dessert. Pour ma petite sœur, je prends une _____ (4) et un petit verre de _____ (5).',
      words: ['pain', 'tomate', 'pomme', 'banane', 'lait'],
    },
    {
      story: 'À l’atelier de cuisine, chacun prépare un plat. Samir épluche une _____ (1) pour la soupe. Léa coupe une _____ (2) pour la salade. Je fais griller du _____ (3). Pour le dessert, nous préparons une boisson avec du _____ (4) et une _____ (5).',
      words: ['carotte', 'tomate', 'pain', 'lait', 'banane'],
    },
    {
      story: 'Avant de partir au travail, je regarde ce qu’il reste à la maison. Dans le frigo, il y a une bouteille de _____ (1) et une _____ (2). Sur la table, je vois une corbeille avec une _____ (3) et une _____ (4). Il manque du _____ (5). Je passe à la boulangerie.',
      words: ['lait', 'carotte', 'banane', 'pomme', 'pain'],
    },
  ]
  const { story, words } = activities[(seed >>> 0) % activities.length]
  return {
    skill: 'PE', unit: 'Entraînement complémentaire · Texte à compléter',
    context: story, prompt: 'Regardez les cinq images. Écrivez les mots qui manquent dans le texte, dans l’ordre des numéros.',
    labels: words.map((_, i) => String(i + 1)),
    images: words.map(word => '/lib/images/grammaire/fle/lexique/' + word + '.webp'),
    model: words.map((word, i) => (i + 1) + ' · ' + word).join('\n'),
    criteria: ['Chaque mot décrit l’image du même numéro.', 'Chaque mot est bien écrit et convient à la phrase.'],
  }
}
