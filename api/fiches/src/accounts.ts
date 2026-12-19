import { isFleSection } from '../../../src/fle/domains'
import { logistiqueAccessDomains } from '../../../src/logistique/domains'

export interface AccountsDB {
 prepare(sql: string): { bind(...values: unknown[]): ReturnType<AccountsDB['prepare']>; run(): Promise<unknown>; all<T>(): Promise<{ results?: T[] }>; first<T>(): Promise<T | null> }
}
export interface AccountsEnv {
 DB: AccountsDB
 ACCESS_LOG?: string
 ACCESS_DOMAINS_LOG?: string
 ACCESS_LOG_RATE_LIMIT?: { limit(input: { key: string }): Promise<{ success: boolean }> }
}
export type PersonalUser = { id: string; givenName: string; familyName: string; email: string; account: 'partial' | 'full' | 'admin'; domains: string[]; manageStudents: boolean; createFiches: boolean }
type UserRow = { domains: string; id: string; given_name: string; family_name: string; email: string; account: PersonalUser['account']; password_hash: string; password_salt: string; verified_at: string | null; failed_logins: number; locked_until: number; manage_students: number; create_fiches: number }
type Reply = (status: number, body: unknown) => Response
const encoder = new TextEncoder()
const hex = (bytes: ArrayBuffer | Uint8Array) => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
export const random = () => hex(crypto.getRandomValues(new Uint8Array(32)))
const LOGISTIQUE_SESSION = /^cfl_[a-f0-9]{64}$/
const LOGISTIQUE_SESSION_DURATION = 12 * 60 * 60 * 1000
export const hashToken = async (token: string) => hex(await crypto.subtle.digest('SHA-256', encoder.encode(token)))
// Le changement de code invalide les jetons existants.
const hashLogistiqueToken = (token: string, secret: string) => hashToken(`${token}:${secret}`)
export function safeEqual(a: string, b: string): boolean {
 const left = encoder.encode(a)
 const right = encoder.encode(b)
 return left.byteLength === right.byteLength && crypto.subtle.timingSafeEqual(left, right)
}
export async function passwordHash(password: string, salt: string) {
 const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
 return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 100000, salt: encoder.encode(salt) }, key, 256))
}
export const profile = (r: UserRow): PersonalUser => ({ id: r.id, givenName: r.given_name, familyName: r.family_name, email: r.email, account: r.account, domains: [...new Set<string>(JSON.parse(r.domains))].filter(domain => !isFleSection(domain)), manageStudents: r.account === 'admin' || r.manage_students === 1, createFiches: r.account === 'admin' || r.create_fiches !== 0 })
const validEmail = (s: string) => s.length <= 254 && /^[a-z0-9]+(?:[.!#$%&'*+/=?^_`{|}~-][a-z0-9]+)*@admin\.vs\.ch$/i.test(s)
export const managedProfile = (r: UserRow) => ({ ...profile(r), manageStudents: r.manage_students === 1, createFiches: r.create_fiches !== 0, active: Boolean(r.verified_at) })
export const validPassword = (s: string) => s.length >= 8 && s.length <= 128 && /[A-Z]/.test(s) && /[a-z]/.test(s) && /[0-9]/.test(s) && /[^\p{L}\p{N}\s]/u.test(s)
export const accountName = (v: unknown) => typeof v === 'string' ? v.trim().replace(/\s+/g, ' ') : ''
export async function formBody(request: Request, reply: Reply): Promise<Record<string, unknown> | Response> {
 const raw = await request.text()
 if (raw.length > 4096) return reply(413, { error: 'Le formulaire est trop volumineux.' })
 try { const body = JSON.parse(raw); if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error(); return body }
 catch { return reply(400, { error: 'Le formulaire est illisible.' }) }
}

export function teacherPermissions(body: Record<string, unknown>) {
 const account = body.account
 const { manageStudents, createFiches } = body
 if (account !== undefined && account !== 'partial' && account !== 'full' && account !== 'admin') return null
 if (manageStudents !== undefined && typeof manageStudents !== 'boolean') return null
 if (createFiches !== undefined && typeof createFiches !== 'boolean') return null
 return { account, manageStudents, createFiches }
}
export async function personalUser(token: string, env: AccountsEnv): Promise<PersonalUser | null> {
 if (!/^cfu_[a-f0-9]{64}$/.test(token)) return null
 const row = await env.DB.prepare('SELECT u.* FROM users u JOIN user_sessions s ON s.user_id = u.id WHERE s.token_hash = ? AND s.expires_at > ? AND u.verified_at IS NOT NULL').bind(await hashToken(token), Date.now()).first<UserRow>()
 return row ? profile(row) : null
}

export async function logistiqueSession(token: string, env: AccountsEnv): Promise<boolean> {
 const secret = env.ACCESS_LOG?.trim()
 if (!secret || !LOGISTIQUE_SESSION.test(token)) return false
 const row = await env.DB.prepare('SELECT 1 FROM logistique_sessions WHERE token_hash = ? AND expires_at > ?')
  .bind(await hashLogistiqueToken(token, secret), Date.now()).first()
 return Boolean(row)
}

async function loginLogistique(request: Request, env: AccountsEnv, reply: Reply): Promise<Response> {
 const secret = env.ACCESS_LOG?.trim()
 const domains = logistiqueAccessDomains(env.ACCESS_DOMAINS_LOG)
 if (!secret || !domains.length || !env.ACCESS_LOG_RATE_LIMIT) {
  return reply(503, { error: 'La connexion Logistique est indisponible. Contactez l’administrateur.' })
 }

 const { success } = await env.ACCESS_LOG_RATE_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'local' })
 if (!success) return reply(429, { error: 'Trop de tentatives. Réessayez dans une minute.' })
 const body = await formBody(request, reply)
 if (body instanceof Response) return body
 const code = typeof body.code === 'string' ? body.code.trim() : ''
 if (!code || code.length > 128 || !safeEqual(code, secret)) {
  return reply(401, { error: 'Mot de passe incorrect. Vérifiez et réessayez.' })
 }

 const token = 'cfl_' + random()
 const now = Date.now()
 const expiresAt = now + LOGISTIQUE_SESSION_DURATION
 await env.DB.prepare('DELETE FROM logistique_sessions WHERE expires_at <= ?').bind(now).run()
 await env.DB.prepare('INSERT INTO logistique_sessions (token_hash, expires_at) VALUES (?, ?)')
  .bind(await hashLogistiqueToken(token, secret), expiresAt).run()
 return reply(200, { token, account: 'log', domains, expiresAt })
}

export function parsePersonalDomains(value: unknown, allowedDomains: readonly string[]): string[] | null {
 if (!Array.isArray(value)) return null
 const domains = new Set<string>()
 for (const domain of value) {
  if (typeof domain !== 'string' || !allowedDomains.includes(domain)) return null
  domains.add(domain)
 }
 return [...domains]
}

/** Appelée uniquement après le contrôle du rôle administrateur dans le routeur. */
export async function createPersonalAccount(request: Request, env: AccountsEnv, allowedDomains: readonly string[], reply: Reply): Promise<Response> {
 const body = await formBody(request, reply)
 if (body instanceof Response) return body
 const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
 const password = typeof body.password === 'string' ? body.password : ''
 const given = accountName(body.givenName), family = accountName(body.familyName)
 if (!validEmail(email)) return reply(400, { error: 'Utilisez une adresse professionnelle @admin.vs.ch.' })
 if (!given || !family || given.length > 60 || family.length > 60) return reply(400, { error: 'Saisissez le prénom et le nom (60 caractères maximum chacun).' })
 if (!validPassword(password)) return reply(400, { error: 'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.' })
 const domains = body.domains === undefined ? [] : parsePersonalDomains(body.domains, allowedDomains)
 if (!domains) return reply(400, { error: 'Choisissez des domaines du catalogue.' })
 const permissions = teacherPermissions(body)
 if (!permissions) return reply(400, { error: 'Choisissez les droits du compte enseignant.' })
 const id = crypto.randomUUID(), salt = random(), now = new Date().toISOString()
 // verified_at conserve le schéma historique : il signifie désormais « activé par l’administrateur ».
 const row = await env.DB.prepare('INSERT INTO users (id, given_name, family_name, email, password_hash, password_salt, domains, account, verified_at, created_at, manage_students, create_fiches) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING *')
  .bind(id, given, family, email, await passwordHash(password, salt), salt, JSON.stringify(domains), permissions.account ?? 'partial', now, now, Number(permissions.manageStudents ?? false), Number(permissions.createFiches ?? true)).first<UserRow>()
 if (!row) return reply(409, { error: 'Cette adresse possède déjà un compte.' })
 return reply(201, { user: managedProfile(row), message: 'Compte créé. La personne peut se connecter avec l’adresse et le mot de passe que vous lui communiquez.' })
}
// Une adresse exacte reste prioritaire. Les identifiants courts ne sont
// utilisables que s’ils désignent un seul compte, y compris pour les anciens comptes.
async function accountForLogin(db: AccountsDB, email: string) {
 const byEmail = (address: string) => db.prepare('SELECT * FROM users WHERE email = ?').bind(address).first<UserRow>()
 const exact = await byEmail(email)
 const login = email.split('@')[0]
 if (exact || !/^[a-z]{2,6}$/.test(login)) return exact

 const { results = [] } = await db.prepare('SELECT email FROM users WHERE email GLOB ?')
  .bind(login[0] + '*.*@admin.vs.ch').all<{ email: string }>()
 const prefix = (part: string) => part.replace(/[^a-z]/g, '').slice(0, 3)
 const matches = results.filter(candidate => {
  const [first, ...last] = candidate.email.split('@')[0].split('.')
  const family = prefix(last.join(''))
  return family && prefix(first) + family === login
 })
 return matches.length === 1 ? byEmail(matches[0].email) : null
}

export async function handleAccounts(request: Request, env: AccountsEnv, reply: Reply): Promise<Response> {
 const parts = new URL(request.url).pathname.split('/').filter(Boolean)
 if (parts.length !== 2) return reply(404, { error: 'Adresse inconnue.' })
 const action = parts[1]
 const token = request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') ?? ''
 if (action === 'me' && request.method === 'GET') { const user = await personalUser(token, env); return user ? reply(200, { user }) : reply(401, { error: 'Votre session a expiré. Reconnectez-vous.' }) }
 if (action === 'logout' && request.method === 'POST') {
  if (/^cfu_[a-f0-9]{64}$/.test(token)) {
   await env.DB.prepare('DELETE FROM user_sessions WHERE token_hash = ?').bind(await hashToken(token)).run()
  } else if (LOGISTIQUE_SESSION.test(token) && env.ACCESS_LOG?.trim()) {
   await env.DB.prepare('DELETE FROM logistique_sessions WHERE token_hash = ?')
    .bind(await hashLogistiqueToken(token, env.ACCESS_LOG.trim())).run()
  }
  return reply(200, { ok: true })
 }
 if (action === 'logistique' && request.method === 'POST') return loginLogistique(request, env, reply)
 if (request.method !== 'POST' || action !== 'login') return reply(404, { error: 'Adresse inconnue.' })
 const body = await formBody(request, reply)
 if (body instanceof Response) return body
 const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
 const password = typeof body.password === 'string' ? body.password : ''
 if (!validEmail(email)) return reply(400, { error: 'Utilisez votre adresse professionnelle @admin.vs.ch.' })
 if (!password || password.length > 128) return reply(401, { error: 'Identifiant ou mot de passe incorrect. Essayez avec votre adresse au format prenom.nom.' })
 const row = await accountForLogin(env.DB, email)
 if (row && row.locked_until > Date.now()) return reply(429, { error: 'Trop de tentatives. Réessayez dans quinze minutes.' })
 const hashed = await passwordHash(password, row?.password_salt ?? 'clairfle-unregistered-address')
 if (!row || !crypto.subtle.timingSafeEqual(encoder.encode(hashed), encoder.encode(row.password_hash))) {
  if (row) await env.DB.prepare('UPDATE users SET failed_logins = failed_logins + 1, locked_until = ? WHERE id = ?').bind(row.failed_logins >= 4 ? Date.now() + 15 * 60000 : 0, row.id).run()
  return reply(401, { error: 'Identifiant ou mot de passe incorrect. Essayez avec votre adresse au format prenom.nom.' })
 }
 if (!row.verified_at) return reply(403, { error: 'Ce compte n’est pas actif. Contactez l’administrateur.' })
 await env.DB.prepare('UPDATE users SET failed_logins = 0, locked_until = 0 WHERE id = ?').bind(row.id).run()
 const session = 'cfu_' + random(), expiresAt = Date.now() + 7 * 24 * 3600000
 await env.DB.prepare('DELETE FROM user_sessions WHERE expires_at <= ?').bind(Date.now()).run()
 await env.DB.prepare('INSERT INTO user_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await hashToken(session), row.id, expiresAt).run()
 return reply(200, { token: session, user: profile(row), expiresAt })
}
