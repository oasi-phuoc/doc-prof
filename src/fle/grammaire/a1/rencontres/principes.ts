import { createRng, shuffle } from '@/math/rng'
import { treePortrait, extendedFamilies } from '../../../dossier/tree-families'

export type Cas = {
  ref:number
  valeurs:string[]
  images?:string[]
  classes?:string
}

export function cas(ref:number,valeurs:string[],images?:string[],classes?:string):Cas {
  return {ref,valeurs,images,classes}
}
export const indices=(length:number)=>Array.from({length},(_,i)=>i)
export function tourne<T>(items:T[],i:number) {
  const n=i%items.length
  return items.slice(n).concat(items.slice(0,n))
}

// Le personnage reste associé à la photo tout au long de sa fiche.
export const personnes=extendedFamilies.slice(1).flatMap((foyer,i)=>[2,3,8,7,1,0].map(pos=>({
  nom:foyer[pos],pronom:[1,2,8].includes(pos)?'elle':'il',image:treePortrait(i+1,pos),
})))
export const prénoms=['Lina','Loïc','Léa','Tom','Mia','Noé','Sarah','Paul','Chloé','Victor','Lila','Joël','Rita','Luca','Sofia','Marc','Zoé','Jules','Rosa','Basile','Nina','Malik','Julie','Bruno','Clara','Samir','Maya','Lucas','Linh','José']
export const nom=(i:number)=>prénoms[i%prénoms.length]
export const pronom=(i:number)=>i%2?'il':'elle'
export const etiquette=(i:number)=>nom(i)+' ('+pronom(i)+')'
export const maj=(s:string)=>s[0].toLocaleUpperCase('fr')+s.slice(1)
export const mélange=(seed:number,values:string[])=>shuffle(createRng(seed),values)
export const variantes=(seed:number,juste:string,autres:string[])=>
  mélange(seed,[juste,...mélange(seed+997,autres.filter(s=>s!==juste)).slice(0,2)])
export const marques=(...items:string[])=>items.join(' · ')
export const banque=(n:number,f:(i:number)=>Cas)=>indices(n).map(f)
export const role=(file:string)=>'/lib/images/grammaire/fle/roles/'+file+'.webp'
export const salon=(file:string)=>'/lib/images/grammaire/fle/salutations/'+file+'.webp'
export const photo=(file:string)=>'/lib/images/grammaire/fle/famille/'+file+'.webp'
export function accord(p:string,mot:string) {
  return mot+(p==='elle'||p==='elles'?'e':'')+(p.endsWith('s')?'s':'')
}
