import { readAccessPassword, accessSessionId } from '@/fiches/password'
import { resolveCompetitionApiBase } from '../competition/config'
import type { RoomCapability } from '../competition/client'

// The teacher may resume the last Figaro room in the creating tab. Keep
// this grant separate from the historical /interactif/salle/<code> route.
const key = 'clairfle.figaro.console.v1'
const lifetime = 2 * 60 * 60 * 1000
const service = () => resolveCompetitionApiBase(import.meta.env.VITE_COMPETITION_API_URL, import.meta.env.VITE_FICHES_API_URL)
export type ConsoleGrant = Pick<RoomCapability, 'code' | 'token'> & { role: 'host'; expires: number; session: string }

export function rememberConsole(scope: string, access: RoomCapability) {
  try {
    const session = accessSessionId(true)
    if (!session || access.role !== 'host' || !readAccessPassword()) return false
    const data = { scope, session, api: service(), expires: Date.now() + lifetime, code: access.code, token: access.token }
    sessionStorage.setItem(key, JSON.stringify(data))
    return true
  } catch { return false }
}

export function readConsole(scope: string): ConsoleGrant | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (!data || !scope || !readAccessPassword() || !data.session || data.session !== accessSessionId() ||
      data.scope !== scope || data.api !== service() || !Number.isSafeInteger(data.expires) ||
      data.expires <= Date.now() || data.expires > Date.now() + lifetime ||
      typeof data.code !== 'string' || !/^\d{6}$/.test(data.code) ||
      typeof data.token !== 'string' || !/^[0-9a-f]{64}$/.test(data.token)) return null
    return { role: 'host', code: data.code, token: data.token, expires: data.expires, session: data.session }
  } catch { return null }
}

export function forgetConsole(scope: string, code: string) {
  try {
    if (readConsole(scope)?.code === code) sessionStorage.removeItem(key)
  } catch { /* Private browsing may prevent writes. */ }
}
