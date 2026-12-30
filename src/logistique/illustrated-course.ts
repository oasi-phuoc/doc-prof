import { officeLessons, type Guide } from './bureautique'
import type { TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from './approved-banks'
import type { LogistiqueDiploma } from './catalog'
import { extra } from './banks/theorie-pratique-v152'
import glossary from './banks/theorie-pratique-v152.json'
import history from './banks/falc/histoire-v153.json'
import practice from './banks/falc/pratique-v153.json'

type Theory = Extract<LogistiqueUnit, { kind: 'theorie' }>
type Section = { title: string; paragraphs: string[]; illustrations: TheoryImageCell[] }
type Callout = { title: string; body: string }
type Comparison = { picture: string; title: string; text: string }
type Example = {
  example: string
  warning: string
  photos?: string[]
  flow?: string[]
  compare?: string[][]
  groups?: { columns: number; rows: { label: string; count: number }[] }
}
const examples: Record<string, Record<string, Example>> = practice

export type LogistiqueLesson = Pick<Example, 'flow' | 'groups' | 'compare'> & {
  code: string
  diploma: LogistiqueDiploma
  title: string
  subtitle: string
  example: Callout
  warning: Callout
  pictures: TheoryImageCell[]
  paragraphs?: string[]
  terms?: string[][]
  guide?: Guide
  lead?: string
  diagram?: string
  comparison?: Comparison[]
  rows?: (Comparison & { style: string; date?: string; caption?: string })[]
  note?: string
}

function picture(figure: TheoryImageCell): TheoryImageCell {
  return { src: import.meta.env.BASE_URL + figure.src.replace(/^\//, ''), alt: figure.alt, caption: figure.caption }
}

function sections(blocks: Theory['blocks'], code: string) {
  const result: Section[] = []
  let current: Section | undefined
  for (const block of blocks) {
    if (block.kind === 'heading' && block.logistiqueFalcTone) {
      current = { title: block.text, paragraphs: [], illustrations: [] }
      result.push(current)
    }
    if (block.kind === 'list') current?.paragraphs.push(...block.items)
    if (block.kind === 'image') current?.illustrations.push(block)
  }
  const supplement = extra[code]
  if (supplement) result.push({ title: supplement[0], paragraphs: supplement.slice(1), illustrations: [] })
  return result
}

export function illustratedLessons(
  unit: Theory,
  diploma: LogistiqueDiploma,
  view: 'falc' | 'falc-stockage',
): LogistiqueLesson[] {
  const blocks = view === 'falc-stockage' ? unit.optionBlocks?.[view] : unit.falcBlocks?.[diploma]
  if (!blocks?.length) return []
  const code = unit.module
  if (unit.falcLayout === 'bureautique') return officeLessons(code, diploma)
  const records = new Map<string, TheoryImageCell>()
  for (const block of unit.blocks) {
    const figures = block.kind === 'image-row' ? block.cells : block.kind === 'image' ? [block] : []
    for (const figure of figures) records.set(figure.src.split('/').pop()!, figure)
  }
  const lookup = (name: string) => {
    const figure = records.get(name)
    if (!figure) throw new Error(`Module ${code} · Illustration introuvable · ${name}`)
    return picture(figure)
  }

  if (code === '101') {
    const container = 'log-101-conteneur-iso-photo-v099.webp'
    records.set(container, {
      src: '/assets/logistique/100/101/commun/' + container,
      alt: 'Un conteneur de taille standard passe d’un moyen de transport à un autre.',
      caption: 'Le conteneur',
    })
    return history.map((entry) => {
      const names = entry.diagram
        ? [entry.diagram, ...entry.comparison.map((cell) => cell.picture)]
        : entry.rows!.map((row) => row.picture)
      return { ...entry, code, diploma, pictures: names.map(lookup) }
    })
  }

  const first = blocks.find((block) => block.kind === 'heading')
  const title = first?.text.replace(/^\d+\.\s*/, '') ?? code
  const cases = examples[code + diploma] ?? examples[code]!
  const terms = glossary[code as keyof typeof glossary].words
  const topics = sections(blocks, code)
  // Chaque définition accompagne la première page qui emploie ce mot.
  const definitions = topics.map((): string[][] => [])
  for (const pair of terms) {
    const word = pair[0]!.toLowerCase()
    const index = topics.findIndex((section) =>
      [section.title, ...section.paragraphs].some((text) => text.toLowerCase().includes(word)),
    )
    definitions[Math.max(index, 0)]!.push(pair)
  }
  return topics.map(({ title: subtitle, paragraphs, illustrations }, index) => {
    const entry = cases[subtitle]
    if (!entry) throw new Error(`Module ${code} · Exemple introuvable · ${subtitle}`)
    const { photos, example, warning, ...visual } = entry
    return {
      code,
      diploma,
      title,
      subtitle,
      paragraphs,
      ...visual,
      terms: definitions[index],
      pictures: illustrations.length ? illustrations.map(picture) : (photos ?? []).map(lookup),
      example: { title: 'Exemple professionnel', body: example },
      warning: { title: 'Point de vigilance', body: warning },
    }
  })
}
