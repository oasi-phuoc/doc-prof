import { description } from './description'
import type { Notion } from './model'
export function notions(unit:string, saved?:string):Notion[] {
  // Conserver les renvois des fiches archivées sur avoir + nom.
  if (unit==='caractere') return description[unit].filter(n=>n.id!=='avoir-qualite' || n.id===saved)
  return description[unit] ?? []
}
