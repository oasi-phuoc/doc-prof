import { createRng, shuffle } from '@/math/rng'
import { nationalites } from '../dossier/banques.json'

export type OriginMode='theorie'|'choix'|'trou'|'pays'|'portrait'

// Pays au singulier. Les pluriels demandent « des », hors de cette leçon.
const groups = [
  ['de','Suisse','France','Syrie','Somalie','Turquie','Russie','Belgique','Chine','Tunisie','Pologne'],
  ['du','Liechtenstein','Portugal','Maroc','Canada','Brésil','Japon','Sénégal','Liban','Mali','Cameroun'],
  ['d’','Allemagne','Italie','Autriche','Ukraine','Afghanistan','Érythrée','Espagne','Algérie','Inde','Iran'],
] as const
const subjects=['Je viens','Tu viens','Il vient','Elle vient','Nous venons','Vous venez','Ils viennent','Elles viennent']

// La carte lexicale réunit le drapeau, l’article et les deux formes de
// l’adjectif. Le corrigé suit la carte même quand on change de pays.
export const countries=nationalites.filter(c=>!c.word.startsWith('les ')).map(card=>{
  const country=card.word.replace(/^(la |le |l’)/,'')
  const form=card.word.startsWith('l’')?'d’':card.word.startsWith('le ')?'du ':'de '
  const [male,female=male]=card.note.split(' / ')
  return {...card,country,form,origin:form+country,male,female}
})
export type Country=typeof countries[number]
export const countryExample=countries.find(c=>c.word==='la France')!
export const prompts=countries.filter(c=>c!==countryExample)

export function countryRows(seed:number) {
  const rng=createRng(seed)
  const pools=['de ','du ','d’'].map(form=>shuffle(rng,prompts.filter(c=>c.form===form)))
  const rows:Country[]=[]
  while (rows.length<prompts.length) {
    rows.push(...shuffle(rng,pools.flatMap(pool=>pool.splice(0,1))))
  }
  return rows
}

// Les portraits viennent des cartes de rôle FLE. La carte
// d’observation, sans prénom, illustre l’exemple de Fatima.
function profile(file:string,name:string,subject:'Il'|'Elle',country:string) {
  return {name,subject,image:'/lib/images/fle/fide/'+file+'.webp',card:countries.find(c=>c.country===country)!}
}
export type OriginProfile=ReturnType<typeof profile>
export const profileExample=profile('agesport-c','Fatima','Elle','Maroc')
const profiles=[
  profile('binomes-b','Sam','Il','France'),
  profile('carte-a','Inès','Elle','Suisse'),
  profile('cartecours-a','Sara','Elle','Syrie'),
  profile('agesport-a','Léo','Il','Belgique'),
  profile('retrait-a','Malik','Il','Sénégal'),
  profile('cafe-b','Paul','Il','Canada'),
  profile('retrait-b','Maya','Elle','Liban'),
  profile('agesport-b','Luiza','Elle','Brésil'),
  profile('interprete-a','Luca','Il','Italie'),
  profile('interprete-b','Eva','Elle','Allemagne'),
  profile('attestation-a','Dina','Elle','Érythrée'),
  profile('portraits-b','Marc','Il','Autriche'),
]
export function profileRows(seed:number) {
  const rows=shuffle(createRng(seed),profiles)
  // Même une courte série doit permettre de travailler « il » et « elle ».
  const other=rows.findIndex(r=>r.subject!==rows[0].subject && r.card.form!==rows[0].card.form)
  if (other>1) rows.splice(1,0,...rows.splice(other,1))
  return rows
}

export function originRange(n?:number,mode?:OriginMode) {
  const max=mode==='portrait'?profiles.length:mode==='pays'?prompts.length:groups.reduce((sum,g)=>sum+g.length-1,0)
  const value=n!=null && Number.isFinite(n)?Math.min(max,Math.max(1,Math.round(n))):mode==='portrait'?2:9
  return {max,value}
}

export function originRows(seed:number) {
  const rng=createRng(seed)
  const verbs=shuffle(rng,subjects)
  const pools=groups.map(([answer,...names])=>shuffle(rng,names).map(country=>({answer,country})))
  return pools[0].flatMap((_,i)=>shuffle(rng,pools.map(pool=>pool[i])))
    .map((row,i)=>({...row,verb:verbs[i%verbs.length]}))
}
