import { readAccessPassword } from '@/fiches/password'
import activities from './activites.json'

export interface OfficeActivity {
  id: string
  title: string
  module: string
  year: string
  kind: 'exercice' | 'evaluation'
  diploma?: 'AFP' | 'CFC'
  points?: number
  description: string
  note?: string
}

export const officeActivities: readonly OfficeActivity[] = activities as OfficeActivity[]
export type OfficeExport = 'donnees' | 'base' | 'resultat' | 'complet'

export async function downloadOfficeActivity(id: string, part: OfficeExport): Promise<void> {
  const base = import.meta.env.VITE_FICHES_API_URL?.trim().replace(/\/+$/, '')
  if (!base) throw new Error('Le serveur de téléchargement des fiches doit être configuré.')
  const password = readAccessPassword()
  if (!password) throw new Error('Reconnectez-vous pour télécharger les documents.')
  const name = `${id}-${part}.zip`
  let response: Response
  try {
    response = await fetch(`${base}/bureautique/${encodeURIComponent(id)}?lot=${part}`, {
      headers: { Authorization: `Bearer ${password}` },
      redirect: 'error',
    })
  } catch {
    throw new Error('Connexion au serveur impossible. Réessayez dans un instant.')
  }
  if (response.status === 401) throw new Error('Votre session a expiré. Reconnectez-vous.')
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.error || 'Ce dossier est momentanément indisponible.')
  }
  if (response.headers.get('content-type')?.split(';')[0] !== 'application/zip') {
    throw new Error('Le serveur n’a pas renvoyé une archive. Réessayez plus tard.')
  }
  const url = URL.createObjectURL(await response.blob())
  try {
    const link = document.createElement('a')
    link.download = name
    link.href = url
    link.click()
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
}
