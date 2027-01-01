import {createRng,shuffle} from '@/math/rng'

// La taille ne se déduit jamais du cadrage des portraits. Les tailles et
// les couleurs sont lisibles même sur une photocopie en noir et blanc.
type Fiche = [nom:string, sexe:'m'|'f', longueur:string, couleur:string, yeux:string]
export const album:Fiche[]=[
  ['Léo','m','courts','blonds','bleus'],
  ['Jin','m','courts','bruns','noirs'],
  ['Marc','m','courts','roux','verts'],
  ['Éric','m','longs','bruns','verts'],
  ['Nils','m','longs','blonds','bleus'],
  ['Noé','m','courts','bruns','noirs'],
  ['Alba','f','longs','roux','verts'],
  ['Inès','f','courts','roux','noirs'],
  ['Mei','f','courts','bruns','noirs'],
  ['Nora','f','longs','bruns','verts'],
  ['Lisa','f','courts','blonds','bleus'],
  ['Sarah','f','longs','blonds','verts'],
]
export const visage=(fiche:Fiche)=>'/lib/images/grammaire/fle/lexique/modele-'+(album.indexOf(fiche)+1)+'.webp'
export type Groupe='Il'|'Elle'|'Ils'|'Elles'
export type Modele={fiche:Fiche,grand:boolean}
export function accord(t:string,g:Groupe) {
  return t+(g.startsWith('Elle') && !t.endsWith('e')?'e':'')+(g.endsWith('s')?'s':'')
}
export function stature(grand:boolean){
  return grand?'grand':'petit'
}
export function pronoms(g:Groupe) {
  return g.endsWith('s')?['sont','ont']:['est','a']
}
export function photo(m:Modele) {
  const [,sexe,longueur,couleur,yeux]=m.fiche
  const qui=sexe==='m'?'Il':'Elle'
  return qui+' est '+accord(stature(m.grand),qui)+'. '+qui+' a les cheveux '+longueur+' et '+couleur+'. '+qui+' a les yeux '+yeux+'.'
}

// La taille appartient au personnage, pas à une question ni à un tirage.
export const modeles:Modele[]=album.map(fiche=>({
  fiche,grand:['Léo','Jin','Nils','Mei','Lisa','Sarah'].includes(fiche[0]),
}))
export const baseCouleur=(s:string)=>s==='roux'?s:s.slice(0,-1)
export function planches(draw:number,production:boolean) {
  const rng=createRng(draw+3311)
  const masculin=shuffle(rng,modeles.slice(0,6)),feminin=shuffle(rng,modeles.slice(6))
  const tirage=masculin.flatMap((m,i)=>(draw%2?[m,feminin[i]]:[feminin[i],m]))
  if(production)tirage.push(...tirage.splice(0,6))
  const lettres=Array.from({length:4},()=>shuffle(rng,[0,1,2])).flat()
  return tirage.map((cible,i)=>{
    const {fiche,grand}=cible
    const [nom,sexe,longueur]=fiche
    const qui=sexe==='m'?'Il':'Elle'
    const pairs=shuffle(rng,modeles.filter(m=>m.fiche[1]===sexe))
    const autre=(taille:boolean,coupe:boolean)=>pairs.find(m=>
      (m.grand===grand)===taille && (m.fiche[2]===longueur)===coupe)!
    const selection=shuffle(rng,[autre(true,false),autre(false,true)])
    if(production)selection.push(autre(false,false))
    const position=production?Math.floor(rng()*4):lettres[i]
    selection.splice(position,0,cible)
    const question=production?'Décrivez '+nom+' sans dire son prénom.':
      qui+' est '+accord(stature(grand),qui)+'. '+qui+' a les cheveux '+longueur+'.'
    return {selection,question,reponse:production?photo(cible):'ABC'[position],nom}
  })
}

// Les deux modèles de chaque duo ont la même taille et le même trait ciblé.
// Le dernier nombre désigne la rubrique de la fiche (coupe, couleur ou yeux).
const duos=[[0,1,2],[0,4,4],[2,3,4],[3,5,3],[6,9,2],[8,10,2],[6,7,3],[10,11,3]]
export function legendes(draw:number) {
  const rng=createRng(draw+493)
  const seuls=shuffle(rng,modeles)
  const paires=shuffle(rng,duos)
  function ligne(selection:Modele[],k:number){
    const {fiche,grand}=selection[0]
    const g=fiche[1]==='m'?'Il':'Elle'
    const qui=(g+(selection.length>1?'s':'')) as Groupe
    const [etre,avoir]=pronoms(qui)
    const suite=qui+' '+avoir+(k===4?' les yeux':' les cheveux')
    return {selection,question:qui+' '+etre,indice:stature(grand),reponse:accord(stature(grand),qui),
      suite,base:baseCouleur(fiche[k]),solution:fiche[k]}
  }
  return seuls.flatMap((m,i)=>{
    const solo=ligne([m],shuffle(rng,[2,3,4])[0])
    if(!paires[i])return [solo]
    const [a,b,k]=paires[i]
    return [solo,ligne([modeles[a],modeles[b]],k)]
  })
}
