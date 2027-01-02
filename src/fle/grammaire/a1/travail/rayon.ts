import lexique from '../../../dossier/banques.json'
import {vowel} from '../support'

// La clé est la forme qui figure sur les étiquettes. Les noms de la paire
// (des gants) et de l’ensemble (une paire de gants) ne sont pas interchangeables.
const noms:Record<string,string>={
  veste:'f',pantalon:'m',manteau:'m',jupe:'f',baskets:'p',imperméable:'m',robe:'f',short:'m',jean:'m',gilet:'m',
  pull:'m',chemise:'f',chaussures:'p',gants:'p',casquette:'f',bandeau:'m',bonnet:'m',blouson:'m',débardeur:'m',
  chaussettes:'p','maillot de bain':'m',survêtement:'m',costume:'m',doudoune:'f',
  montre:'f',bracelet:'m',collier:'m',bague:'f','boucles d’oreilles':'p','porte-monnaie':'m',cravate:'f',
  cadeau:'m',bouquet:'m',vase:'m',portefeuille:'m',jouet:'m',peluche:'f',poupée:'f',
  'sac à main':'m',parapluie:'m','lunettes de soleil':'p',ceinture:'f',foulard:'m',anneau:'m',chapeau:'m',
  broche:'f','nœud papillon':'m',sacoche:'f',valisette:'f','pochette de soirée':'f',sandales:'p',bottes:'p',barrette:'f',béret:'m',
  'tee-shirt':'m',écharpe:'f',sac:'m',
}
const pluriels:Record<string,string>={
  manteau:'manteaux',bandeau:'bandeaux',chapeau:'chapeaux',anneau:'anneaux',cadeau:'cadeaux',
  'porte-monnaie':'porte-monnaie','nœud papillon':'nœuds papillon',
}
const cartes=[...lexique['a1-l10'],...lexique.tenue,...lexique.cadeaux,...lexique.accessoires,...lexique.matieres]
const visuels:Record<string,string>=Object.fromEntries(cartes.map(c=>[c.word.replace(/^(le |la |les |l’)/,''),c.image]))
visuels.anneau='/lib/images/vocabulaire/accessoires/anneau.webp'
export const photo=(mot:string)=>visuels[mot]
export function article(mot:string){
  const f=noms[mot]==='f',p=noms[mot]==='p',elision=vowel(mot)
  const un=p?'des ':f?'une ':'un '
  const le=p?'les ':elision?'l’':f?'la ':'le '
  const ce=p?'ces ':f?'cette ':elision?'cet ':'ce '
  const plusieurs=p?mot:pluriels[mot]??mot.replace(/^([^ ]+)/,'$1s')
  return {un:un+mot,le:le+mot,ce:ce+mot,dem:ce.trim(),plusieurs,f,p}
}
// Séquence explicite de couples. Les deux positions correspondent à des
// rôles différents dans l’exercice, aucun couple n’est proposé deux fois.
export function paires(elements:string[],cles:string){
  return cles.trim().split(/\s+/).map(k=>[elements[parseInt(k[0],16)],elements[parseInt(k[1],16)]])
}
