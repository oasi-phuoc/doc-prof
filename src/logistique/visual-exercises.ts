import { shuffle, type Rng } from '@/math/rng'

export type LogistiqueVisualPresentation = 'associer-photos-termes' | 'associer-photos-definitions' | 'classer-photos' | 'qcm-photos'
export const LOGISTIQUE_CORRECT_PHOTO = 'correcte'
export const LOGISTIQUE_DISTRACTOR_PHOTO = 'autre'
export type LogistiqueVisualPhoto = { src: string; alt: string; target: string }
export type LogistiqueVisualTarget = { id: string; text: string }
export type LogistiqueVisualExercise = {
  presentation: LogistiqueVisualPresentation
  photos: readonly LogistiqueVisualPhoto[]
  targets: readonly LogistiqueVisualTarget[]
}

export function isLogistiqueVisualPresentation(value: unknown): value is LogistiqueVisualPresentation {
  return value === 'associer-photos-termes' || value === 'associer-photos-definitions' ||
    value === 'classer-photos' || value === 'qcm-photos'
}

export function validLogistiqueVisualExercise(value: unknown, photoPath: (src: unknown) => boolean): value is LogistiqueVisualExercise {
  if (!value || typeof value !== 'object') return false
  const { presentation, photos, targets } = value as Partial<LogistiqueVisualExercise>
  if (!isLogistiqueVisualPresentation(presentation) || !Array.isArray(photos) || photos.length < 2 || photos.length > 3 ||
      !Array.isArray(targets) || targets.length < 2 || targets.length > photos.length ||
      !targets.every((target) => target && typeof target.id === 'string' && /^[a-z0-9-]{1,32}$/.test(target.id) &&
        typeof target.text === 'string' && target.text.trim() && target.text.length <= 110)) return false
  const targetIds = new Set(targets.map(({ id }) => id))
  const referenced = new Set(photos.map((photo) => photo?.target))
  if (targetIds.size !== targets.length || referenced.size !== targets.length ||
      new Set(targets.map(({ text }) => text.trim().toLocaleLowerCase('fr'))).size !== targets.length ||
      !photos.every((photo) => photo && photoPath(photo.src) && typeof photo.alt === 'string' &&
        photo.alt.trim() && photo.alt.length <= 180 && targetIds.has(photo.target))) return false
  if (new Set(photos.map(({ src }) => src)).size !== photos.length) return false
  if (presentation === 'qcm-photos') {
    return photos.length === 3 && targets.length === 2 &&
      targetIds.has(LOGISTIQUE_CORRECT_PHOTO) && targetIds.has(LOGISTIQUE_DISTRACTOR_PHOTO) &&
      photos.filter(({ target }) => target === LOGISTIQUE_CORRECT_PHOTO).length === 1
  }
  return presentation === 'classer-photos' || photos.length === targets.length
}

export function shuffleLogistiqueVisualExercise(exercise: LogistiqueVisualExercise, rng: Rng): LogistiqueVisualExercise {
  const photos = shuffle(rng, [...exercise.photos])
  if (exercise.presentation === 'qcm-photos') return { ...exercise, photos }
  const choices = shuffle(rng, [...exercise.targets])
  const aligned = choices.every(({ id }, index) => photos[index]?.target === id)
  return { ...exercise, photos, targets: aligned ? [...choices.slice(1), choices[0]!] : choices }
}

export function logistiqueVisualAnswers(exercise: LogistiqueVisualExercise): string {
  if (exercise.presentation === 'qcm-photos') {
    const index = exercise.photos.findIndex(({ target }) => target === LOGISTIQUE_CORRECT_PHOTO)
    return index < 0 ? '' : `Photo ${String.fromCharCode(65 + index)}`
  }
  return exercise.photos.map(({ target }, index) =>
    `Photo ${index + 1} → ${exercise.targets.find(({ id }) => id === target)?.text ?? ''}`).join('\n')
}
