import { isSchoolGrammar } from '@/fle/domains'
import type { Domain } from '@/math/types'

function resource<T>(load: () => Promise<T>) {
  let value: T | undefined
  let pending: Promise<void> | undefined
  function prepare() {
    return pending ??= load().then(result => { value = result }).catch(error => {
      pending = undefined
      throw error
    })
  }
  return {
    prepare,
    ready: () => value !== undefined,
    read() {
      if (value === undefined) throw new Error('Banque non préparée')
      return value
    },
  }
}

// The complete modules are loaded only here. Browser menus use the small
// indexes emitted by Vite. Node audits continue to import the sources directly.
export const logistics = resource(() => import('../logistique/approved-banks.ts?complete') as Promise<typeof import('../logistique/approved-banks')>)
export const vocabulary = resource(() => import('../francais/vocab-registry.ts?complete') as Promise<typeof import('../francais/vocab-registry')>)
export const grammar = resource(() => import('../grammaire/curriculum/registry.ts?complete') as Promise<typeof import('../grammaire/curriculum/registry')>)
export const tcf = resource(() => import('../tcf/loader.ts?complete') as Promise<typeof import('../tcf/loader')>)
export const acm = resource(() => import('../acm/catalog.ts?complete') as Promise<typeof import('../acm/catalog')>)
export const soutien = resource(() => import('../francais/soutien/phrases-data.ts?complete') as Promise<typeof import('../francais/soutien/phrases-data')>)

export function banksFor(domain: Domain): { prepare(): Promise<void>; ready(): boolean }[] {
  if (typeof window === 'undefined' || import.meta.env.DEV) return []
  switch (domain) {
    case 'fle-a1': case 'fle-a2': case 'fle-b1': case 'grammaire':
    case 'vie-scolaire':
      return [grammar, tcf]
    case 'français': return [grammar, tcf, vocabulary]
    case 'jeux': case 'vocabulaire': case 'calligraphie': return [vocabulary]
    case 'logistique-eva': case 'logistique-cfc': case 'logistique-afp': return [logistics]
    case 'santé': case 'société':
    case 'tcf-csc': case 'tcf-cfr': case 'tcf-b1': case 'tpf': return [tcf]
    // Les thèmes HarmoS de Soutien FR utilisent les banques de grammaire.
    case 'soutien-fr': return [soutien, grammar, tcf]
    case 'alphabetisation': return [soutien]
    case 'acm': return [acm]
    default: return []
  }
}

export async function prepareDomains(domains: readonly Domain[], onProgress?: (fraction: number) => void) {
  const banks = new Set(domains.flatMap(banksFor))
  let done = 0
  if (!banks.size) onProgress?.(1)
  await Promise.all([...banks].map(async bank => {
    await bank.prepare()
    onProgress?.(++done / banks.size)
  }))
}

export function prepareRecipe(value: unknown) {
  const recipe = value as { pages?: unknown; libreSnapshot?: unknown } | null
  const domains = new Set<Domain>()
  for (const section of [recipe?.pages, recipe?.libreSnapshot]) {
    if (!Array.isArray(section)) continue
    for (const page of section) {
      if (typeof page?.domain !== 'string') continue
      domains.add(page.domain === 'tcf' ? 'tpf' : page.domain)
      if (page.domain !== 'soutien-fr') continue
      const blocks = Array.isArray(page.extraBlocks) ? [page, ...page.extraBlocks] : [page]
      if (blocks.some(block => typeof block?.topic === 'string' && isSchoolGrammar(block.topic))) {
        domains.add('grammaire')
      }
    }
  }
  return prepareDomains([...domains])
}
