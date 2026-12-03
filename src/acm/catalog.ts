import type { ExerciseBlock, ExerciseType, Topic } from '@/math/types'
import activities from './activities.json'
import type { AcmActivity } from './types'

export const ACM_DOMAIN = 'acm' as const
export const ACM_DEFAULT_TOPIC = 'acm-origami'

export const ACM_TOPICS: Topic[] = [
  { id: ACM_DEFAULT_TOPIC, label: 'Origami', domain: ACM_DOMAIN },
  { id: 'acm-peinture', label: 'Peinture', domain: ACM_DOMAIN },
  { id: 'acm-collage', label: 'Collage', domain: ACM_DOMAIN },
  { id: 'acm-dessin', label: 'Dessin au crayon', domain: ACM_DOMAIN },
  { id: 'acm-quilling', label: 'Quilling', domain: ACM_DOMAIN },
  { id: 'acm-paper-layering', label: 'Paper layering', domain: ACM_DOMAIN },
  { id: 'acm-cartes-pop-up', label: 'Cartes pop-up', domain: ACM_DOMAIN },
  { id: 'acm-pate-a-sel', label: 'Pâte à sel', domain: ACM_DOMAIN },
  { id: 'acm-creations-saisonnieres', label: 'Créations saisonnières', domain: ACM_DOMAIN },
  { id: 'acm-perspective-espace', label: 'Perspective et espace', domain: ACM_DOMAIN },
  { id: 'acm-ombrage-volume-lumiere', label: 'Ombrage, volume et lumière', domain: ACM_DOMAIN },
  { id: 'acm-paysage-papier-dechire', label: 'Paysage en papier déchiré', domain: ACM_DOMAIN },
  { id: 'acm-illusions-optiques', label: 'Illusions optiques', domain: ACM_DOMAIN },
  { id: 'acm-symetrie-a-completer', label: 'Symétrie à compléter', domain: ACM_DOMAIN },
  { id: 'acm-arts-anciens', label: 'Arts anciens', domain: ACM_DOMAIN },
  { id: 'acm-arts-contemporains', label: 'Arts contemporains', domain: ACM_DOMAIN },
  { id: 'acm-carton-recuperation', label: 'Créations en carton de récupération', domain: ACM_DOMAIN },
  { id: 'acm-animation-sur-papier', label: 'Animation sur papier', domain: ACM_DOMAIN },
  { id: 'acm-tissage-et-tressage', label: 'Tissage et tressage', domain: ACM_DOMAIN },
  { id: 'acm-bande-dessinee-sans-paroles', label: 'Bande dessinée sans paroles', domain: ACM_DOMAIN },
  { id: 'acm-marionnettes-articulees', label: 'Marionnettes articulées', domain: ACM_DOMAIN },
  { id: 'acm-sculpture-en-papier-mache', label: 'Sculpture en papier mâché', domain: ACM_DOMAIN },
  { id: 'acm-livres-d-artiste', label: 'Livres d’artiste', domain: ACM_DOMAIN },
]

const acmActivities = activities as AcmActivity[]

export const ACM_EXERCISE_TYPES: ExerciseType[] = acmActivities.map((activity) => ({
  id: activity.id,
  topic: `acm-${activity.theme}`,
  label: activity.title,
  description: activity.description,
  instruction: activity.description,
  visual: 'texte',
  preferredColumns: 1,
}))

const activityById = new Map(acmActivities.map((activity) => [activity.id, activity]))

export function getAcmActivity(id: string): AcmActivity | undefined {
  return activityById.get(id === 'acm-placeholder' ? acmActivities[0]!.id : id)
}

export function normalizeLegacyAcmBlock<T extends ExerciseBlock>(block: T): T {
  if (block.exerciseType !== 'acm-placeholder') return block
  return {
    ...block,
    topic: ACM_DEFAULT_TOPIC,
    exerciseType: acmActivities[0]!.id,
    count: 1,
    columns: 1,
  }
}
