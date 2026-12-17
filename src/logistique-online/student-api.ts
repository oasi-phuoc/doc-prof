import { clearAccessAccount } from '@/access'
import { logoutPersonal } from '@/fiches/session'
import { onlineLogistiquePath } from './model'

const storageKey = 'clairfle-logistique-student'

export function readStudentToken() {
  try { return sessionStorage.getItem(storageKey) }
  catch { return null }
}

export function storeStudentToken(token: string | null) {
  if (token) sessionStorage.setItem(storageKey, token)
  else sessionStorage.removeItem(storageKey)
}

export async function studentRequest<T>(path: string, body?: unknown, keepalive = false): Promise<T> {
  const base = import.meta.env.VITE_FICHES_API_URL?.trim().replace(/\/+$/, '')
  if (!base) throw Error('Le serveur des évaluations est indisponible.')
  const token = readStudentToken()
  const response = await fetch(`${base}${onlineLogistiquePath}${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: keepalive ? undefined : AbortSignal.timeout(15_000),
    keepalive,
  })
  const data = await response.json().catch(() => ({}))
  if (response.status === 401 && token && readStudentToken() === token) storeStudentToken(null)
  if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : 'La demande n’a pas abouti.')
  return data
}

export async function loginStudent(username: string, password: string) {
  const { token } = await studentRequest<{ token: string }>('/connexion', { username, password })
  if (!/^cfs_[a-f0-9]{64}$/.test(token)) throw Error('La session reçue est invalide.')
  logoutPersonal()
  clearAccessAccount()
  storeStudentToken(token)
}
