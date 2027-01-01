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
export const schoolCommunication = resource(() => import('../vie-scolaire/communication.ts?complete') as Promise<typeof import('../vie-scolaire/communication')>)
export const fleGrammar = resource(() => import('../fle/grammaire/banks.ts?complete') as Promise<typeof import('../fle/grammaire/banks')>)
export const fleWorkshops = resource(() => import('../fle/fide/ateliersPersonnalises.ts?complete') as Promise<typeof import('../fle/fide/ateliersPersonnalises')>)
export const fleWritten = resource(() => import('../fle/ecrits.ts?complete') as Promise<typeof import('../fle/ecrits')>)
export const fleAssignments = resource(() => import('../fle/documents/sujets.ts?complete') as Promise<typeof import('../fle/documents/sujets')>)
export const fleReadings = {
  'fle-a1': resource(() => import('../fle/documents/lectures/catalogue-a1')),
  'fle-a2': resource(() => import('../fle/documents/lectures/catalogue-a2')),
  'fle-b1': resource(() => import('../fle/documents/lectures/catalogue-b1')),
}
export const fleListening = {
  'fle-a1': resource(() => import('../fle/co/banque-a1')),
  'fle-a2': resource(() => import('../fle/co/banque-a2')),
  'fle-b1': resource(() => import('../fle/co/banque-b1')),
}
export const logistics = resource(() => import('../logistique/approved-banks.ts?complete') as Promise<typeof import('../logistique/approved-banks')>)
export const vocabulary = resource(() => import('../francais/vocab-registry.ts?complete') as Promise<typeof import('../francais/vocab-registry')>)
export const grammar = resource(() => import('../grammaire/curriculum/registry.ts?complete') as Promise<typeof import('../grammaire/curriculum/registry')>)
export const tcf = resource(() => import('../tcf/loader.ts?complete') as Promise<typeof import('../tcf/loader')>)
export const acm = resource(() => import('../acm/catalog.ts?complete') as Promise<typeof import('../acm/catalog')>)
export const soutien = resource(() => import('../francais/soutien/phrases-data.ts?complete') as Promise<typeof import('../francais/soutien/phrases-data')>)

export function banksFor(domain: Domain): { prepare(): Promise<void>; ready(): boolean }[] {
  if (typeof window === 'undefined' || !import.meta.env.PROD) return []
  switch (domain) {
    case 'fle-a1': case 'fle-a2': case 'fle-b1': return [grammar, tcf, schoolCommunication, fleGrammar, fleWritten, fleWorkshops, fleAssignments, fleReadings[domain], fleListening[domain]]
    case 'grammaire': return [grammar, tcf]
    case 'vie-scolaire': return [grammar, tcf, schoolCommunication]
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

function collectDomains(value: unknown, domains: Set<Domain>) {
  const recipe = value as { pages?: unknown; libreSnapshot?: unknown } | null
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
}

export function prepareRecipes(values: readonly unknown[], purpose: 'open' | 'list') {
  const domains = new Set<Domain>()
  for (const value of values) collectDomains(value, domains)
  // Seule la validation des révisions logistiques consulte une banque complète.
  // Les autres fiches sont vérifiées avec les index et les questions enregistrées.
  if (purpose === 'list') {
    return [...domains].some(domain => banksFor(domain).includes(logistics))
      ? logistics.prepare() : Promise.resolve()
  }
  return prepareDomains([...domains])
}

export function prepareRecipe(value: unknown) {
  return prepareRecipes([value], 'open')
}
