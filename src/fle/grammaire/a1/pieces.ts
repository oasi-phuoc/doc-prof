import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {etape} from './parcours'
import lexique from '../../dossier/banques.json'

const mots=lexique['a1-l04']
export const pieces=[
  ['salon','le','salons',mots[0].image],
  ['chambre','la','chambres',mots[1].image],
  ['cuisine','la','cuisines',mots[2].image],
  ['entrée','l’','entrées','/lib/images/maths/reperage/scenes/entree.webp'],
  ['salle de bains','la','',mots[3].image],
  ['terrasse','la','terrasses',mots[11].image],
  ['jardin','le','jardins',mots[5].image],
  ['balcon','le','balcons',mots[4].image],
  ['toilettes','les','',mots[8].image],
  ['cave','la','caves',mots[9].image],
  ['salle à manger','la','',mots[6].image],
  ['grenier','le','greniers',mots[10].image],
]
const legende=pieces.flatMap(([nom,article,pluriel,image])=>{
  const decrire=(mot:string,det:string,n:number)=>({mot,det,n,image,nom,texte:det+(det==='l’'?'':' ')+mot})
  return [decrire(nom,article,1),...pluriel?[decrire(pluriel,'les',2)]:[]]
})
export const lieux=legende.filter(l=>!['jardin','terrasse','balcon'].includes(l.nom))
export const etiquette=(mot:string)=>legende.find(l=>l.mot===mot)!
export const plurielDe=(nom:string)=>legende.find(l=>l.nom===nom&&l.n===2)!
const cases=legende.map(l=>l.mot)
const lots=lieux.filter(l=>l.n===1)
const doubles=legende.filter(l=>l.n===2)
const bouton=(label:string,choices=cases)=>({label,choices})
const champs:Record<number,Field[]>={
  221:[bouton('Nom sur le plan')],
  222:[bouton('Pièce visitée'),bouton('Deuxième choix')],
  223:[bouton('Pièce',doubles.map(l=>l.nom)),bouton('Nombre après travaux',['1','2'])],
  224:[bouton('Première pièce',lots.map(l=>l.mot)),bouton('Deuxième pièce',lieux.map(l=>l.mot))],
}
function visites(id:number,draw:number) {
  const rng=createRng(draw+id)
  if(id===221)return shuffle(rng,legende.map(({mot},i)=>({ref:i+1,texte:[mot]})))
  if(id===223)return shuffle(rng,doubles).map(({nom},i)=>({ref:i+1,texte:[nom,'2']}))
  if(id===222){
    const ordre=shuffle(rng,doubles)
    return ordre.concat(ordre).map(({mot,nom},i)=>{
      const pluriel=(i%2===0)===(i<ordre.length)
      return {ref:i+1,texte:pluriel?[mot,nom]:[nom,mot]}
    })
  }
  const paires=lots.flatMap((a,i)=>lots.slice(i+1).map(b=>[a.mot,lieux.find(l=>l.nom===b.nom&&l.n===2)?.mot??b.mot]))
  return shuffle(rng,paires.map((texte,i)=>({ref:i+1,texte})))
}
export function pratiquePiece(id:number,draw:number,n?:number){
  const resultat=series('a1-l04-g'+id,visites(id,draw),n??etape('a1-l04',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b])=>{
      if(a===b||id===224&&etiquette(a)?.nom===etiquette(b)?.nom)return 'Choisissez deux parties différentes du plan.'
      if(id===222 && etiquette(a)?.nom!==etiquette(b)?.nom)return 'Opposez une et deux pièces de même type.'
    })
  resultat.pool.preview=([a,b])=>id===221?a:id===223?a+' → '+b:a+' / '+b
  return resultat
}
