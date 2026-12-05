import type { MathItem } from '@/math/types'

export type StudyTheoryRole = 'objective' | 'recall' | 'discovery' | 'rule' | 'words' | 'example' | 'practice' | 'warning' | 'summary'

const roleByLabel = new Map<string, StudyTheoryRole>([
  ['Je me souviens', 'recall'],
  ['Je regarde', 'discovery'],
  ['Je découvre', 'discovery'],
  ['Je comprends', 'rule'],
  ['J’explique', 'rule'],
  ['Mots', 'words'],
  ['Je regarde l’exemple', 'example'],
  ['Je forme', 'example'],
  ['J’utilise', 'practice'],
  ['Je retiens', 'summary'],
  ['Attention', 'warning'],
])

export function theoryStudyTitle(text: string): string {
  return text.replace(/^Théorie(?: [IVX]+)?\s*[—–-]\s*/iu, '')
    .replace(/ · (?:Un exemple(?: pas à pas)?|\d+ à \d+)$/u, '')
}

export function genericStudyLabel(label: string): boolean {
  return roleByLabel.has(label) || label === 'J’essaie'
}

export function theoryStudyRole(item: MathItem, preceding?: StudyTheoryRole): StudyTheoryRole {
  if (item.studyTheoryRole) return item.studyTheoryRole
  if (item.grammarTheoryPart === 'discovery' || item.grammarTheoryPart === 'rule') return item.grammarTheoryPart
  const block = item.theoryBlock
  if (!block) return 'discovery'
  switch (block.kind) {
    case 'section': return { regarder: 'discovery', expliquer: 'rule', retenir: 'summary' }[block.role] as StudyTheoryRole
    case 'practice': return 'practice'
    case 'attention': return 'warning'
    case 'notice': return block.tone === 'attention' ? 'warning' : 'rule'
    case 'note': return /^attention\b/iu.test(block.text ?? '') ? 'warning' : 'rule'
    case 'examples': return roleByLabel.get(block.label ?? '') ?? 'rule'
    case 'table': return /^(?:mot|terme|sigle)s?$/iu.test(block.headers[0] ?? '') ? 'words' : 'rule'
    case 'image':
    case 'image-row': return preceding === 'rule' || preceding === 'example' ? 'rule' : 'discovery'
    default: return 'rule'
  }
}
