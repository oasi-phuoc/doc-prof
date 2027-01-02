import { createRng, shuffle, type Rng } from '@/math/rng'
import { series, checkGap, type Field } from '../../comprehension/practice'
import { feminine } from '../../vocabulaire/description'
import { etape } from './parcours'

// Les quatre colonnes ont toujours le même ordre : masculin et féminin
// au singulier, puis masculin et féminin au pluriel.
const sujets=[
  ['Il','Elle','Ils','Elles'],
  ['Mon frère','Ma sœur','Mes frères','Mes sœurs'],
  ['Le voisin','La voisine','Les voisins','Les voisines'],
  ['Le danseur','La danseuse','Les danseurs','Les danseuses'],
  ['Le vendeur','La vendeuse','Les vendeurs','Les vendeuses'],
  ['Mon cousin','Ma cousine','Mes cousins','Mes cousines'],
  ['Le musicien','La musicienne','Les musiciens','Les musiciennes'],
  ['Le sportif','La sportive','Les sportifs','Les sportives'],
  ['Cet homme','Cette femme','Ces hommes','Ces femmes'],
  ['Le chanteur','La chanteuse','Les chanteurs','Les chanteuses'],
  ['Le serveur','La serveuse','Les serveurs','Les serveuses'],
  ['Mon ami','Mon amie','Mes amis','Mes amies'],
]
const qualites=['grand','petit','fort','mince','jeune','élégant','corpulent','svelte','vieux','beau','joli','négligé']
const details:[groupe:string,adjectif:string,accord:number][]=[
  ['les cheveux','long',2],['les yeux','clair',2],['les cheveux','court',2],['les yeux','foncé',2],
  ['les cheveux','bouclé',2],['les cheveux','lisse',2],['la peau','lisse',1],['le visage','long',0],
  ['les jambes','long',3],['les mains','petit',3],['les jambes','court',3],['la frange','court',1],
]
const basePortrait='/lib/images/grammaire/fle/physique/'
function accorder(base:string,forme:number){
  const mot=forme%2 ? feminine[base] ?? (base==='long'?'longue':base.endsWith('e')?base:base+'e') : base
  if(forme<2 || /[sx]$/.test(mot))return mot
  return mot+(mot.endsWith('eau')?'x':'s')
}
function propositions(base:string,forme:number,rng:Rng){
  const answer=accorder(base,forme)
  const autres=[...new Set([0,1,2,3].map(k=>accorder(base,k)))].filter(a=>a!==answer)
  return shuffle(rng,[answer,...shuffle(rng,autres).slice(0,2)])
}

type Ligne={
  question:string, reponse:string, indice?:string, choix?:string[],
  image?:string, cheveux?:string, yeux?:string, phrases?:string[]
}
type Portrait=[image:string,nom:string,feminin:boolean,adjectif:string,cheveux:string,yeux:string]
function carte([image,nom,fem,qualite,cheveux,yeux]:Portrait):Ligne {
  const sujet=fem?'Elle':'Il'
  return {image:basePortrait+image+'.webp',question:nom,reponse:qualite,cheveux,yeux,phrases:[
    sujet+' s’appelle '+nom+'.',
    sujet+' est '+accorder(qualite,+fem)+'.',
    sujet+' a les cheveux '+accorder(cheveux,2)+' et les yeux '+accorder(yeux,2)+'.',
  ]}
}
export const exemplePhysique=carte(['odette','Odette',true,'élégant','court','clair'])
const portraits:Portrait[]=[
  ['boucles','Inès',true,'jeune','bouclé','foncé'],
  ['courts','Malik',false,'jeune','court','foncé'],
  ['lisses','Lina',true,'élégant','lisse','foncé'],
  ['fort','Nora',true,'fort','bouclé','foncé'],
  ['elegant','Sofia',true,'élégant','lisse','foncé'],
  ['nolan','Nolan',false,'jeune','long','foncé'],
  ['jeune','Hugo',false,'jeune','court','foncé'],
  ['vieux','Louis',false,'vieux','court','clair'],
  ['corpulent','Paul',false,'corpulent','court','foncé'],
  ['svelte','Clara',true,'svelte','long','foncé'],
]
const champs:Record<number,Field[]>={
  1401:['Phrase','Mot ou groupe à souligner'],
  1402:['Phrase avec …','Adjectif accordé','Adjectif de départ'],
  1403:['Phrase avec …','Adjectif accordé','Adjectif de départ'],
  1404:['Phrase avec …','Réponse','Choix 1','Choix 2','Choix 3'],
  1405:['Portrait de départ','Nouveau portrait','Nouveau sujet'],
  1406:['Phrase à corriger','Phrase corrigée'],
  1407:['Prénom','Personne','Cheveux','Yeux','Phrase 1','Phrase 2','Phrase 3'],
}

function phrases(id:number,rng:Rng) {
  // Une série de quatre fait varier à la fois le genre et le nombre.
  const ordre=shuffle(rng,sujets)
  // Seuls les adjectifs qui ont au moins trois formes distinctes permettent
  // de proposer trois choix réels sans inventer de fausse orthographe.
  const variable=(base:string)=>accorder(base,0)!==accorder(base,1)
  const seriesSujet=shuffle(rng,id===1404 ? qualites.filter(variable) : qualites)
  const seriesNom=shuffle(rng,id===1404 ? details.filter(([,base])=>variable(base)) : details)
  const lignes:Ligne[]=[]
  for(let i=0;i<12;i++){
    const formes=shuffle(rng,[0,1,2,3])
    for(const forme of formes){
      const sujet=ordre[i][forme]
      const est=forme<2?' est ':' sont '
      const a=forme<2?' a ':' ont '
      const [groupe,adjectif,accord]=seriesNom[(i+forme*3)%seriesNom.length]
      const qualite=seriesSujet[(i+forme*3)%seriesSujet.length]
      if(id===1405){
        const cible=3-forme
        const texte=(k:number)=>sujets[0][k]+(k<2?' est ':' sont ')+accorder(qualite,k)+'. '+
          sujets[0][k]+(k<2?' a ':' ont ')+groupe+' '+accorder(adjectif,accord)+'.'
        lignes.push({question:texte(forme),indice:sujets[0][cible],reponse:texte(cible)})
        continue
      }
      const etre=id===1402 || (id!==1403 && lignes.length%2===0)
      const base=etre?qualite:adjectif
      const genre=etre?forme:accord
      const debut=sujet+(etre?est:a+groupe+' ')
      const reponse=accorder(base,genre)
      const juste=debut+reponse+'.'
      const question=debut+'….'
      const choix=propositions(base,genre,rng)
      if(id===1401)lignes.push({question:juste,reponse:etre?sujet:groupe.split(' ')[1]})
      else if(id===1406)lignes.push({question:debut+choix.find(c=>c!==reponse)+'.',reponse:juste})
      else if(id===1404)lignes.push({question,reponse,choix})
      else lignes.push({question,reponse,indice:base})
    }
  }
  return lignes
}

export function pratiquePhysique(id:number,draw:number,quantity?:number){
  const rng=createRng(draw+id*1013)
  const rows=id===1407 ? shuffle(rng,portraits).map(carte) : phrases(id,rng)
  const [,,initial]=etape('portrait',id)!
  return series<Ligne>('portrait-g'+id,rows,quantity??initial,champs[id],
    r=>[r.question,r.reponse,...(r.indice?[r.indice]:[]),...(r.choix??[]),
      ...(r.image?[r.cheveux!,r.yeux!,...r.phrases!]:[])],
    (r,[question,reponse,...reste])=>{
      if(id===1407)return {...r,question,reponse,cheveux:reste[0],yeux:reste[1],phrases:reste.slice(2)}
      if(id===1404)return {...r,question,reponse,choix:reste}
      return {...r,question,reponse,indice:reste[0]}
    },1,values=>{
      const [question,reponse,...choix]=values
      if(id===1401 && !question.includes(reponse))return 'Le mot à souligner doit apparaître dans la phrase.'
      const gapError=id>=1402 && id<=1404 ? checkGap(values) : undefined
      if(gapError)return gapError
      if(id===1404 && (new Set(choix).size!==3 || !choix.includes(reponse)))return 'Indiquez trois choix différents, dont la réponse.'
    })
}
