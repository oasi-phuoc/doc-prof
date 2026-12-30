import { FLE_DOMAIN_OPTIONS, isFleSection } from '../../../src/fle/domains'
import { FICHE_BODY_MAX_CHARS, validLibreMetadata, validLibreRaster } from '../../../src/fiches/libre-metadata'
import { validLogistiqueCataloguePages } from '../../../src/logistique/catalog'
import { canAccessLogistiquePq, canonicalLogistiqueDomain, isLogistiquePqDomain, logistiqueAccessDomains, LOGISTIQUE_DOMAIN_OPTIONS, LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '../../../src/logistique/domains'
import { ficheUsesLogistiquePq } from '../../../src/logistique-pq/access'
import { ALICIA_DOMAIN, canAccessAlicia, ficheUsesAlicia } from '../../../src/alicia/access'
import { FULL_RESTRICTED_TOPIC, fullDomainAllowed, fullRecipeAllowed } from '../../../src/fiches/full-access'
import { createPersonalAccount, handleAccounts, logistiqueSession, managedProfile, parsePersonalDomains, personalUser, safeEqual, teacherPermissions, type AccountsEnv } from './accounts'
import { handleCompetitionRequest, type CompetitionEnv } from './competition'
import { officeDownload, type OfficeAssets } from './bureautique'
import { examResults } from './exam-results'
import { logistiqueOnline } from './logistique-online'
import type { StudentEnv } from './logistique-students'
export { ClassroomCompetitionRoom } from './competition'

interface D1Prepared {
  bind(...values: unknown[]): D1Prepared
  run(): Promise<unknown>
  all<T>(): Promise<{ results?: T[] }>
  first<T>(): Promise<T | null>
}

interface D1Database {
  prepare(query: string): D1Prepared
}

interface Env extends CompetitionEnv, AccountsEnv, StudentEnv {
  OFFICE_ASSETS?: OfficeAssets
  DB: D1Database
  ACCESS_ADMIN?: string
  ACCESS_FULL?: string
  ACCESS_PARTIAL?: string
  ACCESS_DOMAINS_ADMIN?: string
  ACCESS_DOMAINS_PARTIAL?: string
}

type Account = 'admin' | 'full' | 'partial' | 'log'

function migrateTpmToken(value: string): string {
  if (value === 'tpm-csc' || value.startsWith('tpm-csc-') || value.startsWith('tpm-csc_')) {
    return `tcm${value.slice(3)}`
  }
  if (value === 'tpm-cfr' || value.startsWith('tpm-cfr-') || value.startsWith('tpm-cfr_')) {
    return `tcm${value.slice(3)}`
  }
  if (value === 'tcm_csc') return 'tcm-csc'
  if (value === 'tcm_cfr') return 'tcm-cfr'
  if (
    value === 'tcm-csc' ||
    value.startsWith('tcm-csc-') ||
    value.startsWith('tcm-csc_') ||
    value === 'tcm-cfr' ||
    value.startsWith('tcm-cfr-') ||
    value.startsWith('tcm-cfr_')
  ) {
    return value
  }
  if (value === 'tcm' || value.startsWith('tcm-') || value.startsWith('tcm_')) {
    return `tpm${value.slice(3)}`
  }
  return value
}

const ALL_DOMAINS = [
  ALICIA_DOMAIN,
  'français',
  'algèbre',
  'géométrie',
  'alphabetisation',
  'soutien-fr',
  'gattegno',
  'jeux',
  'calligraphie',
  ...FLE_DOMAIN_OPTIONS.map(({ id }) => id),
  'grammaire',
  'logique',
  ...LOGISTIQUE_DOMAIN_OPTIONS.map(({ id }) => id),
  'vocabulaire',
  'acm',
  'tpm',
  'tcm-csc',
  'tcm-cfr',
  'tpf',
  'tcf-csc',
  'tcf-cfr',
  'tcf-b1',
] as const

const MAX_BODY = FICHE_BODY_MAX_CHARS
const PERSONAL_DOMAIN_GRANTS = ALL_DOMAINS.filter((domain) => domain !== LOGISTIQUE_PQ_DOMAIN && domain !== ALICIA_DOMAIN)

function corsHeaders(request: Request): Headers {
  const headers = new Headers()
  headers.set('Access-Control-Allow-Origin', request.headers.get('Origin') ?? '*')
  headers.set('Vary', 'Origin')
  headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type')
  headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  headers.set('Access-Control-Max-Age', '86400')
  return headers
}

function json(request: Request, status: number, body: unknown): Response {
  const headers = corsHeaders(request)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  return new Response(JSON.stringify(body), { status, headers })
}

function privateJson(request: Request, status: number, body: unknown): Response {
  const response = json(request, status, body)
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}

function adminAccessConfigured(env: Env): boolean {
  return typeof env.ACCESS_ADMIN === 'string' && env.ACCESS_ADMIN.trim().length > 0
}

async function accountsHealth(request: Request, env: Env): Promise<Response> {
  const checkQuery = async (sql: string): Promise<boolean> => {
    if (!env.DB) return false
    try {
      await env.DB.prepare(sql).all()
      return true
    } catch {
      return false
    }
  }
  // LIMIT 0 vérifie les colonnes utilisées, sans lire de données personnelles.
  const [fichesReady, usersReady, sessionsReady, examResultsSchemaReady, logistiqueOnlineSchemaReady] = await Promise.all([
    checkQuery('SELECT id, name, domains, recipe, created_at, updated_at, owner_id, shared_with_full FROM fiches LIMIT 0'),
    checkQuery('SELECT id, given_name, family_name, email, password_hash, password_salt, domains, account, verified_at, created_at, failed_logins, locked_until FROM users LIMIT 0'),
    checkQuery('SELECT token_hash, user_id, expires_at FROM user_sessions LIMIT 0'),
    checkQuery('SELECT owner, revision, data FROM exam_results LIMIT 0'),
    checkQuery(`SELECT u.manage_students, u.create_fiches, s.credential_version, ss.token_hash, e.published, a.window_key
      FROM users u, logistique_students s, logistique_student_sessions ss, logistique_evaluations e, logistique_attempts a LIMIT 0`),
  ])
  const checks = {
    adminAccessConfigured: adminAccessConfigured(env),
    databaseBound: Boolean(env.DB),
    fichesSchemaReady: fichesReady,
    accountsSchemaReady: usersReady && sessionsReady,
  }
  const ok = Object.values(checks).every(Boolean)
  const response = json(request, ok ? 200 : 503, { ok, service: 'clairfle-fiches', checks: { ...checks, examResultsSchemaReady, logistiqueOnlineSchemaReady } })
  response.headers.set('Cache-Control', 'no-store')
  return response
}

function accountFromPassword(password: string, env: Env): Account | null {
  const pairs: Array<[string | undefined, Account]> = [
    [env.ACCESS_ADMIN, 'admin'],
    [env.ACCESS_FULL, 'full'],
    [env.ACCESS_PARTIAL, 'partial'],
  ]
  for (const [secret, account] of pairs) {
    if (!secret || !password) continue
    if (safeEqual(password, secret)) return account
  }
  return null
}

function bearer(request: Request): string {
  const header = request.headers.get('Authorization') ?? ''
  const match = /^Bearer\s+(\S.*)$/i.exec(header)
  return match?.[1]?.trim() ?? ''
}

function parseDomainCsv(raw: string | undefined): string[] {
  if (!raw?.trim()) return []
  const out: string[] = []
  const seen = new Set<string>()
  for (const part of raw.split(/[,;|]/)) {
    const token = migrateTpmToken(part.trim())
    const domain = canonicalLogistiqueDomain(token) ?? (token === 'tcf' ? 'tpf' : token)
    if (!domain || isFleSection(domain) || seen.has(domain)) continue
    seen.add(domain)
    out.push(domain)
  }
  return out
}

function partialDomains(env: Env): Set<string> {
  const domains = parseDomainCsv(env.ACCESS_DOMAINS_PARTIAL)
  return new Set(['algèbre', 'géométrie', 'alphabetisation', ...domains])
}

function allowedDomains(account: Account, env: Env): Set<string> {
  if (account === 'admin') {
    const fromEnv = parseDomainCsv(env.ACCESS_DOMAINS_ADMIN)
    return new Set(fromEnv.length > 0 ? [...ALL_DOMAINS, ...fromEnv] : ALL_DOMAINS)
  }
  if (account === 'full') return new Set(ALL_DOMAINS.filter(fullDomainAllowed))
  if (account === 'log') return new Set(logistiqueAccessDomains(env.ACCESS_DOMAINS_LOG))
  return partialDomains(env)
}

function canAccess(account: Account, domains: string[], env: Env, personalDomains?: ReadonlySet<string>): boolean {
  if (domains.length === 0 || domains.some(isFleSection)) return false
  const allowed = personalDomains ?? allowedDomains(account, env)
  return domains.every((domain) => {
    if (account === 'full' && !fullDomainAllowed(domain)) return false
    if (domain === ALICIA_DOMAIN) return canAccessAlicia(account)
    if (isLogistiquePqDomain(domain)) return canAccessLogistiquePq(account)
    return account === 'admin' && !personalDomains ? domain.length > 0 && domain.length < 40 : allowed.has(domain)
  })
}

function canAccessRecipe(account: Account, recipe: unknown): boolean {
  return (canAccessAlicia(account) || !ficheUsesAlicia(recipe)) &&
    (canAccessLogistiquePq(account) || !ficheUsesLogistiquePq(recipe)) &&
    (account !== 'full' || fullRecipeAllowed(recipe))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isPage(value: unknown): value is Record<string, unknown> {
  return isRecord(value) && typeof value.domain === 'string' && typeof value.exerciseType === 'string'
}

function parseRecipe(value: unknown): Record<string, unknown> | null {
  if (!isRecord(value) || value.version !== 1) return null
  if (!Array.isArray(value.pages) || value.pages.length === 0 || value.pages.length > 60) return null
  if (!value.pages.every(isPage) || !validLogistiqueCataloguePages(value.pages) || !validLibreMetadata(value.pages)) return null
  if (isRecord(value.imageOverrides) && Object.values(value.imageOverrides).some((source) =>
    typeof source === 'string' && /^\s*(blob:|data:)/i.test(source) && !validLibreRaster(source))) return null
  if (typeof value.seed !== 'number' || !Number.isFinite(value.seed)) return null
  if (!isRecord(value.institutional)) return null
  if (typeof value.evalMode !== 'boolean') return null
  if (!value.evalMode && (value.pages.some(({ domain }) => domain === LOGISTIQUE_EVALUATION_DOMAIN) ||
      (Array.isArray(value.libreSnapshot) && value.libreSnapshot.some((page) => isPage(page) && page.domain === LOGISTIQUE_EVALUATION_DOMAIN)))) return null
  if (typeof value.pointsPerQuestion !== 'number' || !Number.isFinite(value.pointsPerQuestion)) return null
  if (value.pointsPerQuestion < 0 || value.pointsPerQuestion > 1000) return null
  if (typeof value.libreMode !== 'boolean') return null
  if (value.libreSnapshot !== null) {
    if (!Array.isArray(value.libreSnapshot) || value.libreSnapshot.length > 60) return null
    if (!value.libreSnapshot.every(isPage) || !validLogistiqueCataloguePages(value.libreSnapshot) || !validLibreMetadata(value.libreSnapshot)) return null
  }
  return value
}

function domainsOf(recipe: Record<string, unknown>): string[] {
  const pages = recipe.pages as Array<Record<string, unknown>>
  const domains: string[] = []
  for (const page of pages) {
    const domain = String(page.domain)
    if (!domains.includes(domain)) domains.push(domain)
  }
  if (!domains.some(isLogistiquePqDomain) && ficheUsesLogistiquePq(recipe)) domains.push(LOGISTIQUE_PQ_DOMAIN)
  if (!domains.includes(ALICIA_DOMAIN) && ficheUsesAlicia(recipe)) domains.push(ALICIA_DOMAIN)
  return domains
}

function parseName(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const name = value.trim().replace(/\s+/g, ' ')
  if (name.length < 1 || name.length > 80) return null
  return name
}

type FicheRow = {
  id: string
  name: string
  domains: string
  recipe: string
  created_at: string
  updated_at: string
  owner_id: string | null
}

type FicheListRow = FicheRow & {
  shared_with_full: number
  recipe_domains: string
}

type FicheAccessRow = Pick<FicheListRow, 'id' | 'name' | 'domains' | 'owner_id' | 'shared_with_full' | 'recipe_domains'> & {
  recipe_has_addition?: number
}

function ficheDomains(row: Pick<FicheRow, 'domains'>): string[] {
  return (JSON.parse(row.domains) as string[]).map(migrateTpmToken)
}

function toClient(row: FicheRow, domains: string[], readOnly: boolean) {
  return {
    id: row.id,
    name: row.name,
    domains,
    recipe: JSON.parse(row.recipe) as unknown,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    ...(readOnly ? { readOnly: true } : {}),
  }
}

// Le contenu d’un instantané ou d’un exercice ajouté peut dépasser les domaines enregistrés.
const FICHE_RECIPE_BLOCKS = `
  WITH pages AS (
    SELECT item.value
    FROM json_each('["$.pages","$.libreSnapshot"]') AS section
    JOIN json_each(fiches.recipe, section.value) AS item
    WHERE item.type = 'object'
  ), blocks AS (
    SELECT value FROM pages
    UNION ALL
    SELECT extra.value FROM pages
    JOIN json_each(pages.value, '$.extraBlocks') AS extra
    WHERE extra.type = 'object'
  )`

const FICHE_RECIPE_DOMAINS = `(
  ${FICHE_RECIPE_BLOCKS}
  SELECT json_group_array(DISTINCT json_extract(value, '$.domain'))
  FROM blocks WHERE json_type(value, '$.domain') IS NOT NULL
)`

const FICHE_RECIPE_HAS_ADDITION = `(
  ${FICHE_RECIPE_BLOCKS}
  SELECT EXISTS(SELECT 1 FROM blocks WHERE json_extract(value, '$.topic') = '${FULL_RESTRICTED_TOPIC}'
    OR (COALESCE(json_extract(value, '$.topic'), '') = '' AND (
      json_extract(value, '$.exerciseType') IN ('addition', 'math-theorie-addition')
      OR json_extract(value, '$.exerciseType') GLOB 'addition-*'
      OR json_extract(value, '$.exerciseType') GLOB 'math-theorie-addition-*'
    )))
)`

const FICHE_ACCESS_COLUMNS = `id, name, domains, owner_id, shared_with_full,
  ${FICHE_RECIPE_DOMAINS} AS recipe_domains, ${FICHE_RECIPE_HAS_ADDITION} AS recipe_has_addition`

function sharedFicheDomains(row: FicheAccessRow, domains: string[]): string[] | null {
  const recipeDomains = JSON.parse(row.recipe_domains) as unknown[]
  if (!recipeDomains.every((domain): domain is string => typeof domain === 'string')) return null
  return [...new Set([...domains, ...recipeDomains.map(migrateTpmToken)])]
}

function ficheAccessMigrationMissing(error: unknown): boolean {
  return error instanceof Error && /no such column:\s*(?:fiches\.)?shared_with_full\b/i.test(error.message)
}

async function listFicheRows(env: Env, account: Account, ownerId: string | undefined): Promise<FicheListRow[]> {
  const filter = ownerId ? 'WHERE owner_id = ?' : account === 'admin' ? '' : 'WHERE owner_id IS NULL'
  const bindings = ownerId ? [ownerId] : []
  const list = async (rowFilter: string, shareColumn: string) => {
    const { results } = await env.DB.prepare(
      `SELECT id, name, domains, recipe, created_at, updated_at, owner_id, ${shareColumn} FROM fiches ${rowFilter} ORDER BY updated_at DESC`,
    ).bind(...bindings).all<FicheListRow>()
    return results ?? []
  }
  if (account === 'full' && !ownerId) {
    try {
      return await list(`${filter} OR shared_with_full = 1`, `shared_with_full,
        CASE WHEN shared_with_full = 1 THEN ${FICHE_RECIPE_DOMAINS} ELSE '[]' END AS recipe_domains`)
    } catch (error) {
      if (!ficheAccessMigrationMissing(error)) throw error
      // Le catalogue historique reste disponible avant l’application de la migration.
    }
  }
  return list(filter, "0 AS shared_with_full, '[]' AS recipe_domains")
}

function toFicheAccess(row: FicheAccessRow, env: Env) {
  const domains = ficheDomains(row)
  const scope = sharedFicheDomains(row, domains)
  return {
    id: row.id,
    name: row.name,
    domains,
    personal: row.owner_id !== null,
    sharedWithFull: row.shared_with_full === 1,
    fullDomainAccess: scope !== null && canAccess('full', scope, env) && row.recipe_has_addition !== 1,
  }
}

async function handleFicheAccess(request: Request, parts: string[], env: Env): Promise<Response> {
  const reply = (status: number, body: unknown) => privateJson(request, status, body)
  if (request.method === 'GET' && parts.length === 1) {
    const { results } = await env.DB.prepare(
      `SELECT ${FICHE_ACCESS_COLUMNS} FROM fiches ORDER BY updated_at DESC`,
    ).all<FicheAccessRow>()
    return reply(200, { fiches: (results ?? []).map((row) => toFicheAccess(row, env)) })
  }

  if (request.method !== 'PUT' || parts.length !== 2) return reply(405, { error: 'Méthode refusée.' })
  const id = parts[1] ?? ''
  if (!/^[0-9a-f-]{36}$/i.test(id)) return reply(400, { error: 'Identifiant de fiche invalide.' })

  const raw = await request.text()
  if (raw.length > 4096) return reply(413, { error: 'La demande est trop volumineuse.' })
  let body: unknown
  try { body = JSON.parse(raw) } catch { return reply(400, { error: 'La demande est illisible.' }) }
  if (!isRecord(body) || typeof body.sharedWithFull !== 'boolean') {
    return reply(400, { error: 'Indiquez si le compte Full peut consulter la fiche.' })
  }

  const existing = await env.DB.prepare(`SELECT ${FICHE_ACCESS_COLUMNS} FROM fiches WHERE id = ?`)
    .bind(id).first<FicheAccessRow>()
  if (!existing) return reply(404, { error: 'Cette fiche n’existe plus.' })
  if (body.sharedWithFull) {
    if (existing.owner_id === null) return reply(400, { error: 'Cette fiche appartient déjà au catalogue partagé.' })
    if (!toFicheAccess(existing, env).fullDomainAccess) {
      return reply(400, { error: 'Cette fiche contient un domaine ou un thème masqué pour le compte Full.' })
    }
  }

  const row = body.sharedWithFull
    ? await env.DB.prepare(
      `UPDATE fiches SET shared_with_full = 1
       WHERE id = ? AND owner_id IS NOT NULL AND domains = ? AND ${FICHE_RECIPE_DOMAINS} = ?
         AND NOT ${FICHE_RECIPE_HAS_ADDITION}
       RETURNING ${FICHE_ACCESS_COLUMNS}`,
    ).bind(id, existing.domains, existing.recipe_domains).first<FicheAccessRow>()
    : await env.DB.prepare(
      `UPDATE fiches SET shared_with_full = 0 WHERE id = ? RETURNING ${FICHE_ACCESS_COLUMNS}`,
    ).bind(id).first<FicheAccessRow>()
  if (!row) return reply(409, { error: 'La fiche a changé. Actualisez le catalogue et réessayez.' })
  return reply(200, { fiche: toFicheAccess(row, env) })
}

async function readBody(request: Request): Promise<{ name: string; recipe: Record<string, unknown> } | Response> {
  const text = await request.text()
  if (text.length > MAX_BODY) {
    return json(request, 413, { error: 'La fiche est trop volumineuse pour être synchronisée.' })
  }
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return json(request, 400, { error: 'Le contenu envoyé est illisible.' })
  }
  if (!isRecord(body)) return json(request, 400, { error: 'Le contenu envoyé est illisible.' })
  const name = parseName(body.name)
  if (!name) return json(request, 400, { error: 'Donnez un nom à la fiche (80 caractères maximum).' })
  if (isRecord(body.recipe) && typeof body.recipe.version === 'number' && body.recipe.version !== 1) {
    return json(request, 400, { error: 'Cette version de fiche n’est pas prise en charge. Rouvrez la fiche avec une version compatible.' })
  }
  const recipe = parseRecipe(body.recipe)
  if (!recipe) return json(request, 400, { error: 'La configuration de la fiche est incomplète.' })
  return { name, recipe }
}

function isResponse(value: unknown): value is Response {
  return value instanceof Response
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname.startsWith('/competition')) return handleCompetitionRequest(request, env, async token => {
      if (token.startsWith('cfl_')) {
        if (!await logistiqueSession(token, env)) return
        return { account: 'log', domains: [...allowedDomains('log', env)] }
      }
      const user = await personalUser(token, env)
      const account = user?.account ?? accountFromPassword(token, env)
      if (!account) return
      return { account, domains: user?.domains ?? [...allowedDomains(account, env)] }
    })
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) })
    }

    const url = new URL(request.url)
    const parts = url.pathname.split('/').filter(Boolean)

    if (request.method === 'GET' && parts.length === 0) {
      return json(request, 200, { ok: true })
    }

    if (request.method === 'GET' && parts.length === 1 && parts[0] === 'health') {
      return accountsHealth(request, env)
    }

    if (parts[0] === 'auth') {
      const reply = (status: number, body: unknown) => {
        const response = json(request, status, body)
        response.headers.set('Cache-Control', 'no-store')
        return response
      }
      try { return await handleAccounts(request, env, reply) }
      catch { return reply(503, { error: 'La gestion des comptes est indisponible. Réessayez plus tard.' }) }
    }

    if (parts[0] === 'logistique-en-ligne') {
      const token = bearer(request)
      const reply = (status: number, body: unknown) => privateJson(request, status, body)
      try {
        return await logistiqueOnline(request, parts.slice(1), token, env, async () => {
          const teacher = await personalUser(token, env)
          if (teacher) return { id: teacher.id, canManageStudents: teacher.manageStudents,
            canEvaluate: teacher.account === 'admin' || teacher.domains.includes(LOGISTIQUE_EVALUATION_DOMAIN) }
          return accountFromPassword(token, env) === 'admin'
            ? { id: 'admin', canManageStudents: true, canEvaluate: true } : null
        }, reply)
      } catch (error) {
        console.error(error)
        return reply(503, { error: 'Les évaluations en ligne sont temporairement indisponibles.' })
      }
    }

    if (!['fiches', 'users', 'fiche-access', 'exam-results', 'bureautique'].includes(parts[0]) || parts.length > 2) {
      return json(request, 404, { error: 'Adresse inconnue.' })
    }

    const token = bearer(request)
    let user: Awaited<ReturnType<typeof personalUser>> = null
    let account: Account | null
    try {
      if (token.startsWith('cfl_')) {
        account = await logistiqueSession(token, env) ? 'log' : null
      } else {
        user = await personalUser(token, env)
        account = user?.account ?? accountFromPassword(token, env)
      }
    } catch { return json(request, 503, { error: 'La synchronisation est indisponible.' }) }
    if (!account) {
      if (['users', 'fiche-access'].includes(parts[0]) && token && !token.startsWith('cfu_') && !token.startsWith('cfl_') && !adminAccessConfigured(env)) {
        return json(request, 503, { error: 'L’accès administrateur n’est pas configuré sur le serveur. Ajoutez ACCESS_ADMIN comme secret du Worker dans Variables and Secrets, en dehors de la section Builds.' })
      }
      return json(request, 401, { error: 'Mot de passe refusé.' })
    }

    try {
      if (parts[0] === 'exam-results' && parts.length === 1) {
        const sharesAdminResults = account === 'admin' || user?.account === 'full'
        const owner = sharesAdminResults ? 'admin' : user?.account === 'partial' ? 'teacher:' + user.id : null
        const reply = (status: number, body: unknown) => privateJson(request, status, body)
        if (!owner) return reply(403, { error: account === 'full'
          ? 'Connectez-vous avec votre compte Full personnel pour ouvrir les résultats partagés.'
          : 'Connectez-vous avec votre compte enseignant pour accéder aux résultats.' })
        try { return await examResults(request, env.DB, owner, reply) }
        catch (error) {
          const missing = error instanceof Error && /no such table.*exam_results/i.test(error.message)
          return reply(503, { error: missing ? 'Les résultats seront disponibles après la migration 0007.'
            : 'Le stockage des résultats est temporairement indisponible.' })
        }
      }
      if (parts[0] === 'exam-results') return privateJson(request, 404, { error: 'Adresse inconnue.' })
      if (parts[0] === 'fiche-access') {
        if (account !== 'admin') return privateJson(request, 403, { error: 'Cet accès est réservé à l’administrateur.' })
        return await handleFicheAccess(request, parts, env)
      }
      if (parts[0] === 'users') {
        if (account !== 'admin') return json(request, 403, { error: 'Cet accès est réservé à l’administrateur.' })
        if (request.method === 'POST' && parts.length === 1) return await createPersonalAccount(request, env, PERSONAL_DOMAIN_GRANTS, (status, body) => json(request, status, body))
        if (request.method === 'GET' && parts.length === 1) {
          const { results } = await env.DB.prepare('SELECT id, given_name, family_name, email, account, domains, verified_at, manage_students, create_fiches FROM users ORDER BY family_name, given_name').all<Parameters<typeof managedProfile>[0]>()
          return privateJson(request, 200, { users: (results ?? []).map(managedProfile) })
        }
        if (request.method === 'PUT' && /^[0-9a-f-]{36}$/i.test(parts[1] ?? '')) {
          const raw = await request.text()
          if (raw.length > 4096) return json(request, 413, { error: 'La demande est trop volumineuse.' })
          let body: unknown; try { body=JSON.parse(raw) } catch { return json(request,400,{error:'La demande est illisible.'}) }
          const domains = isRecord(body) ? parsePersonalDomains(body.domains, PERSONAL_DOMAIN_GRANTS) : null
          if (!domains) return json(request,400,{error:'Choisissez des domaines du catalogue.'})
          const permissions = isRecord(body) ? teacherPermissions(body) : null
          if (!permissions) return json(request, 400, { error: 'Choisissez les droits du compte enseignant.' })
          const target = await env.DB.prepare(`UPDATE users SET domains = ?, account = COALESCE(?, account),
            manage_students = COALESCE(?, manage_students), create_fiches = COALESCE(?, create_fiches) WHERE id = ? RETURNING *`)
            .bind(JSON.stringify(domains), permissions.account ?? null,
              permissions.manageStudents === undefined ? null : Number(permissions.manageStudents),
              permissions.createFiches === undefined ? null : Number(permissions.createFiches), parts[1]).first<Parameters<typeof managedProfile>[0]>()
          if (!target) return json(request,404,{error:'Ce compte n’existe plus.'})
          return privateJson(request, 200, managedProfile(target))
        }
        return json(request,405,{error:'Méthode refusée.'})
      }
      const personalDomains = user ? new Set(user.domains) : undefined
      if (parts[0] === 'bureautique') {
        return await officeDownload(request, env.OFFICE_ASSETS, parts[1], corsHeaders(request),
          domain => canAccess(account, [domain], env, personalDomains),
          (status, error) => privateJson(request, status, { error }))
      }
      if (user?.createFiches === false && ['POST', 'PUT', 'DELETE'].includes(request.method)) {
        return privateJson(request, 403, { error: 'Ce compte peut consulter ses fiches. La création et la modification sont désactivées.' })
      }
      if (request.method === 'GET' && parts.length === 1) {
        if (personalDomains?.size === 0 && !canAccessLogistiquePq(account)) return privateJson(request, 200, { fiches: [] })
        const rows = await listFicheRows(env, account, user?.id)
        const fiches = rows
          .flatMap((row) => {
            const domains = ficheDomains(row)
            const readOnly = account === 'full' && row.shared_with_full === 1 && row.owner_id !== user?.id
            const scope = readOnly ? sharedFicheDomains(row, domains) : domains
            if (!scope || !canAccess(account, scope, env, personalDomains)) return []
            if (readOnly && personalDomains && !canAccess('full', scope, env)) return []
            const fiche = toClient(row, domains, readOnly)
            if (!canAccessRecipe(account, fiche.recipe)) return []
            return [fiche]
          })
        return privateJson(request, 200, { fiches })
      }

      if (request.method === 'POST' && parts.length === 1) {
        const parsed = await readBody(request)
        if (isResponse(parsed)) return parsed
        if (user) parsed.recipe.savedBy = `${user.givenName} ${user.familyName}`
        const domains = domainsOf(parsed.recipe)
        if (!canAccess(account, domains, env, personalDomains) || !canAccessRecipe(account, parsed.recipe)) {
          return json(request, 403, { error: 'Ce compte ne peut pas enregistrer cette fiche.' })
        }
        const id = crypto.randomUUID()
        const now = new Date().toISOString()
        await env.DB.prepare(
          'INSERT INTO fiches (id, name, domains, recipe, created_at, updated_at, owner_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
          .bind(id, parsed.name, JSON.stringify(domains), JSON.stringify(parsed.recipe), now, now, user?.id ?? null)
          .run()
        return json(request, 201, {
          fiche: {
            id,
            name: parsed.name,
            domains,
            recipe: parsed.recipe,
            createdAt: now,
            updatedAt: now,
          },
        })
      }

      const id = parts[1] ?? ''
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        return json(request, 400, { error: 'Identifiant de fiche invalide.' })
      }

      const existing = await env.DB.prepare(
        'SELECT id, name, domains, recipe, created_at, updated_at, owner_id FROM fiches WHERE id = ?',
      )
        .bind(id)
        .first<FicheRow>()

      if (existing && (user ? existing.owner_id !== user.id : account !== 'admin' && existing.owner_id !== null)) return json(request, 404, { error: 'Cette fiche n’existe plus.' })
      if (!existing) return json(request, 404, { error: 'Cette fiche n’existe plus.' })
      const existingDomains = JSON.parse(existing.domains) as string[]
      if (!canAccess(account, existingDomains, env, personalDomains) ||
          !canAccessRecipe(account, JSON.parse(existing.recipe))) {
        return json(request, 403, { error: 'Ce compte ne peut pas modifier cette fiche.' })
      }

      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM fiches WHERE id = ?').bind(id).run()
        return json(request, 200, { ok: true })
      }

      if (request.method === 'PUT') {
        const parsed = await readBody(request)
        if (isResponse(parsed)) return parsed
        if (user) parsed.recipe.savedBy = `${user.givenName} ${user.familyName}`
        const domains = domainsOf(parsed.recipe)
        if (!canAccess(account, domains, env, personalDomains) || !canAccessRecipe(account, parsed.recipe)) {
          return json(request, 403, { error: 'Ce compte ne peut pas enregistrer cette fiche.' })
        }
        const now = new Date().toISOString()
        await env.DB.prepare(
          'UPDATE fiches SET name = ?, domains = ?, recipe = ?, updated_at = ? WHERE id = ?',
        )
          .bind(parsed.name, JSON.stringify(domains), JSON.stringify(parsed.recipe), now, id)
          .run()
        return json(request, 200, {
          fiche: {
            id,
            name: parsed.name,
            domains,
            recipe: parsed.recipe,
            createdAt: existing.created_at,
            updatedAt: now,
          },
        })
      }

      return json(request, 405, { error: 'Méthode refusée.' })
    } catch (error) {
      if (parts[0] === 'fiche-access' && ficheAccessMigrationMissing(error)) {
        return privateJson(request, 503, { error: 'La gestion des accès aux fiches sera disponible après la migration 0005 de la base de données.' })
      }
      console.error(error)
      return json(request, 500, { error: 'La synchronisation a échoué. Réessayez.' })
    }
  },
}
