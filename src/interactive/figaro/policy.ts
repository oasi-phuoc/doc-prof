import { fullDomainAllowed, isAdditionActivity } from '../../fiches/full-access'
import { canAccessLogistiquePq } from '../../logistique/domains'
// Shared with the room Worker. Keep the access shape independent of
// browser resources and the full generator's dependency graph.
export const ROOM_FEATURE = 'figaro-classroom-v1'
export const labels = {
  'fle-a1': 'FLE A1', 'fle-a2': 'FLE A2', 'fle-b1': 'FLE B1',
  'logistique-eva': 'Logistique EVA', 'logistique-pq': 'Logistique PQ',
  algèbre: 'Algèbre', géométrie: 'Géométrie',
  'tcf-csc': 'TCF CSC', 'tcf-cfr': 'TCF CFR', 'tcf-b1': 'TCF B1',
  'tcm-csc': 'TCM CSC', 'tcm-cfr': 'TCM CFR',
} as const

export type Subject = keyof typeof labels

export type Access = { account: 'admin' | 'full' | 'partial' | 'log' | null; domains: readonly string[] }
type Activity = { domain: string; topic?: string; exerciseType?: string }

export function subject(domain: string): domain is Subject {
  return Object.hasOwn(labels, domain)
}

// An authorized worksheet may also contain activities outside the game.
// An unauthorized activity, even in a snapshot, makes the entire source private.
export function authorized({ account, domains }: Access, { domain, topic, exerciseType }: Activity) {
  if (!account || !domains.includes(domain)) return false
  if (domain === 'logistique-pq' && !canAccessLogistiquePq(account)) return false
  if (account === 'full' && (!fullDomainAllowed(domain) ||
    isAdditionActivity({ topic }) || isAdditionActivity({ exerciseType }))) return false
  return true
}

export function allows(access: Access, activity: Activity) {
  return subject(activity.domain) && authorized(access, activity)
}

export function inventory<T extends { domain: string; topic: string; type: string; guided?: boolean }>(
  access: Access, entries: readonly T[],
) {
  return entries.filter(({ domain, topic, type }) => allows(access, { domain, topic, exerciseType: type }))
}
