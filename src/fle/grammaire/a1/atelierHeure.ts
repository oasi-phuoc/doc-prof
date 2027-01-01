import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'

// L’heure est fournie en lettres. La lecture des aiguilles appartient au vocabulaire.
const horaires=`Le café ouvre|À quelle heure ouvre le café ?|six heures|six heures et quart
Le train de Genève part|À quelle heure part le train de Genève ?|sept heures|sept heures dix
Le camion arrive|À quelle heure arrive le camion ?|sept heures dix|sept heures et demie
Le bus passe|À quelle heure passe le bus ?|sept heures et quart|sept heures vingt
Le portail ferme|À quelle heure ferme le portail ?|sept heures et demie|huit heures moins le quart
Le cours commence|À quelle heure commence le cours ?|huit heures moins le quart|huit heures
La crèche ouvre|À quelle heure ouvre la crèche ?|huit heures|huit heures et quart
On ouvre la salle|À quelle heure ouvre-t-on la salle ?|huit heures et quart|huit heures et demie
La réunion commence|À quelle heure commence la réunion ?|huit heures et demie|neuf heures moins le quart
Les bureaux ouvrent|À quelle heure ouvrent les bureaux ?|neuf heures moins le quart|neuf heures
La visite débute|À quelle heure débute la visite ?|neuf heures|neuf heures cinq
Le client revient|À quelle heure revient le client ?|neuf heures cinq|neuf heures et quart
La librairie ouvre|À quelle heure ouvre la librairie ?|neuf heures et quart|neuf heures et demie
Le spectacle commence|À quelle heure commence le spectacle ?|neuf heures et demie|dix heures
La poste ferme|À quelle heure ferme la poste ?|dix heures moins le quart|dix heures
Le guide arrive|À quelle heure arrive le guide ?|dix heures|dix heures et quart
La piscine ouvre|À quelle heure ouvre la piscine ?|dix heures et quart|dix heures et demie
Le bateau part|À quelle heure part le bateau ?|dix heures et demie|onze heures
La pharmacie ferme|À quelle heure ferme la pharmacie ?|onze heures moins le quart|onze heures et demie
Le marché finit|À quelle heure finit le marché ?|onze heures|midi
La soupe est prête|À quelle heure la soupe est-elle prête ?|onze heures et quart|midi moins le quart
Le livreur passe|À quelle heure passe le livreur ?|onze heures et demie|midi
La pause commence|À quelle heure commence la pause ?|midi moins le quart|midi
On mange|À quelle heure mange-t-on ?|midi|midi et quart
Le restaurant ouvre|À quelle heure ouvre le restaurant ?|midi et quart|midi et demi
La cuisine ferme|À quelle heure ferme la cuisine ?|midi et demi|une heure
La caisse ouvre|À quelle heure ouvre la caisse ?|une heure moins le quart|une heure
Le travail reprend|À quelle heure reprend le travail ?|une heure|une heure et quart
Le technicien arrive|À quelle heure arrive le technicien ?|une heure et quart|une heure et demie
Le match commence|À quelle heure commence le match ?|une heure et demie|deux heures
Le musée ouvre|À quelle heure ouvre le musée ?|deux heures moins le quart|deux heures
La formation reprend|À quelle heure reprend la formation ?|deux heures|deux heures et quart
Les élèves reviennent|À quelle heure reviennent les élèves ?|deux heures et quart|deux heures et demie
La visite se termine|À quelle heure se termine la visite ?|deux heures et demie|trois heures
Le car revient|À quelle heure revient le car ?|trois heures moins le quart|trois heures
Le facteur passe|À quelle heure passe le facteur ?|trois heures|trois heures et quart
Le magasin ferme|À quelle heure ferme le magasin ?|trois heures et quart|quatre heures
Les enfants sortent|À quelle heure sortent les enfants ?|trois heures et demie|quatre heures moins le quart
La permanence finit|À quelle heure finit la permanence ?|quatre heures moins le quart|quatre heures
Le dernier client part|À quelle heure part le dernier client ?|quatre heures|quatre heures et demie
La banque ferme|À quelle heure ferme la banque ?|quatre heures et quart|cinq heures
La relève arrive|À quelle heure arrive la relève ?|quatre heures et demie|cinq heures
Le gardien passe|À quelle heure passe le gardien ?|cinq heures moins le quart|cinq heures
Le film commence|À quelle heure commence le film ?|cinq heures|cinq heures et demie
Le concert finit|À quelle heure finit le concert ?|neuf heures vingt|dix heures
Le parking ferme|À quelle heure ferme le parking ?|dix heures vingt|onze heures
La fête finit|À quelle heure finit la fête ?|minuit moins le quart|minuit
Le dernier tram part|À quelle heure part le dernier tram ?|minuit|minuit et quart
La radio passe de la musique|À quelle heure la radio passe-t-elle de la musique ?|minuit et quart|minuit et demi
Le train de nuit passe|À quelle heure passe le train de nuit ?|minuit et demi|une heure`.split('\n').map((s,ref)=>{
  const [action,demande,maintenant,horaire]=s.split('|')
  return {action,demande,maintenant,horaire,ref}
})

const champs:Record<number,Field[]>={
  161:['Question',{label:'Bonne réplique',choices:['A','B']},'Réplique A','Réplique B'],
  162:['Premier message',{label:'Premier début',choices:['Il est','à']},'Deuxième message',{label:'Deuxième début',choices:['Il est','à']}],
  163:['Heure actuelle','Programme','Action'],
  164:['Panneau','Panneau corrigé'],
  165:['Heure actuelle','Premier message','Horaire de l’action','Deuxième message'],
}
export type LigneHeure={ref:number,autre?:string,question:string,reponse:string,suite?:string,solution?:string}
export function pratiqueHeure(id:number,draw:number,n?:number,start?:number){
  const [,,initial]=etape('heureInvitation',id)!
  const ordre=shuffle(createRng(draw),horaires)
  const debut=(start??debutAtelier('heureInvitation',id))%ordre.length
  const rng=createRng(draw+11981*id)
  const choix=()=>Array.from({length:25},()=>shuffle(rng,[false,true])).flat()
  const premier=choix(),place=choix()
  const lignes=ordre.slice(debut).concat(ordre.slice(0,debut)).map((r,i):LigneHeure=>{
    const {ref,action,demande,maintenant,horaire}=r
    const constat='Il est '+maintenant+'.'
    const annonce=action+' à '+horaire+'.'
    if(id===161){
      // Proposer la même heure pour empêcher de choisir d’après les nombres.
      const heure=premier[i]?maintenant:horaire
      const a='Il est '+heure+'.',b='À '+heure+'.'
      const afficherHeure=premier[i]===place[i]
      return {ref,question:premier[i]?action+'. Quelle heure est-il ?':demande,
        autre:premier[i]?demande:'Quelle heure est-il ?',
        reponse:place[i]?'A':'B',suite:afficherHeure?a:b,solution:afficherHeure?b:a}
    }
    if(id===162){
      const a='… '+maintenant+'.',b=action+' … '+horaire+'.'
      return premier[i]?{ref,question:a,reponse:'Il est',suite:b,solution:'à'}
        :{ref,question:b,reponse:'à',suite:a,solution:'Il est'}
    }
    if(id===163)return {ref,question:constat,reponse:action+' à '+maintenant+'.',suite:action}
    if(id===164)return {ref,question:action+' il est '+horaire+'.',reponse:annonce}
    return {ref,question:'Maintenant · '+maintenant,reponse:constat,suite:action+' · '+horaire,solution:annonce}
  })
  return series<LigneHeure>('heureInvitation-g'+id,lignes,n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite??'',r.solution??''].slice(0,champs[id].length),
    (r,[question,reponse,suite,solution])=>({...r,question,reponse,suite,solution}),
    1,([question,reponse,suite,solution])=>{
      if(id===161 && (!/^[AB]$/.test(reponse)||suite===solution))return 'Gardez deux répliques distinctes et choisissez A ou B.'
      if(id===162 && ([question,suite].some(s=>s.split('…').length!==2)||
        ![reponse,solution].includes('à')||![reponse,solution].includes('Il est')))
        return 'Gardez un seul signe « … » par message. Utilisez une fois « Il est » et une fois « à ».'
    })
}
