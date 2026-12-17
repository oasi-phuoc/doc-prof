// Partagé avec la validation des fiches dans l’API, sans charger les cours ni leurs corrigés.
export const workshopFormats = {
  fiche: 'Fiche recto verso',
  texte: 'Texte à trous',
  situation: 'Mini-cas professionnel',
  grille: 'Mots croisés du thème',
} as const

export type WorkshopFormat = keyof typeof workshopFormats
export const workshopLimits = {
  title: 98, meaning: 185, action: 185, check: 185, trace: 185, prompt: 230, solution: 250, message: 200,
  context: 230, titleA: 55, titleB: 55, documentA: 125, documentB: 125,
  gapStart: 150, gapMiddle: 150, gapEnd: 150, firstWord: 32, secondWord: 32,
  clue0: 125, clue1: 125, clue2: 125, clue3: 125, clue4: 125, clue5: 125,
} as const
export type WorkshopField = keyof typeof workshopLimits
export type WorkshopOptions = {
  format?: WorkshopFormat
  wordBank?: boolean
  guided?: boolean
  edits?: Partial<Record<WorkshopField, string>>
}

export function validWorkshopOptions(value: unknown): value is WorkshopOptions {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.entries(value).every(([key, setting]) => {
    if (key === 'edits' && setting === undefined) return true
    if (key === 'format') return typeof setting === 'string' && Object.hasOwn(workshopFormats, setting)
    if (key === 'wordBank' || key === 'guided') return typeof setting === 'boolean'
    if (key !== 'edits' || !setting || typeof setting !== 'object' || Array.isArray(setting)) return false
    return Object.entries(setting).every(([field, text]) => Object.hasOwn(workshopLimits, field) &&
      typeof text === 'string' && text.length <= workshopLimits[field as WorkshopField] &&
      !text.includes('___'))
  })
}
