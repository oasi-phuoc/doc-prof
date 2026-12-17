/** Types et helpers pour les fiches de théorie grammaticale. */

/** Marqueur des exemples : puces rondes, tirets, numéros, ou bordure seule. */
export type TheoryExamplesMarker = 'border' | 'puces' | 'trait' | 'numeros'

export type TheoryExampleItem = string | { text: string; wrong?: string }

export type TheoryImageCell = {
  src: string; alt: string; caption: string; description?: string; example?: string
  turns?: readonly [left: string, right: string]
}

export type TheoryImageRow = {
  kind: 'image-row'
  label: string
  caption?: string
  headers?: string[]
  columns?: number
  captionBeforeImage?: boolean
  cells: TheoryImageCell[]
}

export function theoryImageRows({ headers, cells, columns: declaredColumns }: TheoryImageRow): TheoryImageCell[][] {
  const columns = headers?.length || declaredColumns || cells.length || 1
  return Array.from({ length: Math.ceil(cells.length / columns) }, (_, row) =>
    cells.slice(row * columns, (row + 1) * columns))
}

export type GrammarTheoryBlock =
  | { kind: 'section'; role: 'regarder' | 'expliquer' | 'retenir'; blocks: GrammarTheoryBlock[] }
  | {
      kind: 'image'
      src: string
      alt: string
      caption: string
      speech?: [string, string]
      dialogue?: { speaker: string; text: string; side?: 'left' | 'right' }[][]
      logistiquePlacement?: 'gauche' | 'droite'
    }
  | TheoryImageRow
  | { kind: 'practice'; instruction: string; items: { prompt: string; answer: string; explanation: string }[] }
  | { kind: 'heading'; text: string; sub?: boolean; logistiqueFalcTone?: 'notion' | 'action' | 'vigilance' | 'chiffre' }
  | { kind: 'paragraph'; text: string }
  | { kind: 'note'; text: string }
  | { kind: 'rule'; text: string; examples?: Array<{ correct: string; wrong?: string }> }
  | {
      kind: 'examples'
      items: TheoryExampleItem[]
      marker?: TheoryExamplesMarker
      columns?: 2
      border?: boolean
      label?: string
      feedback?: 'badges'
    }
  /** Colonnes alignées. `puce` ajoute une puce dans l’espace de tabulation. */
  | { kind: 'tab'; rows: string[][]; tab?: number; fleche?: boolean; puce?: boolean; layout?: 'paired-cards'; label?: string }
  | { kind: 'list'; title?: string; items: string[]
      logistiqueGuide?: 'goal' | 'words' | 'discovery' | 'explanation' | 'warning' | 'trial' | 'solution' | 'summary' }
  | {
      kind: 'table'
      headers: string[]
      rows: string[][]
      caption?: string
      colHeader?: boolean
      rowHeader?: boolean
      illustrations?: ReadonlyArray<Pick<TheoryImageCell, 'src' | 'alt'> | null>
      illustrationLabel?: string
      /**
       * Largeurs de colonnes. Nombre = pourcentage (50, 33…). Chaîne CSS (`8em`, `30%`).
       * Défaut : parts égales (50/50, 33/33/33…). `table-layout: auto` laisse
       * une colonne s’élargir si le texte le demande.
       */
      widths?: Array<number | string>
      columnWidths?: number[]
    }
  | { kind: 'attention'; text: string }
  | { kind: 'astuce'; text: string }
  /** Ligne de consigne : icône information ou attention, puis le texte. */
  | { kind: 'notice'; tone: 'info' | 'attention'; text: string }
  /** Coupe manuelle : la suite commence sur la feuille suivante. */
  | { kind: 'page' }

export type GrammarTheoryDoc = {
  id: string
  /** 1-based — libellé « Théorie N ». */
  index: number
  title: string
  sourceSlug: string
  blocks: GrammarTheoryBlock[]
}

export function isGrammarTheoryType(typeId: string): boolean {
  return (
    /^(fr-[a-z]+)-gram-theorie-\d+$/.test(typeId) ||
    /^gram-[a-z0-9]+-theorie$/.test(typeId)
  )
}

/** Gabarit FALC vide : titre, texte, Je regarde, J’explique, astuce, Je retiens, tableau, Attention. */
export function theoryGabarit(title: string): GrammarTheoryBlock[] {
  return [
    { kind: 'heading', text: title },
    { kind: 'paragraph', text: 'À compléter.' },
    { kind: 'heading', text: 'Je regarde', sub: true },
    { kind: 'examples', items: ['À compléter.'] },
    { kind: 'heading', text: 'J’explique', sub: true },
    { kind: 'paragraph', text: 'À compléter.' },
    { kind: 'astuce', text: 'À compléter.' },
    { kind: 'heading', text: 'Je retiens', sub: true },
    { kind: 'paragraph', text: 'À compléter.' },
    {
      kind: 'table',
      colHeader: true,
      rowHeader: true,
      headers: ['', ''],
      rows: [['À compléter.', 'À compléter.']],
    },
    { kind: 'attention', text: 'À compléter.' },
  ]
}

export function exampleItemText(item: TheoryExampleItem): string {
  return typeof item === 'string' ? item : item.text
}

export function exampleItemWrong(item: TheoryExampleItem): string | undefined {
  return typeof item === 'string' ? undefined : item.wrong
}

function stripLead(text: string, re: RegExp): string {
  return text.replace(re, '').replace(/^\s+/, '')
}

/** Interligne d’un paragraphe qui ne contient que `{ligne}` / `{ligne/2}` / `{ligne/3}` / `{ligne/4}`. */
export type TheoryLigneDivisor = 1 | 2 | 3 | 4

const THEORY_SPACER = /^\{ligne(?:\/([234]))?\}$/i

export function theorySpacerDivisor(text: string): TheoryLigneDivisor | null {
  const match = THEORY_SPACER.exec(text.trim())
  if (!match) return null
  if (match[1] === '2') return 2
  if (match[1] === '3') return 3
  if (match[1] === '4') return 4
  return 1
}

function spacerParagraphText(divisor: Exclude<TheoryLigneDivisor, 4>): string {
  return divisor === 1 ? '{ligne}' : `{ligne/${divisor}}`
}

/** Paragraphes de texte collés ; `{ligne/4}` ignoré (défaut entre kinds) ; `{ligne}` / `/2` / `/3` restent un interligne. */
function pushTheoryParagraph(out: GrammarTheoryBlock[], text: string) {
  const parts = text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
  for (const part of parts) {
    const spacer = theorySpacerDivisor(part)
    if (spacer === 4) continue
    if (spacer) {
      out.push({ kind: 'paragraph', text: spacerParagraphText(spacer) })
      continue
    }
    const last = out[out.length - 1]
    if (last?.kind === 'paragraph' && theorySpacerDivisor(last.text) == null) {
      out[out.length - 1] = { kind: 'paragraph', text: `${last.text.trimEnd()} ${part}` }
      continue
    }
    out.push({ kind: 'paragraph', text: part })
  }
}

/** Aligne les blocs hérités sur les styles unifiés (titre, texte, exemples, tableau, attention, astuce). */
export function normalizeTheoryBlocks(blocks: GrammarTheoryBlock[]): GrammarTheoryBlock[] {
  const out: GrammarTheoryBlock[] = []
  for (const block of blocks) {
    if (block.kind === 'section') {
      out.push({ ...block, blocks: normalizeTheoryBlocks(block.blocks) })
      continue
    }
    if (block.kind === 'rule') {
      const items = (block.examples ?? []).map((ex) =>
        ex.wrong ? { text: ex.correct, wrong: ex.wrong } : ex.correct,
      )
      if (items.length === 0 && block.text.trim() && !/^exemples?$/i.test(block.text.trim())) {
        items.push(block.text.trim())
      }
      out.push({ kind: 'examples', items, marker: 'puces' })
      continue
    }
    if (block.kind === 'list') {
      out.push({
        kind: 'examples',
        items: block.items,
        marker: 'puces',
        label: block.title?.trim() || 'Exemples',
      })
      continue
    }
    if (block.kind === 'note') {
      const raw = block.text.trim()
      if (/^attention\b/i.test(raw)) {
        out.push({
          kind: 'attention',
          text: stripLead(raw, /^attention\s*[!.]?\s*/i),
        })
        continue
      }
      if (/^astuce\b/i.test(raw)) {
        out.push({
          kind: 'astuce',
          text: stripLead(raw, /^astuce\s*[!.:]?\s*/i),
        })
        continue
      }
      if (/^je retiens\s*:/i.test(raw)) {
        out.push({ kind: 'heading', text: 'Je retiens', sub: true })
        const rest = stripLead(raw, /^je retiens\s*:\s*/i)
        if (rest) pushTheoryParagraph(out, rest)
        continue
      }
      pushTheoryParagraph(out, raw)
      continue
    }
    if (block.kind === 'table') {
      out.push({
        ...block,
        colHeader: block.colHeader ?? true,
        rowHeader: block.rowHeader ?? true,
      })
      continue
    }
    if (block.kind === 'examples') {
      out.push({
        ...block,
        marker: block.marker ?? 'puces',
        label: block.label?.trim() || 'Exemples',
      })
      continue
    }
    if (block.kind === 'page') {
      out.push(block)
      continue
    }
    if (block.kind === 'paragraph') {
      pushTheoryParagraph(out, block.text)
      continue
    }
    out.push(block)
  }
  return groupTheorySections(out)
}

function groupTheorySections(blocks: GrammarTheoryBlock[]): GrammarTheoryBlock[] {
  const grouped: GrammarTheoryBlock[] = []
  let section: Extract<GrammarTheoryBlock, { kind: 'section' }> | undefined

  const flush = () => {
    if (!section) return
    grouped.push(section)
    section = undefined
  }

  for (const block of blocks) {
    if (block.kind === 'section') {
      flush()
      grouped.push(block)
      continue
    }
    if (block.kind === 'heading' && block.sub) {
      const heading = block.text.trim().toLocaleLowerCase('fr').replace(/[’]/g, "'")
      const role =
        heading === 'je regarde'
          ? 'regarder'
          : heading === "j'explique"
            ? 'expliquer'
            : heading === 'je retiens'
              ? 'retenir'
              : undefined
      if (role) {
        flush()
        section = { kind: 'section', role, blocks: [] }
        continue
      }
    }
    if (block.kind === 'page' || block.kind === 'heading') {
      flush()
      grouped.push(block)
      continue
    }
    if (section) section.blocks.push(block)
    else grouped.push(block)
  }

  flush()
  return grouped
}
