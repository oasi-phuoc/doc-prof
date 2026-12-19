import bank from '../../docs/logistique/preparation/refonte-pedagogique/activites.json'
import lessons from './banks/atelier-reperes-v1.json'
import { createRng, shuffle } from '@/math/rng'
import type { MathItem } from '@/math/types'
import type { LogistiqueType } from './catalog'
import type { LogistiqueUnit } from './approved-banks'
import { validWorkshopOptions, type WorkshopField, type WorkshopOptions } from './atelier'

const modules = new Map(bank.modules.map(module => [module.module, module]))
type Grid = typeof bank.grilles['100']
export type WorkshopFace = 'recto' | 'verso' | 'texte' | 'situation' | 'grille'
export type WorkshopPage = {
  face: WorkshopFace
  code: string
  diploma: 'AFP' | 'CFC'
  section: string
  fields: Record<WorkshopField, string>
  guided: boolean
  words?: string[]
  grid: Grid
  illustration?: { src: string; alt: string; caption?: string }
}

export function workshopDefaults(code: string) {
  const entry = modules.get(code)
  const lesson = lessons[code as keyof typeof lessons]
  if (!entry || !lesson) return
  const key = code >= '617' && code <= '627' ? '617' : code[0] + '00'
  const grid = bank.grilles[key as keyof typeof bank.grilles]
  const [gapStart, gapMiddle, gapEnd] = entry.texteATrous.prompt.split('___')
  const [firstWord, secondWord] = entry.texteATrous.gaps.answers
  const { figure, ...notes } = lesson
  // Le verso raconte la situation. La version autonome en présente les pièces à comparer.
  const situation = entry.situation.prompt
  const boundary = situation.lastIndexOf('. ') + 1
  const context = situation.slice(0, boundary)
  const prompt = situation.slice(boundary).trimStart()
  const fields: Record<WorkshopField, string> = {
    title: entry.titre, ...notes, context, prompt, solution: entry.situation.answer,
    gapStart: gapStart!, gapMiddle: gapMiddle!, gapEnd: gapEnd!, firstWord: firstWord!, secondWord: secondWord!,
    clue0: grid.entries[0]!.clue, clue1: grid.entries[1]!.clue, clue2: grid.entries[2]!.clue,
    clue3: grid.entries[3]!.clue, clue4: grid.entries[4]!.clue, clue5: grid.entries[5]!.clue,
  }
  return { entry, fields, grid, figure }
}

export function workshopItems(type: LogistiqueType, options: WorkshopOptions = {}, seed: number,
  units: readonly LogistiqueUnit[]): MathItem[] {
  const code = type.module
  const data = workshopDefaults(code)
  if (!data || !data.entry.diplomes.includes(type.diploma) || !validWorkshopOptions(options)) return []
  const source = units.find(unit => unit.module === code && unit.kind === 'theorie' && unit.approvedFor.includes(type.diploma))
  if (source?.kind !== 'theorie') return []
  const image = source.blocks.find(block => block.kind === 'image' && block.src.endsWith('/' + data.figure))
  const illustration = image?.kind === 'image'
    ? { ...image, src: import.meta.env.BASE_URL + image.src.replace(/^\//, '') } : undefined
  const fields = { ...data.fields, ...options.edits }
  for (const key of Object.keys(fields) as WorkshopField[]) {
    if (!key.startsWith('gap') && key !== 'context' && !fields[key].trim()) fields[key] = data.fields[key]
  }
  const guided = options.guided ?? type.diploma === 'AFP'
  const words = (options.wordBank ?? type.diploma === 'AFP') ? shuffle(createRng(seed), [fields.firstWord, fields.secondWord]) : undefined
  const format = options.format ?? 'fiche'
  const faces: WorkshopFace[] = format === 'fiche' ? ['recto', 'verso'] : [format]
  return faces.map(face => ({
    layout: 'theory', noPoints: true, prompt: type.id + '-' + face, answer: '',
    logistiqueWorkshopPage: { face, code, diploma: type.diploma, fields, grid: data.grid, guided, words,
      section: data.entry.theorie.passageIllustration, illustration },
  }))
}
