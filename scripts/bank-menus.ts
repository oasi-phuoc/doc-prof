import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import type { Plugin } from 'vite'

type WordIndex = { id: string; label: string; imageSrc?: string }
type TopicIndex = { id: string; subgroups: { words: WordIndex[] }[] }

const menus = new Map([
  ['grammaire/curriculum/registry', 'grammar'],
  ['francais/vocab-registry', 'vocabulary'],
  ['logistique/approved-banks', 'logistics'],
  ['tcf/loader', 'tcf'],
  ['acm/catalog', 'acm'],
  ['vie-scolaire/communication', 'school-communication'],
  ['fle/grammaire/banks', 'fle-grammar'],
  ['fle/ecrits', 'fle-written'],
  ['fle/fide/ateliersPersonnalises', 'fle-workshops'],
  ['fle/documents/sujets', 'fle-assignments'],
  ['fle/documents/lectures/catalogue', 'fle-readings'],
  ['fle/co/banque', 'fle-listening'],
  ['francais/soutien/phrases-data', 'soutien'],
])

// Build the same indexes the editorial checks use, without shipping the
// questions in the initial bundle. Imports with ?complete retain the source.
export function bankMenus(root: string): Plugin {
  const require = createRequire(import.meta.url)
  const { load } = require(root + '/scripts/gattegno-loader.cjs')
  return {
    name: 'clairfle-bank-menus',
    enforce: 'pre',
    apply: 'build',
    resolveId(id) {
      if (id === 'virtual:fle-revisions' || id === 'virtual:vocabulary-menu' || id === 'virtual:shared-extracts' || id === 'virtual:grammar-menu' || id === 'virtual:acm-menu') return '\0' + id
    },
    load(id) {
      if (id === root + '/src/fle/voix-provisoires.json') {
        // Les empreintes, modèles et statuts de remplacement ne sont utiles
        // qu’aux contrôles éditoriaux. Le navigateur garde les données de lecture.
        const { clips } = JSON.parse(readFileSync(id, 'utf8')) as { clips: { kind:string; id:string; src:string }[] }
        return JSON.stringify({ clips: clips.map(clip => {
          const { kind, id, src } = clip
          return kind === 'mot' || kind === 'titre' ? { kind, id, src } : clip
        }) }, ['clips', 'kind', 'id', 'src', 'units', 'label', 'code', 'genre'])
      }
      for (const [file, menu] of menus) {
        if (id === root + '/src/' + file + '.ts') return `export * from '@/banks/${menu}'`
      }
      if (id === '\0virtual:fle-revisions') {
        const { situationBanks } = load(root + '/src/fle/grammaire/banks')
        const revisions = Array.from(situationBanks, ([unit, bank]: [string, { revision: number }]) => [unit, bank.revision])
        return `export default new Map(${JSON.stringify(revisions)})`
      }
      if (id === '\0virtual:vocabulary-menu') {
        const source = load(root + '/src/francais/vocab-registry') as {
          VOCAB_TOPIC_META: TopicIndex[]; VOCAB_TOPIC_BANKS: TopicIndex[]
        }
        const ids = source.VOCAB_TOPIC_BANKS.map(topic => topic.id)
        const topics = source.VOCAB_TOPIC_META.map(topic => ({
          ...topic,
          subgroups: topic.subgroups.map(group => ({
            ...group, words: group.words.map(({ id, label, imageSrc }) => ({ id, label, imageSrc })),
          })),
        }))
        return `export const topics=${JSON.stringify(topics)},ids=${JSON.stringify(ids)}`
      }
      if (id === '\0virtual:shared-extracts') {
        // These specific documents also supply the grammar and health menus.
        const { editoListeningSources } = load(root + '/src/tcf/edito-listening')
        const { tcfExerciseById } = load(root + '/src/tcf/loader')
        const extracts = editoListeningSources.map((entry: { exercise: unknown }) => entry.exercise)
        extracts.push(tcfExerciseById('tcf-a1-tpa-pe-3'))
        return `export default ${JSON.stringify(extracts)}`
      }
      if (id !== '\0virtual:grammar-menu' && id !== '\0virtual:acm-menu') return
      if (id.endsWith('acm-menu')) {
        const acm = load(root + '/src/acm/catalog')
        return `export const types=${JSON.stringify(acm.ACM_EXERCISE_TYPES)},topics=${JSON.stringify(acm.ACM_TOPICS)}`
      }
      const registry = load(root + '/src/grammaire/curriculum/registry')
      const rows = registry.GRAMMAR_ACTIVE_BANKS.map(({ units, ...bank }: { units: { kind: string; contract?: string }[] }) => ({
        ...bank, count: units.length, openScenario: units.every(u => u.kind === 'scenario' && u.contract === 'open'),
      }))
      return `export const rows=${JSON.stringify(rows)},types=${JSON.stringify(registry.GRAMMAR_NEW_PILOT_TYPES)}`
    },
  }
}
