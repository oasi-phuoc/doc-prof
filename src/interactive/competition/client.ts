import { ROOM_FEATURE } from '../figaro/policy'
import type { ProgrammeQuiz } from '../figaro/room'
import type { CompetitionQuiz, CompetitionSettings, RoomView } from './core'
import type { ShapeId } from '../domain/palette'
import type { CompetitionAvatar } from './avatars'
import { resolveCompetitionApiBase } from './config'
import { readTeacherAccess, saveTeacherAccess, forgetTeacherAccess, type TeacherAccess } from './teacher-access'
import { FRACTION_FIGURE_FEATURE } from '../domain/fraction-figure'

export type RoomCapability = { code: string; token: string; role: 'host' | 'player'; playerId?: string; returnTo?: string }
type RoomReply = { code: string; token: string; playerId?: string; view: RoomView; teacherAccess?: TeacherAccess }
function base() {
  return resolveCompetitionApiBase(import.meta.env.VITE_COMPETITION_API_URL, import.meta.env.VITE_FICHES_API_URL)
}
export const savedTeacherAccess = () => readTeacherAccess(base())
export { forgetTeacherAccess }
export class RoomConnectionError extends Error {}
class CompetitionHttpError extends Error {
  readonly status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}
export const competitionOnlineConfigured = () => !!base()
export async function competitionAvailable(signal: AbortSignal): Promise<boolean> {
  if (!base()) return false
  try { const response = await fetch(`${base()}/status`, { signal, credentials: 'omit', cache: 'no-store' }); const data = await response.json(); return response.ok && data?.available === true } catch { return false }
}
async function request(path: string, token?: string, data?: unknown, signal?: AbortSignal): Promise<RoomReply> {
  if (!base()) throw new Error('Les salles en ligne ne sont pas encore activées sur ce site. Le défi local reste disponible.')
  let response: Response
  const timeout = AbortSignal.timeout(data === undefined ? 8000 : 20000)
  try { response = await fetch(`${base()}${path}`, { method: data === undefined ? 'GET' : 'POST', credentials: 'omit', cache: 'no-store',
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(data === undefined ? {} : { 'Content-Type': 'application/json' }) }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) }) }
  catch (error) { if (signal?.aborted) throw error; throw new RoomConnectionError('Connexion interrompue. La salle se reconnecte automatiquement.') }
  const body: unknown = await response.json().catch(() => null)
  if (data === undefined && (timeout.aborted || response.status >= 500)) throw new RoomConnectionError('La salle ne répond plus. Nouvelle tentative automatique.')
  if (!response.ok || !body || typeof body !== 'object' || !('view' in body)) throw new CompetitionHttpError(response.status, body && typeof body === 'object' && 'error' in body && typeof body.error === 'string' ? body.error : 'La salle est momentanément indisponible.')
  return body as RoomReply
}
export const readRoom = (access: RoomCapability, signal?: AbortSignal) => request(`/rooms/${access.code}`, access.token, undefined, signal)
export const roomCommand = (access: RoomCapability, action: string, playerId?: string, expected?: { index: number; phase: string }) => request(`/rooms/${access.code}/host`, access.token, { action, ...(playerId ? { playerId } : {}), ...expected })
export const answerRoom = (access: RoomCapability, questionId: string, choiceId: string) => request(`/rooms/${access.code}/answer`, access.token, { questionId, choiceId })
export const joinRoom = (code: string, avatarId: CompetitionAvatar) => request(`/rooms/${code}/join`, undefined, { avatarId })
export async function createRoom(quiz: CompetitionQuiz, settings: CompetitionSettings, colors: string[], shapes: ShapeId[], teacherKey: string) {
  try {
    if (quiz.items.some(item => item.question.fractionFigure)) {
      let supported = false
      try {
        const response = await fetch(`${base()}/status`, { credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(8000) })
        const status = await response.json()
        supported = response.ok && status?.available === true && Array.isArray(status.features) && status.features.includes(FRACTION_FIGURE_FEATURE)
      } catch { throw new Error('Impossible de vérifier les figures de la salle. Réessayez avec une connexion.') }
      if (!supported) throw new Error('Le serveur des salles doit être mis à jour pour les fractions illustrées. Les modes Classe, Solo, duel et défi local sont disponibles.')
    }
    const reply = await request('/rooms', teacherKey, { quiz, settings, colors, shapes })
    saveTeacherAccess(base(), reply.teacherAccess)
    return reply
  } catch (error) {
    if (error instanceof CompetitionHttpError && error.status === 401) forgetTeacherAccess()
    throw error
  }
}
const capabilityKey = (role: RoomCapability['role'], code: string) => `clairfle.competition.${role}.${code}`
export function saveRoomCapability(value: RoomCapability) { try { sessionStorage.setItem(capabilityKey(value.role, value.code), JSON.stringify(value)) } catch { /* The current page can still use its capability. */ } }
export function readRoomCapability(role: RoomCapability['role'], code: string): RoomCapability | null {
  try { const value = JSON.parse(sessionStorage.getItem(capabilityKey(role, code)) ?? 'null'); return value && value.returnTo !== '/interactif/figaro' && value.role === role && value.code === code && /^[0-9a-f]{64}$/.test(value.token) ? value : null } catch { return null }
}

// Never send the worksheet credential to the historical fallback, an
// alternate competition provider or a redirected host.
function sameFicheService() {
  const configured = import.meta.env.VITE_FICHES_API_URL?.trim().replace(/\/+$/, '')
  return Boolean(configured && base() === configured + '/competition')
}

export async function programmeRoomsAvailable(signal: AbortSignal) {
  if (!sameFicheService()) return false
  try {
    const response = await fetch(base() + '/status', {
      redirect: 'error', credentials: 'omit', cache: 'no-store',
      signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]),
    })
    const data = await response.json()
    return response.ok && data?.available === true && Array.isArray(data.features) && data.features.includes(ROOM_FEATURE)
  } catch { return false }
}

export async function createProgrammeRoom(quiz: CompetitionQuiz, settings: CompetitionSettings, programme: ProgrammeQuiz,
  teacherKey: string, account: string, palette?: { colors: string[]; shapes: ShapeId[] }): Promise<RoomReply> {
  if (!sameFicheService() || !teacherKey.trim() || !account) throw Error('Accès enseignant indisponible.')
  let response: Response
  try {
    response = await fetch(base() + '/rooms/figaro', {
      method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15000),
      headers: { Authorization: 'Bearer ' + teacherKey.trim(), 'Content-Type': 'application/json', 'X-Clairfle-Account': account },
      body: JSON.stringify({ quiz: { ...quiz, id: 'classroom' }, programme, settings,
        colors: palette?.colors, shapes: palette?.shapes }),
    })
  } catch { throw Error('Connexion interrompue. Le quiz reste disponible au tableau.') }
  const reply = await response.json().catch(() => null)
  if (!response.ok || typeof reply?.code !== 'string' || !/^\d{6}$/.test(reply.code) ||
    typeof reply.token !== 'string' || !/^[0-9a-f]{64}$/.test(reply.token)) {
    throw Error(typeof reply?.error === 'string' ? reply.error : 'Salle indisponible. Vérifie la connexion et la clé enseignant.')
  }
  return reply
}
