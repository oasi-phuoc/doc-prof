import { readLogistiqueDomains, readSessionUser } from '@/fiches/session'
import { clearAccessPassword, readAccessPassword } from '@/fiches/password'
import { canAccessLogistiquePq, canonicalLogistiqueDomain, isLogistiquePqDomain, LOGISTIQUE_DOMAIN_OPTIONS, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { Domain } from '@/math/types'
import { ALICIA_DOMAIN } from '@/alicia/access'

/**
 * Comptes d’accès (le mot de passe détermine le rôle).
 * - admin  ← VITE_ACCESS_ADMIN  (ex. jesuisleboss)
 * - full   ← VITE_ACCESS_FULL   (ex. jebosseplus)
 * - partial← VITE_ACCESS_PARTIAL (ex. synecom)
 */
export type AccessAccount = 'admin' | 'full' | 'partial' | 'log'

/**
 * Domaines « réguliers » — ordre alphabétique par libellé.
 * (Les tests TCF CSC / TCF CFR / TCM CSC / TCM CFR / TPF / TPM sont pinés en bas de liste.)
 */
export const REGULAR_DOMAIN_OPTIONS: readonly { id: Domain; label: string }[] = [
  { id: 'acm', label: 'ACM' },
  { id: 'algèbre', label: 'Algèbre' },
  { id: 'alphabetisation', label: 'Alphabétisation' },
  { id: 'calligraphie', label: 'Calligraphie' },
  { id: 'gattegno', label: 'Gattegno' },
  { id: 'géométrie', label: 'Géométrie' },
  { id: 'grammaire', label: 'Grammaire' },
  { id: 'jeux', label: 'Grilles de cartes' },
  { id: 'logique', label: 'Logique' },
  ...LOGISTIQUE_DOMAIN_OPTIONS,
  { id: 'santé', label: 'Sciences et santé' },
  { id: 'société', label: 'Société suisse' },
  { id: 'soutien-fr', label: 'Soutien FR' },
  { id: 'vie-scolaire', label: 'Vie scolaire' },
  { id: 'vocabulaire', label: 'Vocabulaire' },
]

/**
 * Domaines de tests, affichés après les domaines réguliers.
 * Les domaines TCF précèdent les domaines TCM et les tests de placement.
 */
export const ADMIN_ONLY_DOMAIN_OPTIONS: readonly { id: Domain; label: string }[] = [
  { id: 'tcf-csc', label: 'TCF CSC' },
  { id: 'tcf-cfr', label: 'TCF CFR' },
  { id: 'tcf-b1', label: 'TCF B1' },
  { id: 'tcm-csc', label: 'TCM CSC' },
  { id: 'tcm-cfr', label: 'TCM CFR' },
  { id: 'tpf', label: 'TPF' },
  { id: 'tpm', label: 'TPM' },
]

export const ADMIN_ONLY_DOMAINS: readonly Domain[] = [ALICIA_DOMAIN, ...ADMIN_ONLY_DOMAIN_OPTIONS.map((d) => d.id)]

/** Accès TCF / TCM garanti au compte full, y compris avec une ancienne liste env. */
const FULL_TEST_DOMAINS: readonly Domain[] = ['tcf-csc', 'tcf-cfr', 'tcf-b1', 'tcm-csc', 'tcm-cfr']

/** Tous les domaines des droits d’accès, y compris les fiches historiques. */
export const ACCESS_DOMAIN_OPTIONS: readonly { id: Domain; label: string }[] = [
  { id: ALICIA_DOMAIN, label: 'Alicia' },
  ...REGULAR_DOMAIN_OPTIONS,
  ...ADMIN_ONLY_DOMAIN_OPTIONS,
]

export const ACTIVE_DOMAIN_OPTIONS = ACCESS_DOMAIN_OPTIONS.filter(({ id }) => id !== 'vocabulaire')

const REGULAR_DOMAIN_IDS: Domain[] = REGULAR_DOMAIN_OPTIONS.map((d) => d.id)
const ALL_DOMAIN_IDS: Domain[] = ACCESS_DOMAIN_OPTIONS.map((d) => d.id)

/** Alias ASCII / variantes acceptées dans les listes d’env. */
const DOMAIN_ALIASES: Readonly<Record<string, Domain>> = {
  algebre: 'algèbre',
  geometrie: 'géométrie',
  francais: 'français',
  societe: 'société',
  vie_scolaire: 'vie-scolaire',
  sante: 'santé',
  lecture: 'alphabetisation',
  alphabetization: 'alphabetisation',
  tcm_csc: 'tcm-csc',
  tcm_cfr: 'tcm-cfr',
  tpm_csc: 'tcm-csc',
  tpm_cfr: 'tcm-cfr',
  'tpm-csc': 'tcm-csc',
  'tpm-cfr': 'tcm-cfr',
  tcm: 'tpm',
  tcf: 'tpf',
  tpf_csc: 'tcf-csc',
  tpf_cfr: 'tcf-cfr',
  'tpf-csc': 'tcf-csc',
  'tpf-cfr': 'tcf-cfr',
}

const ACCESS_COOKIE = 'clairfle-fiche-access'
const ACCESS_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

/**
 * Lecture statique : Vite ne remplace `import.meta.env[key]` au build,
 * donc une variable Vercel ne serait jamais vue.
 */
function envString(key: 'VITE_ACCESS_ADMIN' | 'VITE_ACCESS_FULL' | 'VITE_ACCESS_PARTIAL', fallback: string): string {
  const raw =
    key === 'VITE_ACCESS_ADMIN'
      ? import.meta.env.VITE_ACCESS_ADMIN
      : key === 'VITE_ACCESS_FULL'
        ? import.meta.env.VITE_ACCESS_FULL
        : import.meta.env.VITE_ACCESS_PARTIAL
  return typeof raw === 'string' && raw.trim() ? raw.trim() : fallback
}

function passwordMap(): Readonly<Record<string, AccessAccount>> {
  const admin = envString('VITE_ACCESS_ADMIN', 'jesuisleboss')
  const full = envString('VITE_ACCESS_FULL', 'jebosseplus')
  const partial = envString('VITE_ACCESS_PARTIAL', 'synecom')
  return {
    [admin]: 'admin',
    [full]: 'full',
    [partial]: 'partial',
  }
}

function resolveDomainToken(raw: string): Domain | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  if (ALL_DOMAIN_IDS.includes(trimmed as Domain)) return trimmed as Domain
  const lower = trimmed.toLowerCase()
  if (ALL_DOMAIN_IDS.includes(lower as Domain)) return lower as Domain
  const aliased = canonicalLogistiqueDomain(lower) ?? DOMAIN_ALIASES[lower]
  return aliased ?? null
}

function parseDomainList(raw: string | undefined, fallback: Domain[]): Domain[] {
  if (!raw?.trim()) return [...fallback]
  const parts = raw
    .split(/[,;|]/)
    .map((part) => part.trim())
    .filter(Boolean)
  const domains: Domain[] = []
  const seen = new Set<Domain>()
  for (const part of parts) {
    const domain = resolveDomainToken(part)
    if (!domain || seen.has(domain)) continue
    seen.add(domain)
    domains.push(domain)
  }
  return domains.length > 0 ? domains : [...fallback]
}

/** Parse une liste env et la réordonne (tests pinés en bas). */
export function parseAccessDomainList(raw: string | undefined): Domain[] {
  return orderDomains(parseDomainList(raw, []))
}

/**
 * Domaines FULL / PARTIAL (`VITE_ACCESS_DOMAINS_*`, ou `ACCESS_DOMAINS_*` au build).
 * - **full** : liste configurée (défaut : domaines réguliers), plus TCF / TCM CSC et CFR.
 * - **partial** : `VITE_ACCESS_DOMAINS_PARTIAL` (défaut algèbre + géométrie).
 */
function domainsFromEnv(account: 'full' | 'partial'): Domain[] {
  if (account === 'full') {
    const fromEnv = parseDomainList(import.meta.env.VITE_ACCESS_DOMAINS_FULL, [])
    return [...new Set([...(fromEnv.length > 0 ? fromEnv : REGULAR_DOMAIN_IDS), ...FULL_TEST_DOMAINS])]
  }
  return [...new Set<Domain>(['algèbre', 'géométrie', 'alphabetisation', ...parseDomainList(import.meta.env.VITE_ACCESS_DOMAINS_PARTIAL, [])])]
}

/**
 * Admin : tous les domaines du catalogue (réguliers + tests).
 * Si `VITE_ACCESS_DOMAINS_ADMIN` est défini, on fait l’union avec le catalogue
 * pour ne pas oublier un domaine ajouté récemment (ex. alphabetisation).
 */
function adminDomainsFromEnv(): Domain[] {
  const fromEnv = parseDomainList(import.meta.env.VITE_ACCESS_DOMAINS_ADMIN, [])
  if (fromEnv.length === 0) return [...ALL_DOMAIN_IDS]
  const merged = new Set<Domain>([...ALL_DOMAIN_IDS, ...fromEnv])
  return [...merged]
}

/** Réordonne selon `ACCESS_DOMAIN_OPTIONS` (alpha + pin tests en bas). */
function orderDomains(domains: Domain[]): Domain[] {
  const allowed = new Set(domains)
  return ACCESS_DOMAIN_OPTIONS.map((d) => d.id).filter((id) => allowed.has(id))
}

export function resolveAccountFromPassword(password: string): AccessAccount | null {
  const key = password.trim()
  const known = passwordMap()
  if (Object.hasOwn(known, key)) return known[key] ?? null
  return null
}

export function readAccessAccount(): AccessAccount | null {
  if (typeof document === 'undefined') return null
  const user = readSessionUser()
  if (user) return user.account
  if (readLogistiqueDomains().length) return 'log'
  const token = readAccessPassword()
  if (token?.startsWith('cfu_') || token?.startsWith('cfl_')) return null
  for (const part of document.cookie.split(';')) {
    const trimmed = part.trim()
    if (!trimmed.startsWith(`${ACCESS_COOKIE}=`)) continue
    const value = decodeURIComponent(trimmed.slice(ACCESS_COOKIE.length + 1))
    if (value === '1' || value === 'jebosseplus' || value === 'full') return 'full'
    if (value === 'synecom' || value === 'partial') return 'partial'
    if (value === 'admin') return 'admin'
    if (value === 'log') {
      clearAccessPassword()
      clearAccessAccount()
    }
  }
  return null
}

export function writeAccessAccount(account: AccessAccount) {
  document.cookie = `${ACCESS_COOKIE}=${encodeURIComponent(account)}; path=/; max-age=${ACCESS_COOKIE_MAX_AGE}; SameSite=Lax`
}

export function clearAccessAccount() {
  document.cookie = `${ACCESS_COOKIE}=; path=/; max-age=0; SameSite=Lax`
}

export function hasAccessCookie(): boolean {
  return readAccessAccount() != null
}

/** Domaines autorisés pour le compte connecté (ordre d’affichage). */
export function domainsForAccount(account: AccessAccount | null): Domain[] {
  if (!account) return []
  const user = readSessionUser()
  const domains = user?.account === account ? (Array.isArray(user.domains) ? user.domains as Domain[] : [])
    : account === 'admin' ? adminDomainsFromEnv()
    : account === 'log' ? readLogistiqueDomains()
    : domainsFromEnv(account)
  if (account === 'log' && domains.length === 0) return []
  const permitted: Domain[] = account === 'admin' ? [...domains, ALICIA_DOMAIN] : domains.filter(domain => domain !== ALICIA_DOMAIN)
  return orderDomains(canAccessLogistiquePq(account)
    ? [...permitted, LOGISTIQUE_PQ_DOMAIN]
    : permitted.filter((domain) => !isLogistiquePqDomain(domain)))
}

export function accountCanAccessDomain(account: AccessAccount | null, domain: Domain): boolean {
  return domainsForAccount(account).includes(domain)
}
