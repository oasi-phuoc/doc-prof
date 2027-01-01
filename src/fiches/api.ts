import { prepareRecipes } from '@/banks/load'
import { FICHE_BODY_MAX_CHARS } from '@/fiches/libre-metadata'
import { clearAccessPassword, readAccessPassword, rememberAccessPassword } from '@/fiches/password'
import { inspectFicheRecipe, migrateDomainToken, type FicheRecipe, type SavedFiche } from '@/fiches/recipe'
import type { Domain } from '@/math/types'
import { readAccessAccount, resolveAccountFromPassword } from '@/access'
import { readSessionUser } from '@/fiches/session'
import { canAccessLogistiquePq, isLogistiquePqDomain } from '@/logistique/domains'
import { ficheUsesLogistiquePq } from '@/logistique-pq/access'
import { ALICIA_DOMAIN, canAccessAlicia, ficheUsesAlicia } from '@/alicia/access'
import { fullDomainAllowed, fullRecipeAllowed } from '@/fiches/full-access'

export class FichesApiError extends Error {
  readonly code: 'config' | 'password' | 'unauthorized' | 'logistique-session' | 'forbidden' | 'network' | 'validation' | 'missing'

  constructor(
    code: FichesApiError['code'],
    message: string,
  ) {
    super(message)
    this.code = code
  }
}

export function isFicheSessionError(error: unknown): boolean {
  return error instanceof FichesApiError && ['password', 'unauthorized', 'logistique-session'].includes(error.code)
}

function apiBase(): string {
  const raw = import.meta.env.VITE_FICHES_API_URL
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : ''
}

export function fichesApiConfigured(): boolean {
  return apiBase().length > 0
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export type LibraryFiche = SavedFiche | (Omit<SavedFiche, 'recipe'> & { recipe: null })

function parseLibraryFiche(value: unknown): LibraryFiche | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || typeof value.name !== 'string') return null
  if (typeof value.createdAt !== 'string' || typeof value.updatedAt !== 'string') return null
  if (!Array.isArray(value.domains)) return null
  const recipe = inspectFicheRecipe(value.recipe)
  if (!recipe) return null
  const account = readAccessAccount()
  if (!canAccessLogistiquePq(account) && (value.domains.some(isLogistiquePqDomain) || ficheUsesLogistiquePq(value.recipe))) return null
  if (!canAccessAlicia(account) && (value.domains.includes(ALICIA_DOMAIN) || ficheUsesAlicia(value.recipe))) return null
  if (account === 'full' && (value.domains.some(domain => !fullDomainAllowed(domain)) || !fullRecipeAllowed(value.recipe))) return null
  return {
    id: value.id,
    name: value.name,
    domains: value.domains
      .filter((domain): domain is string => typeof domain === 'string')
      .map((domain) => migrateDomainToken(domain) as Domain),
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    recipe: recipe === 'unavailable-grammar' ? null : recipe,
    ...(value.readOnly === true ? { readOnly: true } : {}),
  }
}

function parseSaved(value: unknown): SavedFiche | null {
  const fiche = parseLibraryFiche(value)
  return fiche?.recipe ? fiche : null
}

function readFicheSyncPassword(): string | null {
  const password = readAccessPassword()
  if (password && readAccessAccount() === 'full' && !password.startsWith('cfu_') &&
      resolveAccountFromPassword(password) !== 'full') return null
  return password
}

export async function request(path: string, init?: RequestInit): Promise<unknown> {
  const base = apiBase()
  if (!base) {
    throw new FichesApiError(
      'config',
      'La synchronisation n’est pas encore branchée sur ce site.',
    )
  }
  const isFicheRequest = path === '/fiches' || path.startsWith('/fiches/')
  const password = isFicheRequest ? readFicheSyncPassword() : readAccessPassword()
  if (!password) {
    throw new FichesApiError(
      'password',
      isFicheRequest ? 'Reconnectez-vous pour accéder aux fiches enregistrées.' : 'Saisissez votre mot de passe pour synchroniser les fiches.',
    )
  }
  let response: Response
  try {
    response = await fetch(`${base}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${password}`,
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    })
  } catch {
    throw new FichesApiError(
      'network',
      'La synchronisation est indisponible. Réessayez dans un instant.',
    )
  }
  if (response.status === 401) {
    if (isFicheRequest && readAccessAccount() === 'full' && resolveAccountFromPassword(password) === 'full') {
      throw new FichesApiError('config', 'Le serveur de synchronisation refuse le code du compte Full. Le réglage du compte Full doit être vérifié sur le serveur.')
    }
    if (readAccessPassword() === password) clearAccessPassword()
    if (password.startsWith('cfl_')) {
      throw new FichesApiError('logistique-session', 'Votre session Logistique a expiré. Reconnectez-vous.')
    }
    throw new FichesApiError(
      'unauthorized',
      isFicheRequest ? 'Votre session a expiré. Reconnectez-vous pour accéder aux fiches enregistrées.'
        : 'Le mot de passe n’est pas reconnu par la synchronisation. Saisissez-le à nouveau.',
    )
  }
  if (path === '/exam-results' && [403, 404, 413, 503].includes(response.status)) {
    const data = await response.json().catch(() => null)
    throw new FichesApiError(response.status === 403 ? 'forbidden' : 'validation',
      isRecord(data) && typeof data.error === 'string' ? data.error : 'Le dossier de résultats est indisponible.')
  }
  if (response.status === 403) {
    throw new FichesApiError('forbidden', path.startsWith('/fiche-access')
      ? 'Le serveur n’autorise pas ce partage de fiche.'
      : 'Ce compte ne peut pas enregistrer cette fiche.')
  }
  if (response.status === 404) {
    if (path === '/fiche-access') {
      throw new FichesApiError('missing', 'La gestion de l’accès aux fiches doit encore être activée sur le serveur.')
    }
    throw new FichesApiError('missing', path.startsWith('/users') ? 'La gestion des comptes doit encore être activée sur le serveur.' : 'Cette fiche n’existe plus.')
  }
  if (response.status === 413) {
    throw new FichesApiError(
      'validation',
      'La fiche est trop volumineuse pour être synchronisée.',
    )
  }
  const text = await response.text()
  const body = text ? (JSON.parse(text) as unknown) : null
  if (!response.ok) {
    const message =
      isRecord(body) && typeof body.error === 'string'
        ? body.error
        : 'L’enregistrement n’a pas abouti. Réessayez.'
    throw new FichesApiError('validation', message)
  }
  return body
}

export async function listLibraryFiches(signal?: AbortSignal): Promise<LibraryFiche[]> {
  const personal = Boolean(readSessionUser())
  const body = await request('/fiches', { signal })
  if (!isRecord(body) || !Array.isArray(body.fiches)) return []
  signal?.throwIfAborted()
  await prepareRecipes(body.fiches.map(fiche => fiche?.recipe), 'list')
  signal?.throwIfAborted()
  const rows: LibraryFiche[] = []
  let start = performance.now()
  for (const value of body.fiches) {
    const fiche = parseLibraryFiche(value)
    // Les anciennes versions de l’API peuvent ajouter les fiches en lecture partagée à un compte individuel Full.
    if (fiche && (!personal || !fiche.readOnly)) rows.push(fiche)
    if (performance.now() - start >= 10) {
      await new Promise<void>(resolve => setTimeout(resolve, 0))
      signal?.throwIfAborted()
      start = performance.now()
    }
  }
  return rows
}

export async function listFiches(): Promise<SavedFiche[]> {
  const saved = (await listLibraryFiches()).filter((fiche): fiche is SavedFiche => fiche.recipe !== null)
  await prepareRecipes(saved.map(fiche => fiche.recipe), 'open')
  return saved
}

export type FicheAccess = {
  id: string
  name: string
  domains: string[]
  personal: boolean
  sharedWithFull: boolean
  fullDomainAccess: boolean
}

function parseFicheAccess(value: unknown): FicheAccess {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.name !== 'string'
    || !Array.isArray(value.domains) || !value.domains.every((domain) => typeof domain === 'string')
    || typeof value.personal !== 'boolean' || typeof value.sharedWithFull !== 'boolean'
    || typeof value.fullDomainAccess !== 'boolean') {
    throw new FichesApiError('validation', 'Les accès à cette fiche sont illisibles.')
  }
  return {
    id: value.id,
    name: value.name,
    domains: value.domains,
    personal: value.personal,
    sharedWithFull: value.sharedWithFull,
    fullDomainAccess: value.fullDomainAccess,
  }
}

export async function listFicheAccess(): Promise<FicheAccess[]> {
  const body = await request('/fiche-access')
  if (!isRecord(body) || !Array.isArray(body.fiches)) {
    throw new FichesApiError('validation', 'La liste des accès aux fiches est illisible.')
  }
  return body.fiches.map(parseFicheAccess)
}

export async function setFicheFullAccess(id: string, sharedWithFull: boolean): Promise<FicheAccess> {
  const body = await request(`/fiche-access/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({ sharedWithFull }),
  })
  return parseFicheAccess(isRecord(body) ? body.fiche : null)
}

function ficheRequestBody(name: string, recipe: FicheRecipe) {
  const body = JSON.stringify({ name, recipe })
  if (body.length > FICHE_BODY_MAX_CHARS) {
    throw new FichesApiError('validation', 'La fiche est trop volumineuse pour être synchronisée. Réduisez la taille ou le nombre des images importées.')
  }
  return body
}

export async function createFiche(name: string, recipe: FicheRecipe): Promise<SavedFiche> {
  const body = await request('/fiches', {
    method: 'POST',
    body: ficheRequestBody(name, recipe),
  })
  const saved = isRecord(body) ? parseSaved(body.fiche) : null
  if (!saved) throw new FichesApiError('validation', 'La fiche enregistrée est illisible.')
  return saved
}

export async function updateFiche(id: string, name: string, recipe: FicheRecipe): Promise<SavedFiche> {
  const body = await request(`/fiches/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: ficheRequestBody(name, recipe),
  })
  const saved = isRecord(body) ? parseSaved(body.fiche) : null
  if (!saved) throw new FichesApiError('validation', 'La fiche enregistrée est illisible.')
  return saved
}

export async function deleteFiche(id: string): Promise<void> {
  await request(`/fiches/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export function storeSyncPassword(password: string) {
  rememberAccessPassword(password)
}
