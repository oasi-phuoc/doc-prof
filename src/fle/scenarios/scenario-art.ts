import pictures from './illustrations.json'
import type { Person } from '../dossier/oral-art'

// Le même titre peut désigner des échanges différents dans plusieurs leçons.
// Les coordonnées suivent les deux personnages de gauche à droite.
type Picture = { title:string, people:Person[] }

export function scenarioArt(unit:string, scenario:number, title:string) {
  const key = unit + '/' + String(scenario+1).padStart(2,'0')
  const picture = pictures[key as keyof typeof pictures] as Picture | undefined
  if (!picture || picture.title !== title) return
  return {src:'/lib/images/grammaire/fle/po/'+key+'.webp',people:picture.people}
}
