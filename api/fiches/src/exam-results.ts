import { calculateGrades, emptyResults, isYear, MAX_RESULTS_BYTES, validResults } from '../../../src/results/model'

interface Database {
  prepare(sql: string): { bind(...values: unknown[]): { first<T>(): Promise<T | null> } }
}

export async function examResults(request: Request, db: Database, owner: string, reply: (status: number, body: unknown) => Response) {
  if (request.method === 'GET') {
    const row = await db.prepare('SELECT revision, data FROM exam_results WHERE owner = ?').bind(owner)
      .first<{ revision: number; data: string }>()
    return reply(200, { revision: row?.revision ?? 0, data: row ? calculateGrades(JSON.parse(row.data)) : null })
  }
  const reset = request.method === 'DELETE'
  if (!reset && request.method !== 'PUT') return reply(405, { error: 'Méthode refusée.' })
  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > MAX_RESULTS_BYTES) return reply(413, { error: 'Le dossier est trop volumineux.' })
  let input: { revision?: unknown; data?: unknown; year?: unknown; confirm?: unknown } | null = null
  try { input = JSON.parse(raw) } catch { /* La validation renvoie le même message pour une demande illisible. */ }
  if (!input || !Number.isSafeInteger(input.revision) || typeof input.revision !== 'number' || input.revision < 0) {
    return reply(400, { error: 'La version du dossier est invalide.' })
  }
  const data = reset && input.confirm === 'VIDER' && isYear(input.year) ? emptyResults(input.year)
    : reset ? null : input.data
  if (!validResults(data)) return reply(400, { error: 'Vérifiez les candidats, les barèmes et les points.' })
  const calculated = calculateGrades(data)
  const version = input.revision
  const saved = await db.prepare(`INSERT INTO exam_results (owner, revision, data)
      SELECT ?, ?, ? WHERE ? = 0 OR EXISTS (SELECT 1 FROM exam_results WHERE owner = ?)
      ON CONFLICT(owner) DO UPDATE SET revision = excluded.revision, data = excluded.data
      WHERE exam_results.revision = ?
      RETURNING revision`).bind(owner, version + 1, JSON.stringify(calculated), version, owner, version)
    .first<{ revision: number }>()
  return saved ? reply(200, { revision: saved.revision, data: calculated })
    : reply(409, { error: 'Le dossier a été modifié dans une autre fenêtre. Rechargez les résultats avant de réessayer.' })
}
