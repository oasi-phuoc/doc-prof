import activities from '../../../src/logistique/bureautique/activites.json'

export interface OfficeAssets {
  fetch(request: Request): Promise<Response>
}

const catalogue = new Map(activities.map(item => [item.id, item]))
const lots = new Set(['donnees', 'base', 'resultat', 'complet'])

export async function officeDownload(
  request: Request, assets: OfficeAssets | undefined, id: string, headers: Headers,
  allowed: (domain: string) => boolean,
  error: (status: number, message: string) => Response,
): Promise<Response> {
  if (request.method !== 'GET') return error(405, 'Méthode refusée.')
  const params = new URL(request.url).searchParams.getAll('lot')
  const item = catalogue.get(id)
  if (!item || params.length !== 1 || !lots.has(params[0])) {
    return error(404, 'Activité ou lot introuvable.')
  }
  const diplomas = item.diploma ? [item.diploma] : ['AFP', 'CFC']
  if (!diplomas.some(diploma => allowed('logistique-' + diploma.toLowerCase()))) {
    return error(403, 'Ce compte n’a pas accès à cette activité de logistique.')
  }
  const filename = item.id + '-' + params[0] + '.zip'
  // Ne jamais transmettre le jeton utilisateur au stockage, ni accepter un chemin arbitraire.
  const result = await assets?.fetch(new Request(new URL('/' + filename, request.url)))
  if (result?.status !== 200 || !result.body) return error(503, 'Ce dossier est momentanément indisponible.')
  headers.set('Content-Type', 'application/zip')
  headers.set('Content-Disposition', 'attachment; filename="' + filename + '"')
  headers.set('Cache-Control', 'private, no-store')
  headers.set('X-Content-Type-Options', 'nosniff')
  return new Response(result.body, { headers })
}
