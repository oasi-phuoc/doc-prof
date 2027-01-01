import { journee } from './journee'
import { ecole, estCeQue } from './ecole'
import { residence, reglementBuanderie } from './residence'
import { depannage } from './depannage'
import { logement, plurielPlan } from './logement'
import { inviter } from './inviter'
import { decrire } from './decrire'
import { description } from './description'
import { temps } from './temps'
import { notionsCahier } from '../grammaire/a1/cahier'
import type { Notion } from './model'
export function secondeFeuille(notion?:string):Notion|undefined {
  if (notion==='cours-planning') return estCeQue
  if (notion==='pieces-plan') return plurielPlan
  if (notion==='buanderie-affiche') return reglementBuanderie
}
export function notions(unit:string, saved?:string):Notion[] {
  if (notionsCahier[unit]) return notionsCahier[unit]
  if (journee[unit]) return journee[unit]
  if (ecole[unit]) return ecole[unit]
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
