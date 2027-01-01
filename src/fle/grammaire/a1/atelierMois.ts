import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {calendrierMois,evenements} from './avisMois'
import {debutAtelier,etape} from './parcours'

type Avis = {
  ref:number, question:string, reponse:string, suite:string, solution:string,
  inverse?:boolean
}
const champs:Record<number,Field[]>={
  141:['Billet A',{label:'Mois seul',choices:['A','B','C']},'Billet B','Billet C'],
  142:['Début de la phrase',{label:'Réponse',choices:['en','le']},'Mois ou date'],
  143:['Premier message','Réponse','Affiche','Jour'],
  144:['Date annoncée','Réponse'],
  145:['Première annonce','Réponse possible','Deuxième annonce','Réponse possible'],
}

// Douze calendriers, sans compter les permutations comme des cas.
// Le premier et le dernier jours se lisent sur le même calendrier de 2027.
function billets(draw:number):Avis[] {
  const rng=createRng(draw+141)
  return shuffle(rng,calendrierMois).map(({nom,fin})=>{
    const choix=shuffle(rng,['en '+nom,'le 1er '+nom,'le '+fin+' '+nom])
    return {ref:calendrierMois.findIndex(c=>c.nom===nom)+1,question:choix[0],reponse:'ABC'[choix.indexOf('en '+nom)],suite:choix[1],solution:choix[2]}
  })
}

function annonces(id:number,draw:number,start?:number):Avis[] {
  if(id===141)return billets(draw)
  const ordre=shuffle(createRng(draw),evenements)
  const debut=(start??debutAtelier('mois',id))%ordre.length
  const rng=createRng(draw+142)
  const variantes=()=>Array.from({length:25},()=>shuffle(rng,[false,true])).flat()
  const precis=variantes(),inverse=variantes()
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map((a,i)=>{
    const {ref,action,titre,mois,numero,annexe,autre,periode,date}=a
    const jour=numero+' '+mois
    const court=action+' en '+mois+'.'
    const complet=action+' le '+jour+'.'
    if(id===142)return {ref,question:action,reponse:precis[i]?'le':'en',suite:precis[i]?jour:mois,solution:'',inverse:inverse[i]}
    if(id===143)return {ref,question:court,reponse:complet,suite:titre,solution:jour}
    if(id===144)return {ref,question:complet,reponse:court,suite:'',solution:''}
    return {ref,question:titre+' · '+mois,reponse:court,suite:annexe+' · '+date+' '+periode,solution:autre+' le '+date+' '+periode+'.'}
  })
}

export function pratiqueMois(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('mois',id)!
  return series('mois-g'+id,annonces(id,draw,start),n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite,r.solution].slice(0,champs[id].length),
    (r,[question,reponse,suite='',solution=''])=>({...r,question,reponse,suite,solution}),
    1,([question,reponse,suite,solution])=>{
      if(id===141){
        const avis=[question,suite,solution]
        if(avis.filter(t=>t.startsWith('en ')).length!==1 || !avis['ABC'.indexOf(reponse)]?.startsWith('en '))return 'Choisissez la lettre du seul billet avec « en ».'
        if(avis.filter(t=>/^le (1er|\d+) /.test(t)).length!==2)return 'Donnez deux jours précis avec « le ».'
      }
      if(id===142 && reponse!==(/^\d/.test(suite)?'le':'en'))return 'Vérifiez le mot devant la date ou le mois.'
      if(id===143 && !reponse.includes(' le '+solution))return 'La réponse doit indiquer la date de l’affiche.'
      if(id===144 && (/[0-9]/.test(reponse)||!reponse.includes(' en ')))return 'Indiquez seulement le mois, avec « en ».'
    })
}
export type LigneMois=Avis
