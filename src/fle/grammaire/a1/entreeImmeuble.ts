import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {etape,debutAtelier} from './parcours'
import {batiment} from './ordres'
import lexique from '../../dossier/banques.json'
import {lines,lower} from './support'

const lieux=lexique['a1-l06']
const affiches:[number,number,string,string][]=[
  [3,4,'Attendez la cabine.','Prenez une marche à la fois.'],
  [4,9,'Tenez la rampe.','Fermez les volets la nuit.'],
  [7,8,'Refermez le portail.','Rangez les vélos ici.'],
  [2,1,'Garez la voiture ici.','Laissez le courrier ici.'],
  [6,7,'Ouvrez la fenêtre pour aérer.','Refermez le portail du jardin.'],
  [9,5,'Baissez les volets la nuit.','Pliez la poussette.'],
  [11,12,'Attendez vos visiteurs dans le hall.','Tapez le code.'],
]
export const panneaux=affiches.map(([i,j,oui,non],index)=>({
  ref:index+1,texte:[oui,non],image:lieux[i].image,alt:lieux[i].word,
  autre:lieux[j].image,lieu:lieux[j].word,
}))

// Deux messages du concierge demandent deux réponses, jamais deux variantes
// de la même affiche. Le modèle de transformation est donné à l’étape 263.
export const motsDuGardien=[
  ['Une poussette bloque le hall.','ranger la poussette','Le portail est resté ouvert.','fermer le portail','Rangez la poussette.','Fermez le portail.'],
  ['Des vélos restent dehors.','mettre les vélos à la cave','Le sol est mouillé.','marcher lentement','Mettez les vélos à la cave.','Marchez lentement.'],
  ['Le passage est trop étroit.','déplacer les cartons','La boîte aux lettres est pleine.','retirer le courrier','Déplacez les cartons.','Retirez le courrier.'],
  ['La cabine est en panne.','prendre l’escalier','Le garage est vide.','éteindre la lumière','Prenez l’escalier.','Éteignez la lumière.'],
  ['Une voiture attend.','libérer l’entrée du garage','Le vent se lève.','baisser les volets','Libérez l’entrée du garage.','Baissez les volets.'],
  ['Les travaux commencent.','lire l’affiche du hall','Le couloir est encombré.','rentrer les chaussures','Lisez l’affiche du hall.','Rentrez les chaussures.'],
  ['Le code change.','noter le nouveau code','Il y a une odeur dans le hall.','ouvrir la fenêtre','Notez le nouveau code.','Ouvrez la fenêtre.'],
  ['La cave est commune.','indiquer le nom sur les affaires','Les cartons sont trop grands.','plier les cartons','Indiquez le nom sur les affaires.','Pliez les cartons.'],
  ['Une plante a soif.','arroser la plante du hall','Des feuilles couvrent les marches.','balayer l’escalier','Arrosez la plante du hall.','Balayez l’escalier.'],
  ['Le livreur est devant le bâtiment.','ouvrir la porte au livreur','Le passage doit rester libre.','laisser de la place dans le couloir','Ouvrez la porte au livreur.','Laissez de la place dans le couloir.'],
  ['Le tapis est neuf.','essuyer vos pieds','Il est tard.','parler doucement dans l’escalier','Essuyez vos pieds.','Parlez doucement dans l’escalier.'],
  ['Il y a des travaux dans le hall.','passer par la cour','La fête est finie.','ranger les tables','Passez par la cour.','Rangez les tables.'],
]
const racine='/lib/images/grammaire/fle/lexique/'
export const adjectifs=[
  ['poli','polie',lexique.qualites[0].image],
  ['patient','patiente',lexique.qualites[2].image],
  ['calme','calme',lexique.qualites[6].image],
  ['discret','discrète',racine+'adjectif-discret.webp'],
  ['aimable','aimable',lexique.qualites[10].image],
  ['serviable','serviable',racine+'adjectif-aimable.webp'],
]
export const contacts=[
  ['un ami que vous tutoyez','Sois','m'],['une amie que vous tutoyez','Sois','f'],
  ['un voisin que vous vouvoyez','Soyez','m'],['une voisine que vous vouvoyez','Soyez','f'],
  ['deux voisins','Soyez','mp'],['deux voisines','Soyez','fp'],
]
export const accordVoisin=(qualite:string,forme:string)=>{
  const adj=adjectifs.find(a=>a[0]===qualite)!
  return adj[forme[0]==='f'?1:0]+(forme.endsWith('p')?'s':'')
}
// Le geste du destinataire est explicite. Pour le conseil libre, plusieurs
// qualités conviennent. Seule la référence à la personne détermine l’accord.
export const gestes=lines(`
poli/Un nouveau voisin arrive. Dis bonjour./patient
patient/Le facteur cherche un nom. Laisse-lui le temps de lire./serviable
calme/La porte claque. Respire au lieu de crier./poli
serviable/Une dame porte des sacs. Propose de les porter./patient
patient/Un enfant apprend le code. Attends sans le presser./poli
poli/La clé est chez le concierge. Ajoute « s’il vous plaît »./discret
aimable/Les nouveaux locataires arrivent. Accueille-les avec un sourire./patient
discret/Le bébé dort. Marche sans bruit./serviable
calme/Une dispute commence. Parle sans te fâcher./serviable
patient/Le lave-linge est occupé. Attends ton tour./discret
serviable/Un visiteur ne trouve pas l’entrée. Montre-lui le chemin./patient
poli/La voisine prête un seau. Dis merci./calme
patient/La régie a du retard. Accepte d’attendre encore un peu./serviable
serviable/Le voisin déménage. Aide-le avec le canapé./discret
aimable/Les invités sonnent. Reçois-les chaleureusement./discret
discret/Un voisin téléphone. Ne répète pas ses paroles./serviable
discret/Il est minuit. Ferme doucement la porte./patient
calme/La boîte aux lettres est bloquée. Évite de t’énerver./poli
aimable/Une nouvelle famille arrive. Souhaite-lui la bienvenue./patient
patient/Les enfants cherchent leurs mots. Laisse-les finir./discret
calme/Le concierge est en colère. Réponds sans crier./serviable
aimable/Le gardien paraît fatigué. Adresse-lui un mot gentil./discret
serviable/Une locataire ne comprend pas une lettre. Lis-la avec elle./patient
poli/La concierge dit bonjour. Réponds à son bonjour./patient
serviable/Un voisin a oublié sa clé. Appelle le gardien pour lui./patient
discret/Une voisine se repose. Évite le bruit dans l’escalier./serviable
patient/La file avance lentement. Attends ton tour sans passer devant./serviable
aimable/Un voisin arrive seul à la fête. Invite-le à ta table./discret
serviable/Un monsieur cherche son bus. Regarde l’horaire avec lui./discret
calme/Le bruit est très fort. Compte jusqu’à dix avant de parler./poli
poli/Le gardien rapporte le balai. Remercie-le./patient
patient/La concierge explique le règlement. Attends la fin avant de parler./serviable
calme/La réunion est en retard. Ne te mets pas en colère./serviable
aimable/La nouvelle voisine se présente. Souris quand tu l’accueilles./patient
discret/Tout le monde dort déjà. Retire tes chaussures dans l’entrée./poli
serviable/La voisine a renversé de l’eau. Apporte un chiffon./patient
discret/La fête se termine tard. Quitte la salle en silence./serviable
poli/La régie attend une lettre. Commence par « Bonjour Madame »./patient
discret/La porte du voisin est ouverte. Évite de regarder chez lui./serviable
patient/Le livreur revient dans dix minutes. Attends son passage./serviable
aimable/Le gardien part en vacances. Souhaite-lui un bon séjour./patient
discret/Un bébé vient de s’endormir. Baisse la musique./serviable
poli/Le voisin a reçu un coup de coude. Excuse-toi./patient
calme/Un meuble bloque le passage. Garde ton sang-froid./poli
serviable/Un voisin marche avec des béquilles. Tiens la porte pour lui./discret
aimable/Une voisine est malade. Souhaite-lui de vite aller mieux./discret
patient/Le camion de déménagement tarde. Attends encore quelques minutes./poli
poli/Le rendez-vous à la régie se termine. Dis au revoir./patient
patient/Un voisin apprend à utiliser la machine. Laisse-le essayer./poli
calme/La clé tombe dans la cave. Reste tranquille./serviable
`).map((ligne,i)=>{
  const [qualite,geste,autre]=ligne.split('/')
  return {ref:i+1,qualite,geste,autre}
})
export const attentes=[
  ['La cabine est pleine. Le groupe veut passer devant tout le monde.','patient'],
  ['La machine n’est pas libre. Le groupe parle de plus en plus fort.','calme'],
  ['Une voisine âgée cherche sa carte. Le groupe proteste.','patient'],
  ['Le concierge ouvre le local. Le groupe oublie de lui dire bonjour.','poli'],
  ['La file passe devant la chambre du bébé. Le groupe fait du bruit.','discret'],
  ['Une personne attend avec des cartons. Le groupe peut l’aider.','serviable'],
  ['Le gardien est en retard. Le groupe se dispute.','calme'],
  ['Un visiteur rejoint la file. Personne ne lui sourit.','aimable'],
  ['Il reste cinq minutes avant le prochain bus. Le groupe trouve le temps long.','patient'],
  ['Une personne au guichet donne son adresse. Le groupe écoute.','discret'],
  ['Une poussette bloque la porte. Le groupe peut tenir la porte.','serviable'],
  ['La concierge donne les clés à chacun. Le groupe oublie de dire merci.','poli'],
]
const qualites=adjectifs.map(a=>a[0])
const qualite={label:'Qualité',choices:qualites}
const champs:Record<number,Field[]>={
  261:['Situation','Verbe avec vous','Suite de la consigne'],
  262:['Consigne du premier lieu','Consigne du second lieu'],
  263:['Situation','Verbe avec vous','Suite de la consigne'],
  264:['Premier problème','Première action','Second problème','Seconde action','Première affiche','Seconde affiche'],
  271:['Geste',qualite,{...qualite,label:'Autre qualité'}],
  272:['Situation',{label:'À qui parlez-vous ?',choices:contacts.map(t=>t[0])},qualite],
  273:[qualite,{label:'Avant',choices:['Monsieur','Madame','Messieurs','Mesdames']}],
  274:['Situation',{label:'Destinataires',choices:['deux voisins','deux voisines']},qualite],
}
export type Entree={ref:number,texte:string[],image?:string,alt?:string,autre?:string,lieu?:string}
function donnees(unit:string,id:number,draw:number,start?:number):Entree[]{
  const rng=createRng(draw)
  if(id===262)return shuffle(rng,panneaux)
  if(id===264)return shuffle(rng,motsDuGardien.map((texte,i)=>({ref:i+1,texte})))
  if(id===273)return shuffle(rng,qualites.flatMap((mot,i)=>['Monsieur','Madame','Messieurs','Mesdames'].map((titre,j)=>({ref:i*4+j+1,texte:[mot,titre]}))))
  if(id===274)return shuffle(rng,attentes.map(([situation,qualite],i)=>({ref:i+1,texte:[situation,(i+draw)%2?'deux voisins':'deux voisines',qualite]})))
  const debut=(start??debutAtelier(unit,id))%50
  if(id<270){
    const lignes=shuffle(rng,batiment.cases)
    return lignes.slice(debut).concat(lignes.slice(0,debut)).map(c=>{
      const situation=c.cue.split('. ')[0]+'.'
      const action=lower(c.answer),fin=c.gap.slice(2).replace(/ !$/,'')
      const ref=Number(c.id.split('/')[2])
      // Deux cartes de détail deviennent facultatives. Conserver le même geste.
      return {ref,texte:ref===49?['Le mur du jardin penche.','montrez','le mur au concierge']:[situation,action,fin.replace('sur la façade','à l’entrée').replace('la façade','l’entrée').replace('le fourgon devant le garage','le fourgon sur la place libre')]}
    })
  }
  const liste=shuffle(rng,gestes)
  return liste.slice(debut).concat(liste.slice(0,debut)).map(({ref,geste,qualite,autre},i)=>{
    const situation=geste.split('. ')[0]+'.'
    return {ref,texte:id===271?[geste,qualite,autre]:[situation,contacts[(i+draw)%contacts.length][0],qualite]}
  })
}
export function pratiqueEntree(unit:string,id:number,draw:number,n?:number,start?:number){
  const donneesAtelier=donnees(unit,id,draw,start)
  const resultat=series(unit+'-g'+id,donneesAtelier,n??etape(unit,id)![2],champs[id],r=>r.texte,(r,texte)=>({...r,texte}),1,
    v=>{
      for(const [i,c] of champs[id].entries())if(typeof c!=='string'&&!c.choices.includes(v[i]))return 'Choisissez une valeur de la liste.'
      if((id===271||id===262)&&v[1]===v[id===271?2:0])return 'Choisissez deux propositions distinctes.'
      if((id===261||id===263)&&/^vous /i.test(v[1]))return 'Écrivez le verbe seul sans le sujet.'
    })
  resultat.pool.preview=([a,b,c],i)=>id===262?donneesAtelier[i].alt+' · '+a+' / '+donneesAtelier[i].lieu+' · '+b:id===273?b+' · '+a:id===272||id===274?a+' · '+b:id===271?a:a+' · '+b+' '+c
  return resultat
}
