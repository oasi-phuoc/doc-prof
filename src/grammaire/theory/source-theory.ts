import { normalizeTheoryBlocks, theorySpacerDivisor, type GrammarTheoryBlock } from '@/francais/grammar-theory'
import { studyLessonItems } from '@/francais/study-lesson'
import type { StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'
import type { GrammaireTheoryDoc } from '../types'
import { falcRevisions } from './falc-revisions'
import { sourceTheoryScenes } from './source-theory-scenes'
import { sourceTheoryWords } from './source-theory-words'
import { sourceTheoryCuts } from './source-theory-cuts'
import { falcContextualLessons } from './falc-contextes'
import { falcPractices } from './falc-exercices'
import { grammarStudyWarnings } from './study-warnings'

const studyRoles = {
  regarder: 'discovery',
  expliquer: 'rule',
  retenir: 'summary',
} as const

const corrections: Record<string, string | undefined> = {
  'Je peux dire {c}au revoir{/c} de différents manières selon la situation.':
    'Je peux dire {c}au revoir{/c} de différentes manières selon la situation.',
  'Je parle d’une action {g}déjà faite{/g} après que.':
    'Je parle d’une action {c}déjà faite{/c} au moment dont on parle.',
  'Je retiens les six formes du verbe {c}avoir{/c} au présent.':
    'J’utilise {c}avoir{/c} pour dire ce que je possède, mon âge ou une sensation. Je choisis sa forme selon la personne.',
  'Je retiens les six formes du verbe {c}aller{/c} au présent.':
    'Je conjugue {c}aller{/c} et j’ajoute un lieu, par exemple « à la gare ».',
  'Je ne confonds pas les formes du verbe {c}aller{/c}.':
    'Je dis « je {c}vais{/c} » et « nous {c}allons{/c} ». Avec « je », je n’écris pas « va ».',
  'Je retiens les six {c}terminaisons{/c} des verbes réguliers en -er.':
    'Pour un verbe régulier en {c}-er{/c}, je retire {c}-er{/c} et j’ajoute la terminaison qui correspond à la personne.',
  'Je retiens les principaux {c}changements{/c} des verbes en -er.':
    'La forme change parfois à l’écrit pour garder le son du verbe. J’écris par exemple {c}nous mangeons{/c} et {c}nous commençons{/c}.',
  'Je retiens les six formes du verbe {c}finir{/c} au présent.':
    'Dans le modèle {c}finir{/c}, j’entends et j’écris {c}-iss-{/c} avec nous, vous, ils et elles.',
  'Je retiens quelques {c}formes importantes{/c} au présent.':
    'Certains verbes en {c}-re{/c} et en {c}-oir{/c} changent de forme selon la personne. Je mémorise par exemple « je prends » et « nous prenons ».',
  'Je retiens la place de {c}ne … pas{/c}.':
    'Dans une phrase simple au présent, {c}ne{/c} ou {c}n’{/c} se place avant le verbe et {c}pas{/c} après le verbe.',
  'Je retiens les principales {c}négations{/c} et leur sens.':
    'Je choisis {c}jamais{/c} pour dire « à aucun moment » et {c}plus{/c} pour dire qu’une action s’est arrêtée.',
}

function reviseSource(block: GrammarTheoryBlock, revise: (text: string) => string): GrammarTheoryBlock {
  if (block.kind === 'paragraph' || block.kind === 'attention' || block.kind === 'astuce') {
    const text = revise(block.text)
    if (block.kind === 'paragraph') {
      const warning = /^\{c\}Attention\s*:\s*\{\/c\}\s*(.+)$/u.exec(text)
      if (warning) return { kind: 'attention', text: warning[1]! }
    }
    return { ...block, text }
  }
  if (block.kind === 'examples') {
    return { ...block, items: block.items.map(item => typeof item === 'string'
      ? revise(item) : { text: revise(item.text), wrong: item.wrong && revise(item.wrong) }) }
  }
  if (block.kind === 'table') return { ...block, headers: block.headers.map(revise), rows: block.rows.map(row => row.map(revise)) }
  return block
}

/** Le texte pédagogique de 51fee5444 est porté par les fiches source du catalogue. */
export function sourceGrammarTheoryItems(doc: GrammaireTheoryDoc, paper: 'a4' | 'a5' = 'a4'): MathItem[] {
  const result: MathItem[] = []
  const heading = doc.blocks[0]
  const presentation = { title: heading?.kind === 'heading' ? heading.text : doc.title, strict: true, source: true } as const
  const revisions = falcRevisions[doc.id]
  const revise = (text: string) => revisions?.[text] ?? corrections[text] ?? text.replaceAll('{c}indentité{/c}', '{c}identité{/c}')
  const scenes = sourceTheoryScenes[doc.id]

  function append(block: GrammarTheoryBlock, role?: StudyTheoryRole) {
    if (block.kind === 'paragraph' && theorySpacerDivisor(block.text)) return
    if (block.kind === 'page') {
      const previous = result.at(-1)
      if (previous) previous.theoryPageBreakAfter = true
      return
    }
    if (block.kind === 'section') {
      if (block.role === 'regarder' && scenes) append(scenes, 'discovery')
      for (const child of block.blocks) append(child, studyRoles[block.role])
      return
    }
    const theoryBlock = reviseSource(block, revise)
    result.push({
      layout: 'theory',
      prompt: `${doc.title}-${result.length}`,
      answer: '',
      noPoints: true,
      theoryBlock,
      grammarTheoryFalc: true,
      grammarStudy: presentation,
      studyTheoryRole: theoryBlock.kind === 'attention' ? 'warning' : role,
    })
  }

  for (const block of normalizeTheoryBlocks(doc.blocks)) {
    const role = block.kind === 'paragraph' ? 'objective' : undefined
    append(block, role)
    if (role === 'objective' && result.length === 2) {
      const glossary = sourceTheoryWords[doc.id]
      if (glossary) append({
        kind: 'table', headers: ['Mot', 'Sens'], colHeader: false, rowHeader: true, widths: [36, 64],
        rows: glossary.map(([term, definition]) => [`{c}${term}{/c}`, definition]),
      }, 'words')
    }
  }
  for (const start of sourceTheoryCuts[paper][doc.id] ?? []) {
    const previous = result[start - 1]
    if (previous) previous.theoryPageBreakAfter = true
  }
  return result
}

export function modelGrammarTheoryItems(doc: GrammaireTheoryDoc, paper: 'a4' | 'a5' = 'a4'): MathItem[] {
  const source = sourceGrammarTheoryItems(doc)
  const blocks = (role: StudyTheoryRole) => source
    .filter(item => item.studyTheoryRole === role)
    .flatMap(({ theoryBlock: block }): GrammarTheoryBlock[] => {
      if (!block) return []
      if (role === 'words' && block.kind === 'table') return [{ ...block, colHeader: true, widths: undefined }]
      if (block.kind === 'examples' && block.marker === 'puces') return [{ ...block, marker: 'trait' }]
      return [block]
    })
  const rules = blocks('rule')
  const lastRule = rules.at(-1)
  const discovery = blocks('discovery')
  const forms = lastRule?.kind === 'examples' || lastRule?.kind === 'table' || lastRule?.kind === 'tab'
    ? rules.splice(-1) : discovery.at(-1)?.kind === 'examples' ? discovery.splice(-1) : []
  const practice = falcContextualLessons[doc.id]?.practice ?? falcPractices[doc.id]
  const warning = blocks('warning')
  const extraWarning = grammarStudyWarnings[doc.id]
  if (!warning.length && extraWarning) warning.push({ kind: 'attention', text: extraWarning })
  const warningInDiscovery = doc.id === 'a4'
  const practiceStartsPage = paper === 'a5' && warningInDiscovery
  return studyLessonItems(source[0]?.grammarStudy?.title ?? doc.title, [
    { role: 'objective', blocks: blocks('objective') },
    { role: 'words', blocks: blocks('words') },
    { role: 'discovery', blocks: discovery },
    { role: 'warning', blocks: warningInDiscovery ? warning : [] },
    { role: 'rule', blocks: rules, newPage: true },
    { role: 'example', blocks: forms },
    { role: 'practice', blocks: practice ? [practice] : [], newPage: practiceStartsPage },
    { role: 'warning', blocks: warningInDiscovery ? [] : warning, newPage: true },
    { role: 'summary', blocks: blocks('summary'), newPage: !practiceStartsPage && (warningInDiscovery || !warning.length) },
  ]).map(item => ({ ...item, grammarStudy: { ...item.grammarStudy, source: true } }))
}
