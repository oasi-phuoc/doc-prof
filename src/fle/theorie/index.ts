import { residence } from './residence'
import { depannage } from './depannage'
import { logement } from './logement'
import { inviter } from './inviter'
import { decrire } from './decrire'
import { description } from './description'
import { temps } from './temps'
import type { Notion } from './model'
export function notions(unit:string, saved?:string):Notion[] {
  if (residence[unit]) return residence[unit]
  if (depannage[unit]) return depannage[unit]
  if (logement[unit]) return logement[unit]
  if (inviter[unit]) return inviter[unit]
  if (temps[unit]) return temps[unit]
  const active=decrire[unit]
  if (!active) return []
  const archive=saved && description[unit]?.find(n=>n.id===saved)
  return archive ? [active,archive] : [active]
}
