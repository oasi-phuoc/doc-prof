import { createRng, shuffle } from '@/math/rng'

// Pays au singulier. Les pluriels demandent « des », hors de cette leçon.
const groups = [
  ['de','Suisse','France','Syrie','Somalie','Turquie','Russie','Belgique','Chine','Tunisie','Pologne'],
  ['du','Liechtenstein','Portugal','Maroc','Canada','Brésil','Japon','Sénégal','Liban','Mali','Cameroun'],
  ['d’','Allemagne','Italie','Autriche','Ukraine','Afghanistan','Érythrée','Espagne','Algérie','Inde','Iran'],
] as const
const subjects=['Je viens','Tu viens','Il vient','Elle vient','Nous venons','Vous venez','Ils viennent','Elles viennent']

export function originRange(n=9) {
  const max=groups.reduce((sum,g)=>sum+g.length-1,0)
  return {max,value:Number.isFinite(n)?Math.min(max,Math.max(1,Math.round(n))):9}
}

export function originRows(seed:number) {
  const rng=createRng(seed)
  const verbs=shuffle(rng,subjects)
  const pools=groups.map(([answer,...names])=>shuffle(rng,names).map(country=>({answer,country})))
  return pools[0].flatMap((_,i)=>shuffle(rng,pools.map(pool=>pool[i])))
    .map((row,i)=>({...row,verb:verbs[i%verbs.length]}))
}
