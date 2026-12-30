import type { AccessAccount } from '@/access'
import { rememberFicheAuthor } from '@/fiches/author'
import { clearAccessPassword, readAccessPassword, rememberAccessPassword } from '@/fiches/password'
import { LOGISTIQUE_DOMAIN_OPTIONS } from '@/logistique/domains'
import type { Domain } from '@/math/types'

export type SessionUser = { id: string; givenName: string; familyName: string; email: string; account: AccessAccount; domains: string[]; manageStudents?: boolean; createFiches?: boolean }
const PROFILE_KEY = 'clairfle-personal-session'
const LOGISTIQUE_PROFILE_KEY = 'clairfle-logistique-session'
const LOGISTIQUE_SESSION = /^cfl_[a-f0-9]{64}$/
const LOGISTIQUE_DOMAINS = new Set<string>(LOGISTIQUE_DOMAIN_OPTIONS.map(({ id }) => id))

function isLogistiqueDomains(domains: unknown): domains is Domain[] {
 return Array.isArray(domains) && domains.length > 0 && domains.every(d => typeof d === 'string' && LOGISTIQUE_DOMAINS.has(d))
}

export function readLogistiqueDomains(): Domain[] {
 try {
  const stored = JSON.parse(localStorage.getItem(LOGISTIQUE_PROFILE_KEY) || 'null')
  if (!LOGISTIQUE_SESSION.test(readAccessPassword() ?? '') || typeof stored?.expiresAt !== 'number' || stored.expiresAt <= Date.now()) return []
  return isLogistiqueDomains(stored.domains) ? stored.domains : []
 } catch { return [] }
}

// A logistics code grants a session, not an identifiable personal account.
// Keep its games separate without using the bearer token as an identifier.
function newGameProfile() {
 return Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('')
}

export function logisticsGameProfile(): string | null {
 if (!readLogistiqueDomains().length) return null
 try {
  const stored = JSON.parse(localStorage.getItem(LOGISTIQUE_PROFILE_KEY) || 'null')
  // Existing sessions have no profile ID. A fresh login always uses a new one.
  return typeof stored.gameProfile === 'string' && /^[a-f0-9]{32}$/.test(stored.gameProfile)
   ? stored.gameProfile : 'legacy-' + stored.expiresAt
 } catch { return null }
}

export function readSessionUser(): SessionUser | null {
 try {
  const stored = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null')
  if (!stored || !readAccessPassword()?.startsWith('cfu_') || stored.expiresAt <= Date.now()) return null
  return stored.user && typeof stored.user.id === 'string' && typeof stored.user.givenName === 'string' && typeof stored.user.familyName === 'string' && typeof stored.user.email === 'string' && ['partial','full','admin'].includes(stored.user.account) ? stored.user : null
 } catch { return null }
}
export function clearSessionUser() {
 try {
  localStorage.removeItem(PROFILE_KEY)
  localStorage.removeItem(LOGISTIQUE_PROFILE_KEY)
 } catch { /* Stockage désactivé. */ }
}

export async function refreshSessionUser(): Promise<SessionUser | null> {
 const token = readAccessPassword()
 const existing = readSessionUser()
 if (!existing || !token) return existing
 const base = import.meta.env.VITE_FICHES_API_URL?.trim().replace(/\/+$/, '')
 if (!base) return existing
 const reply = await fetch(`${base}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15000) })
 if (readAccessPassword() !== token) return null
 if (reply.status === 401) { clearSessionUser(); clearAccessPassword(); return null }
 if (!reply.ok) return existing
 const { user } = await reply.json() as { user: SessionUser }
 const stored = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null')
 if (stored?.user?.id !== user.id || readAccessPassword() !== token) return null
 localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...stored, user }))
 return user
}
export async function accountRequest(action: string, body?: unknown): Promise<Record<string, unknown>> {
 const base = import.meta.env.VITE_FICHES_API_URL?.trim().replace(/\/+$/, '')
 if (!base) throw Error('La gestion des comptes n’est pas encore configurée sur ce site.')
 let response: Response
 try { response = await fetch(`${base}/auth/${action}`, { method: 'POST', signal: AbortSignal.timeout(20000), headers: { 'Content-Type': 'application/json', ...(action === 'logout' && readAccessPassword() ? { Authorization: `Bearer ${readAccessPassword()}` } : {}) }, body: JSON.stringify(body ?? {}) }) }
 catch { throw Error('La connexion au serveur est indisponible. Réessayez plus tard.') }
 if (response.status === 404) throw Error(action === 'logistique' ? 'La connexion Logistique est indisponible.' : 'Les comptes personnels doivent encore être activés sur le serveur.')
 const data = await response.json().catch(() => ({}))
 if (!response.ok) throw Error(typeof data.error === 'string' ? data.error : 'La demande n’a pas abouti.')
 return data
}
export async function loginPersonal(email: string, password: string): Promise<SessionUser> {
 const data = await accountRequest('login', { email, password })
 if (typeof data.token !== 'string' || !data.token.startsWith('cfu_') || typeof data.expiresAt !== 'number') throw Error('La session reçue est invalide.')
 const user = data.user as SessionUser
 if (!user?.id || !user.givenName || !user.familyName || !['partial','full','admin'].includes(user.account)) throw Error('Le profil reçu est invalide.')
 clearSessionUser()
 rememberAccessPassword(data.token)
 localStorage.setItem(PROFILE_KEY, JSON.stringify({ user, expiresAt: data.expiresAt }))
 rememberFicheAuthor(`${user.givenName} ${user.familyName}`)
 return user
}
export async function loginLogistique(code: string): Promise<void> {
 const data = await accountRequest('logistique', { code })
 if (data.account !== 'log' || typeof data.token !== 'string' || !LOGISTIQUE_SESSION.test(data.token)
  || typeof data.expiresAt !== 'number' || data.expiresAt <= Date.now() || !isLogistiqueDomains(data.domains)) {
  throw Error('La session Logistique reçue est invalide.')
 }
 clearSessionUser()
 localStorage.setItem(LOGISTIQUE_PROFILE_KEY, JSON.stringify({ domains: data.domains, expiresAt: data.expiresAt, gameProfile: newGameProfile() }))
 rememberAccessPassword(data.token)
}

export function logoutPersonal() {
 const token = readAccessPassword()
 if (token?.startsWith('cfu_') || LOGISTIQUE_SESSION.test(token ?? '')) void accountRequest('logout').catch(() => undefined)
 clearSessionUser(); clearAccessPassword()
}
