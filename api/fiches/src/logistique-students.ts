import { accountName, formBody, hashToken, passwordHash, random, safeEqual, validPassword } from './accounts'
import type { OnlineStudent } from '../../../src/logistique-online/model'

export type OnlineReply = (status: number, body: unknown) => Response
interface OnlineStatement {
  bind(...values: unknown[]): OnlineStatement
  all<T>(): Promise<{ results?: T[] }>
  first<T>(): Promise<T | null>
  run(): Promise<unknown>
}
export interface OnlineDB { prepare(sql: string): OnlineStatement }
export type StudentEnv = { DB: OnlineDB; LOGISTIQUE_STUDENT_RATE_LIMIT?: { limit(input: { key: string }): Promise<{ success: boolean }> } }
type StudentRow = {
  id: string; username: string; given_name: string; family_name: string; active: number
  password_hash: string; password_salt: string; locked_until: number; credential_version: number
}
const usernamePattern = /^[a-z0-9][a-z0-9._-]{2,39}$/
const tokenPattern = /^cfs_[a-f0-9]{64}$/
const studentTokenDuration = 12 * 3600000
const lockDuration = 15 * 60000
const publicFields = 'id, username, given_name, family_name, active'
const readUsername = (value: unknown) => typeof value === 'string' ? value.trim().toLowerCase() : ''
const publicStudent = (row: StudentRow): OnlineStudent => ({
  id: row.id, username: row.username, givenName: row.given_name, familyName: row.family_name, active: row.active === 1,
})

export async function currentStudent(token: string, db: OnlineDB): Promise<OnlineStudent | null> {
  if (!tokenPattern.test(token)) return null
  const row = await db.prepare(`SELECT u.id, u.username, u.given_name, u.family_name, u.active
    FROM logistique_student_sessions s JOIN logistique_students u ON u.id = s.student_id
    WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1 AND s.credential_version = u.credential_version`)
    .bind(await hashToken(token), Date.now()).first<StudentRow>()
  return row ? publicStudent(row) : null
}

export async function studentAuth(request: Request, action: string, token: string, env: StudentEnv, reply: OnlineReply) {
  if (request.method !== 'POST') return reply(405, { error: 'Méthode refusée.' })
  if (action === 'deconnexion') {
    if (tokenPattern.test(token)) await env.DB.prepare('DELETE FROM logistique_student_sessions WHERE token_hash = ?').bind(await hashToken(token)).run()
    return reply(200, { ok: true })
  }
  if (env.LOGISTIQUE_STUDENT_RATE_LIMIT) {
    const { success } = await env.LOGISTIQUE_STUDENT_RATE_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'local' })
    if (!success) return reply(429, { error: 'Trop de tentatives. Réessayez dans une minute.' })
  }
  const body = await formBody(request, reply)
  if (body instanceof Response) return body
  const username = readUsername(body.username)
  const password = typeof body.password === 'string' ? body.password : ''
  const unauthorized = () => reply(401, { error: 'Identifiant ou mot de passe incorrect.' })
  if (!usernamePattern.test(username) || !password || password.length > 128) return unauthorized()
  const row = await env.DB.prepare('SELECT * FROM logistique_students WHERE username = ?').bind(username).first<StudentRow>()
  const now = Date.now()
  const hashed = await passwordHash(password, row?.password_salt ?? 'clairfle-unregistered-student')
  if (row && row.locked_until > now) return reply(429, { error: 'Trop de tentatives. Réessayez dans quinze minutes.' })
  if (!row || !row.active || !safeEqual(hashed, row.password_hash)) {
    if (row?.active) await env.DB.prepare(`UPDATE logistique_students SET
      failed_logins = CASE WHEN locked_until > 0 AND locked_until <= ? THEN 1 ELSE failed_logins + 1 END,
      locked_until = CASE WHEN locked_until > ? THEN locked_until WHEN locked_until = 0 AND failed_logins >= 4 THEN ? ELSE 0 END
      WHERE id = ? AND credential_version = ?`).bind(now, now, now + lockDuration, row.id, row.credential_version).run()
    return unauthorized()
  }
  const loggedIn = await env.DB.prepare(`UPDATE logistique_students SET failed_logins = 0, locked_until = 0
    WHERE id = ? AND credential_version = ? AND active = 1 AND locked_until <= ? RETURNING id`)
    .bind(row.id, row.credential_version, now).first()
  if (!loggedIn) return unauthorized()
  const session = `cfs_${random()}`
  await env.DB.prepare('DELETE FROM logistique_student_sessions WHERE expires_at <= ?').bind(now).run()
  await env.DB.prepare('INSERT INTO logistique_student_sessions (token_hash, student_id, expires_at, credential_version) VALUES (?, ?, ?, ?)')
    .bind(await hashToken(session), row.id, now + studentTokenDuration, row.credential_version).run()
  return reply(200, { token: session })
}

export async function manageOnlineStudents(request: Request, id: string | undefined, db: OnlineDB, reply: OnlineReply) {
  if (!id && request.method === 'GET') {
    const { results } = await db.prepare(`SELECT ${publicFields} FROM logistique_students ORDER BY family_name, given_name, username`).all<StudentRow>()
    return reply(200, { students: (results ?? []).map(publicStudent) })
  }
  if ((!id && request.method !== 'POST') || (id && request.method !== 'PUT')) return reply(405, { error: 'Méthode refusée.' })
  const body = await formBody(request, reply)
  if (body instanceof Response) return body
  const password = typeof body.password === 'string' ? body.password : ''
  if ((!id || password) && !validPassword(password)) return reply(400, { error: 'Choisissez un mot de passe de 8 caractères minimum, avec une majuscule, une minuscule, un chiffre et un symbole.' })
  const salt = password ? random() : null
  const hash = salt ? await passwordHash(password, salt) : null
  if (id) {
    if (typeof body.active !== 'boolean' && !password) return reply(400, { error: 'Choisissez une modification.' })
    const active = typeof body.active === 'boolean' ? Number(body.active) : null
    const row = await db.prepare(`UPDATE logistique_students SET active = COALESCE(?, active),
      password_salt = COALESCE(?, password_salt), password_hash = COALESCE(?, password_hash),
      credential_version = credential_version + 1, failed_logins = 0, locked_until = 0
      WHERE id = ? RETURNING ${publicFields}`).bind(active, salt, hash, id).first<StudentRow>()
    return row ? reply(200, { student: publicStudent(row) }) : reply(404, { error: 'Compte élève introuvable.' })
  }
  const username = readUsername(body.username)
  const given = accountName(body.givenName), family = accountName(body.familyName)
  if (!usernamePattern.test(username)) return reply(400, { error: 'Utilisez 3 à 40 caractères pour l’identifiant. Les lettres sans accent, les chiffres, le point, le tiret et le tiret bas sont acceptés.' })
  if (!given || !family || given.length > 60 || family.length > 60) return reply(400, { error: 'Renseignez le prénom et le nom (60 caractères maximum chacun).' })
  const row = await db.prepare(`INSERT INTO logistique_students (id, username, given_name, family_name, password_salt, password_hash)
    VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(username) DO NOTHING RETURNING ${publicFields}`)
    .bind(crypto.randomUUID(), username, given, family, salt, hash).first<StudentRow>()
  return row ? reply(201, { student: publicStudent(row) }) : reply(409, { error: 'Cet identifiant est déjà utilisé.' })
}
