import { SANTE_EXERCISE_TYPES, SANTE_TOPICS, santeActivityByType, santeActivityCompetence, isSanteTheoryType } from '@/sante/catalog'
import { santeSupportLevel } from '@/sante/levels'
import { santeOralBank } from '@/sante/oral'
import { santeReadingBank } from '@/sante/reading'
import { santeWritingBank } from '@/sante/writing'
import type { SanteLevel } from '@/sante/types'
import type { ExerciseType } from '@/math/types'
import type { FleActivity } from './catalog'

// Les identifiants d’origine restent ceux des fiches et des banques de supports.
// Chaque occurrence dans le menu porte, elle, le thème et le niveau du cours.
export type HealthActivity = {
  type: ExerciseType
  category: FleActivity['category']
  group: string
  label: string
  level: SanteLevel
  source: string
  use: 'cours' | 'rappel' | 'adaptation'
}

function lessonFor(source: string, level: SanteLevel, id: string) {
  if (level === 'B1') return 'fle-b1-communication'
  if (level === 'A1') {
    switch (source) {
      case 'visage': return 'fle-a1-l02'
      case 'hygiene': return 'fle-a1-l08'
      case 'alimentation': return 'fle-a1-l11'
      case 'pharmacie': return 'fle-a1-l14'
      case 'bien-etre': return 'fle-a1-l19'
      default: return 'fle-a1-l13'
    }
  }
  switch (source) {
    case 'alimentation': return /-edito-05[357]-/.test(id) ? 'fle-a2-l11' : 'fle-a2-l17'
    case 'hygiene': case 'bien-etre': case 'sante-mentale': case 'stress': return 'fle-a2-l19'
    default: return 'fle-a2-l15'
  }
}

function part(id: string): HealthActivity['category'] {
  const { practice } = santeActivityByType.get(id)!
  if (id.includes('-deplacements-') || id.includes('-ordre-') ||
    ['genre', 'articles', 'singulier', 'pluriel', 'phrases', 'mal-image', 'mal-personne', 'mal-nombre', 'mal-preposition'].includes(practice?.kind ?? '')) return 'Grammaire'
  if (id.includes('-vocabulaire-') || id === 'sante-maladies-symptomes-theorie-a1' ||
    ['vocabulaire', 'relier', 'reperes', 'texte', 'definition', 'dessiner', 'verbes', 'barrer'].includes(practice?.kind ?? '')) return 'Vocabulaire'
  return 'Communication'
}

const listeningLabels: Record<string, string> = {
  'douleurs-co-ventre-a1': 'Le mal de ventre',
  'corps-co-a1': 'Les gestes de l’échauffement',
  'corps-co-a2': 'Au stand du corps humain',
  'dentiste-co-a1': 'Retrouver le bon rendez-vous',
  'dentiste-co-dent-cassee-a1': 'Signaler une dent cassée',
  'dentiste-co-rappel-a1': 'Le rappel du cabinet',
  'pharmacie-co-garde-a1': 'La pharmacie de garde',
  'soins-co-edito-065-b1': 'Les numéros d’urgence en France',
}

function activityLabel(id: string) {
  const activity = santeActivityByType.get(id)!
  const skill = santeActivityCompetence(id)
  const name = activity.label.replace(/^(CO|CE|PO|PE|Théorie) — /, '')
  if (skill === 'CO') return 'Écouter · ' + (listeningLabels[activity.id] ?? activity.supportTitle ?? activity.exercise?.scene ?? name)
  if (skill) return { CE: 'Compréhension écrite', PO: 'Production orale', PE: 'Production écrite' }[skill]
  return name
}

const sections = new Map(SANTE_TOPICS.map(t => [t.id, t.label]))
const byLesson = new Map<string, HealthActivity[]>()
const byLevel = new Map<string, HealthActivity>()
const phase = (entry: HealthActivity) => {
  const skill = santeActivityCompetence(entry.type.id)
  if (skill) return 2 + ['CO', 'CE', 'PO', 'PE'].indexOf(skill)
  return isSanteTheoryType(entry.type.id) || entry.type.id.includes('-vocabulaire-') ? 0 : 1
}
for (const type of SANTE_EXERCISE_TYPES) {
  const { id } = type
  const activity = santeActivityByType.get(id)!
  const bank = santeReadingBank(id) ?? santeOralBank(id) ?? santeWritingBank(id)
  const levels = new Set(bank ? bank.map(entry => santeSupportLevel(entry.niveau)) : [activity.level])
  const category = part(id)
  const group = sections.get(type.topic)!
  function add(topic: string, level: SanteLevel, use: HealthActivity['use']) {
    const entries = byLesson.get(topic) ?? []
    const label = activityLabel(id) + (use === 'adaptation' ? ' · A2 guidé' : '')
    const contextual = { ...type, topic, label: group + ' · ' + label }
    const entry = { type: contextual, group, label, category, level, source: type.topic, use }
    entries.push(entry)
    byLesson.set(topic, entries)
    const key = level + ':' + id
    if (!byLevel.has(key)) byLevel.set(key, entry)
  }
  for (const level of levels) add(lessonFor(activity.topic, level, id), level, 'cours')
  if (levels.has('B1') && !levels.has('A2')) add(lessonFor(activity.topic, 'A2', id), 'A2', 'adaptation')
  // Réactiver les mots avant la consultation, y compris pour un élève qui entre en A2.
  if (activity.topic === 'visage' && ['vocabulaire', 'reperes'].includes(activity.practice?.kind ?? '')) {
    add('fle-a1-l13', 'A1', 'rappel')
  }
  if (!levels.has('A2') && ['corps', 'visage', 'douleurs', 'maladies', 'dentiste'].includes(activity.topic) &&
    ['vocabulaire', 'reperes', 'mal-preposition', 'repondre'].includes(activity.practice?.kind ?? '')) {
    add('fle-a2-l15', 'A2', 'rappel')
  }
}

const order = SANTE_TOPICS.map(t => t.id)
for (const rows of byLesson.values()) {
  rows.sort((a, b) => order.indexOf(a.source) - order.indexOf(b.source) || phase(a) - phase(b))
}

export function healthActivities(topic: string) {
  return byLesson.get(topic) ?? []
}

export function healthActivity(level: SanteLevel, id: string, topic?: string) {
  if (!id.startsWith('sante-')) return
  return (topic && healthActivities(topic).find(entry => entry.type.id === id && entry.level === level)) ||
    byLevel.get(level + ':' + id)
}

// Une ancienne fiche peut encore porter le sous-thème technique « sante-… ».
export function lessonTopic(level: SanteLevel, id: string, topic: string) {
  return healthActivity(level, id, topic)?.type.topic ?? topic
}
