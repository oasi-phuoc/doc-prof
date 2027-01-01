import { identitySentences } from '../../identite-pratique'
import { banque, cas, indices, marques, mélange, nom, type Cas } from './principes'

const annotations=[
  ...identitySentences.map(r=>r.slice(0,3)),
  ['Nous','habitons','à Sion'],['Je','donne','mon adresse'],['Il','note','le prénom de Lina'],
  ['Vous','habitez','en Suisse'],['Tu','demandes','mon nom'],['On','vérifie','les passeports'],
  ['Elle','signe','la carte'],['Ils','remplissent','un formulaire'],['Sara','porte','un badge'],
  ['Je','comprends','la question'],['Léo','lit','la fiche'],['Nous','présentons','notre amie'],
  ['Tu','indiques','ta date de naissance'],['Elles','montrent','leurs papiers'],['Vous','parlez','arabe'],
  ['Elles','ont','une carte de séjour'],['Ma mère','travaille','à Genève'],['Mon ami','a','vingt ans'],
  ['Le professeur','demande','le nom de famille'],['Les élèves','écrivent','leur adresse'],
  ['La secrétaire','prépare','un dossier'],['Mia et Sara','parlent','italien'],['Le voisin','connaît','mon prénom'],
  ['La voisine','montre','son permis'],['Les deux amis','ont','le même âge'],['Nous','épelons','notre nom'],
  ['L’employé','corrige','mon adresse'],['Tu','répètes','ton numéro'],['Le guichet','ouvre','à huit heures'],
  ['Les amis de Paul','viennent','de France'],
]
const questions=[
  ['Comment vous appelez-vous ?','rpvp'],['Comment vous nommez-vous ?','rpvp'],
  ['Quel âge avez-vous ?','dnvp'],['Quel âge as-tu ?','dnvp'],
  ['Quelle langue parlez-vous ?','dnvp'],['Quelle langue parles-tu ?','dnvp'],
  ['Quel est votre prénom ?','dvdn'],['Quel est ton nom ?','dvdn'],
  ['Quelle est votre adresse ?','dvdn'],['Quelle est ta nationalité ?','dvdn'],
  ['Où habitez-vous maintenant ?','rvpr'],['Où travailles-tu maintenant ?','rvpr'],
  ['Comment épelez-vous Martin ?','rvpn'],['Où êtes-vous né ?','rvpv'],
]
const lieux=['Sion','Berne','Genève','Lausanne','Zurich','Bâle','Bienne','Fribourg','Vevey','Lucerne']
const familles=['Favre','Rey','Brun','Rossi','Lopez','Meyer','Silva','Dubois','Berger','Sow']
const langues=['français','arabe','anglais','allemand','italien','portugais','espagnol','turc','grec','polonais']

// Les noms, les données et les échanges sont fictifs. Les questions varient
// avec l’information manquante et les réponses gardent le registre demandé.
function fiche(i:number) {
  const prenom=nom(i), famille=familles[(i+Math.floor(i/10))%10], complet=prenom+' '+famille
  const ville=lieux[(i*3+Math.floor(i/10))%10], langue=langues[(i*7+Math.floor(i/10))%10]
  const age=(21+i%37)+' ans', numero='079 000 00 '+String(i).padStart(2,'0')
  const email='cours'+(i+1)+'@example.org'
  const date=(i%26===0?'1er':String(1+i%26))+' mars '+(1965+i%40)
  return [
    ['Nom complet',complet,'Comment vous appelez-vous ?','Je m’appelle '+complet+'.'],
    ['Âge',age,'Quel âge avez-vous ?','J’ai '+age+'.'],
    ['Prénom',prenom,'Quel est votre prénom ?','Mon prénom est '+prenom+'.'],
    ['Nom',famille,'Quel est votre nom de famille ?','Mon nom est '+famille+'.'],
    ['Domicile',ville,'Où habitez-vous ?','J’habite à '+ville+'.'],
    ['Langue',langue,'Quelle langue parlez-vous ?','Je parle '+langue+'.'],
    ['Courriel',email,'Quelle est votre adresse mail ?','Mon courriel est '+email+'.'],
    ['Téléphone',numero,'Quel est votre numéro de téléphone ?','Mon numéro est le '+numero+'.'],
    ['Date de naissance',date,'Quelle est votre date de naissance ?','Ma date de naissance est le '+date+'.'],
    ['École','École du Lac','Dans quelle école étudiez-vous ?','Je vais à l’école du Lac.'],
  ]
}
const paires=indices(10).flatMap(i=>indices(i).map(j=>[i,j]))
  .filter(([a,b])=>!([2,3].includes(a)&&b===0 || a===8&&b===1))
const casAccueil=paires.concat([[1,0],[3,2],[4,0],[5,2],[6,3],[7,2],[8,3],[9,4]])
const nomsChamps=['nom complet','âge','prénom','nom de famille','domicile','langue','courriel','numéro de téléphone','date de naissance','école']
function questionBadge(i:number,seed:number){
  const f=fiche(i),p=i%5
  const personnes=['Tu','Vous','Elle','Il','Je']
  const verbes=[['as','t’appelles','es'],['avez','vous appelez','êtes'],['a','s’appelle','est'],['a','s’appelle','est'],['ai','m’appelle','suis']][p]
  // Garder le nom cohérent avec le genre indiqué.
  const nomCarte=nom(i+(p===2&&i%2===1||p===3&&i%2===0?1:0))+' '+f[3][1]
  const place=lieux[i%10]
  const nomVille='à '+place
  const situations=[
    ['Âge',f[1][1],0],['Nom complet',nomCarte,1],['Lieu',nomVille,2],
    ['Prénom',nomCarte.split(' ')[0],1],['Carte','une carte d’identité',0],
    ['Lieu','au guichet de '+place,2],['Document','un passeport',0],
    ['Lieu','à l’école de '+place,2],['Dossier','un numéro de dossier',0],
    ['Lieu','à la commune de '+place,2],
  ] as const
  const [titre,info,n]=situations[Math.floor(i/5)]
  const sujet=p===4&&n===0?'J’':personnes[p]
  return cas(i,[marques(nomCarte,titre+' · '+info),verbes[n],sujet+(sujet==='J’'?'':' ')+'… '+info+'.',...mélange(seed+i*97,verbes)])
}
export function identite(id:number,seed:number):Cas[] {
  if(id===1010)return banque(50,i=>questionBadge(i,seed))
  if(id===1011)return annotations.map(([s,v,c],i)=>cas(i,[s+' '+v+' '+c+'.',s,v]))
  if(id===1013)return questions.map(([q,c],i)=>cas(i,[q],[],c))
  if(id===1015)return banque(50,i=>{
    const fiches=fiche(i)
    const [cle,,question,rep]=fiches[(i+7)%10]
    const [titre,donnee]=fiches[(i+2)%10]
    return cas(i,[titre+' · '+donnee,question,cle,rep])
  })
  return casAccueil.map(([a,b],i)=>{
    const f=fiche(i)
    const [cle,val,q,rep]=f[a],[cle2,val2,q2,rep2]=f[b]
    if(id===1014)return cas(i,[cle+' · '+val,rep,cle2+' · '+val2,rep2,q,q2])
    const phrase=(k:number,info:string)=>([5,8].includes(k)?'Ma':'Mon')+' … est '+(k===4?'à ':k===7||k===8?'le ':k===1?'de ':'')+info+'.'
    return cas(i,[phrase(a,val),nomsChamps[a],phrase(b,val2),nomsChamps[b]])
  })
}
