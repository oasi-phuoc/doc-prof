import type { Field } from '../../../comprehension/practice'
import type { Notion } from '../../../theorie/model'
import type { Etape } from '../parcours'
import lexique from '../../../dossier/banques.json'

export type Ligne = string[]
export type Modele = {
  etape:Etape
  champs:Field[]
  fiches:Ligne[]
  verifier:(texte:Ligne)=>string|undefined
}
export type Lecon = { notion:Notion, exercices:Record<number,Modele> }
export function lecon(unit:keyof typeof lexique, image:number, notion:Omit<Notion,'image'|'alt'>, exercices:Lecon['exercices']):Lecon {
  const carte=lexique[unit][image]
  return {notion:{...notion,image:carte.image,alt:carte.word},exercices}
}
export const liste=(label:string,choices:string[]):Field=>({label,choices})
export function modele(titre:string,consigne:string,quantite:number,critere:string,champs:Field[],fiches:Ligne[],controle?:(texte:Ligne)=>string|undefined):Modele {
  return {etape:[titre,consigne,quantite,fiches.length,critere],champs,fiches,verifier(texte){
    if(texte.length!==champs.length||texte.some(t=>!t.trim()))return 'Complétez tous les champs.'
    for(const [i,c] of champs.entries())if(typeof c!=='string'&&!c.choices.includes(texte[i]))return 'Choisissez une valeur de la liste.'
    return controle?.(texte)
  }}
}
export const distincts=([a,b]:Ligne)=>a===b?'Choisissez deux éléments différents.':undefined
