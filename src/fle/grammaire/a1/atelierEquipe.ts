import {createRng,shuffle} from '@/math/rng'
import {series} from '../../comprehension/practice'
import {feminine} from '../../vocabulaire/description'
import {debutAtelier,etape} from './parcours'

// Personne ou groupe, reprise, adjectif, réplique, action observée, qualité commune des bénévoles.
const scenes=`Nina|Elle|serviable|Je peux porter votre sac ?|aide une voisine à monter ses courses.|patient
Léo|Il|bavard|Encore une histoire avant la pause !|parle pendant toute la pause.|joyeux
Mila et Nora|Elles|patient|Prenez votre temps, nous attendons.|attendent leur tour sans protester.|gentil
Sam et Ali|Ils|poli|Bonjour Madame, merci de nous recevoir.|saluent la directrice en arrivant.|souriant
Sara|Elle|timide|Je préfère lire devant toi seulement.|n’ose pas lire devant la classe.|doux
Yves|Il|attentif|Je note chaque étape de votre explication.|écoute les consignes et prend des notes.|travailleur
Tom et Yan|Ils|impatient|On part quand ? Maintenant ? Tout de suite ?|demandent dix fois quand le bus arrive.|nerveux
Luz et Hana|Elles|souriant|Un sourire pour chaque client !|accueillent chaque visiteur avec un sourire.|poli
Noé|Il|gentil|Voici une soupe pour toi, tu es malade.|apporte une soupe à son ami malade.|serviable
Lila|Elle|calme|Le train est en retard. Inutile de courir.|parle tranquillement malgré le retard du train.|patient
Jin et Éric|Ils|nerveux|Nos mains tremblent avant le concert.|se rongent les ongles avant le spectacle.|timide
Eva et Mona|Elles|travailleur|Nous révisons tous les soirs après le travail.|étudient une heure chaque soir.|attentif
Amir|Il|doux|Tout doucement, voici ton lait, petit chat.|caresse le chat sans lui faire peur.|calme
Inès|Elle|joyeux|Quelle bonne nouvelle ! Je vais danser !|chante de joie en ouvrant sa lettre.|souriant
Luc et Marc|Ils|impoli|Arrêtez de parler, nous passons devant vous !|passent devant les autres sans demander.|impatient
Rose et Elsa|Elles|attentif|Nous avons entendu le changement de salle.|écoutent bien le message au micro.|patient
Salim|Il|patient|Je peux expliquer une quatrième fois.|répète la règle sans se fâcher.|doux
Julia|Elle|poli|Excusez-moi, je peux entrer ?|demande la permission avant d’entrer.|gentil
Rita et Anna|Elles|gentil|Nous avons gardé une part de gâteau pour vous.|gardent un dessert pour leur collègue.|serviable
Tim et Joël|Ils|serviable|Votre vélo est lourd. Nous allons le monter.|montent le vélo de leur voisin.|gentil
David|Il|souriant|Sur mes photos, je souris toujours.|sourit sur toutes les photos.|joyeux
Kim|Elle|impatient|Vite, ouvrez la porte !|veut entrer avant l’ouverture du magasin.|nerveux
Léa et Maya|Elles|bavard|Nous discutons tous les jours pendant une heure.|discutent longtemps au téléphone.|souriant
Pablo et Jim|Ils|calme|Du calme, nous avons encore assez de temps.|gardent leur calme pendant la panne.|patient
Sami|Il|timide|Je rougis quand je me présente.|rougit quand il parle à un inconnu.|attentif
Alma|Elle|travailleur|Je prépare chaque cours à la maison.|prépare tous ses exercices à l’avance.|patient
Zoé et Lou|Elles|doux|Parlons tout bas pour ne pas réveiller le bébé.|bercent le bébé avec tendresse.|gentil
Hugo et Loïc|Ils|joyeux|Bravo ! Chantons tous pour la victoire !|rient et chantent après le match.|souriant
Lina|Elle|nerveux|J’ai peur de rater mon entretien.|tremble avant son entretien.|timide
Raoul|Il|impoli|Je parle quand je veux, même si tu parles !|coupe la parole à tout le monde.|impatient
Nils et Tao|Ils|attentif|Nous avons vu une petite erreur sur le plan.|repèrent une erreur dans le plan.|travailleur
Ambre et Anne|Elles|calme|La salle est pleine. Restons tranquilles.|parlent sans crier dans la salle pleine.|doux
Rami|Il|travailleur|Après mon stage, je termine mes devoirs.|termine toujours ses devoirs après son stage.|attentif
Mina|Elle|serviable|Vous cherchez la poste ? Je vous accompagne.|accompagne une touriste à la poste.|poli
Mia et Aya|Elles|timide|Nous préférons écouter sans prendre la parole.|restent en retrait dans le nouveau groupe.|calme
Jules et Ivan|Ils|gentil|Voici des fleurs pour te remercier.|offrent des fleurs à la gardienne.|souriant
Max|Il|joyeux|Je suis tellement content de vous revoir !|saute de joie au retour de ses amis.|bavard
Fatou|Elle|attentif|J’écoute les horaires avant de choisir mon bus.|écoute tous les horaires annoncés.|calme
Yara et Iris|Elles|impatient|Pourquoi la file avance si lentement ?|veulent être servies tout de suite.|nerveux
Marc et Jules|Ils|patient|Pas de problème, recommençons le jeu.|expliquent le jeu plusieurs fois sans se fâcher.|serviable
Rosa|Elle|doux|Je vais mettre ce pansement sans te faire mal.|soigne la main de son fils avec délicatesse.|patient
Liam|Il|nerveux|Je ne tiens pas en place avant le départ.|marche de long en large avant son vol.|impatient
Ada et Lise|Elles|poli|Merci pour le repas. Bonne soirée !|remercient la famille avant de partir.|gentil
Émile et Paul|Ils|bavard|Nous avons encore mille choses à raconter.|racontent toute leur journée dans le bus.|joyeux
Nadia|Elle|souriant|Je vous accueille avec mon plus beau sourire.|sourit à chaque nouvelle personne.|serviable
André|Il|calme|Le colis est perdu. Cherchons une solution.|cherche une solution sans élever la voix.|attentif
Louise et Pia|Elles|impoli|Laissez-nous passer ! On ne fait pas la queue !|bousculent les autres dans la file.|impatient
Ken et Omar|Ils|travailleur|Nous faisons tous les exercices, même les derniers.|finissent le travail même quand il est tard.|patient
Maya|Elle|gentil|Ce livre est pour toi. Tu en as besoin.|offre son livre à une camarade.|doux
Ari|Il|poli|Pardon, pourriez-vous me laisser passer ?|demande le passage avec respect.|souriant`.split('\n').map(s=>s.split('|'))

function forme(base:string,pronom:string){
  const mot=pronom.startsWith('Elle') ? feminine[base]??base : base
  return mot+(pronom.endsWith('s')&&!/[sx]$/.test(mot)?'s':'')
}
const contraste:Record<string,string>={
  patient:'impatient',impatient:'patient',poli:'impoli',impoli:'poli',calme:'nerveux',
  nerveux:'calme',bavard:'timide',timide:'bavard',joyeux:'nerveux',gentil:'impoli',
  travailleur:'bavard',attentif:'impatient',serviable:'impoli',doux:'impatient',souriant:'nerveux',
}
const gestes:Record<string,[string,string]>={
  impatient:['veut passer tout de suite.','veulent passer tout de suite.'],
  patient:['attend sans protester.','attendent sans protester.'],
  poli:['dit toujours merci.','disent toujours merci.'],
  impoli:['coupe la parole aux autres.','coupent la parole aux autres.'],
  nerveux:['tremble avant de parler.','tremblent avant de parler.'],
  calme:['parle sans élever la voix.','parlent sans élever la voix.'],
  timide:['n’ose pas parler au groupe.','n’osent pas parler au groupe.'],
  bavard:['parle pendant tout le cours.','parlent pendant tout le cours.'],
}
function personne(ref:number){
  const [nom,p,base,parole,geste,commun]=scenes[ref]
  const pluriel=p.endsWith('s'), elle=p.startsWith('Elle')
  const seul=elle?'Elle':'Il', groupe=seul+'s'
  const premier=nom.split(' et ')[0]
  const partenaire=(elle?['Élodie','Lilou','Ingrid','Sana','Nora']:['Karim','Amin','Clément','Louis','Idriss'])[ref%5]
  const duo=pluriel?nom:nom+' et '+partenaire
  const qualite=forme(base,p), verbe=pluriel?' sont ':' est '
  const adjectif=p+verbe+qualite+'.'
  const autre=pluriel?seul:groupe
  const nouveau=pluriel?premier:duo
  const correction=nouveau+(pluriel?' est ':' sont ')+forme(base,autre)+'.'
  const erreur=[elle?p.replace('Elle','Il'):p.replace('Il','Elle'),autre]
    .map(q=>forme(base,q)).find(mot=>mot!==qualite)!
  return {ref,nom,p,base,parole,geste,commun,premier,duo,qualite,verbe,adjectif,nouveau,correction,erreur,
    possible:premier+' est '+forme(base,seul)+'. '+duo+' sont '+forme(commun,groupe)+'.'}
}
const champs:Record<number,string[]>={
  121:['Réplique et adjectif','Lettre du portrait','Portrait A','Portrait B'],
  122:['Récit','Personne ou groupe','Pronom de reprise'],
  123:['Début de phrase','Adjectif accordé','Masculin singulier'],
  124:['Phrase initiale','Phrase transformée','Nouveau sujet'],
  125:['Témoignage à corriger','Phrase corrigée'],
  126:['Premier bénévole et adjectif','Exemple de réponse','Les deux bénévoles et adjectif'],
}
export function pratiqueEquipe(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('caractere',id)!
  const ordre=shuffle(createRng(draw),scenes.map((_,i)=>i))
  const debut=(start??debutAtelier('caractere',id))%ordre.length
  const rng=createRng(draw+id*11981)
  const lettres=Array.from({length:25},()=>shuffle(rng,['A','B'])).flat()
  const lignes=ordre.slice(debut).concat(ordre.slice(0,debut)).map((ref,i)=>{
    const {nom,p,base,parole,geste,commun,premier,duo,qualite,verbe,adjectif,nouveau,correction,erreur,possible}=personne(ref)
    const phrase=nom+verbe+qualite+'.'
    if(id===121) {
      const juste=nom+' · '+geste
      const noms=scenes.filter(([n,q])=>q===p && !n.split(' et ').some(prenom=>nom.split(' et ').includes(prenom)))
      const autre=noms[ref%noms.length][0]+' · '+gestes[contraste[base]][p.endsWith('s')?1:0]
      const a=lettres[i]==='A'
      return {ref,question:'« '+parole+' » · '+base,reponse:lettres[i],suite:a?juste:autre,fin:a?autre:juste}
    }
    if(id===122)return {ref,question:nom+' '+geste+' '+adjectif,reponse:nom,suite:p}
    if(id===123)return {ref,question:nom+' '+geste+' '+p+verbe.trimEnd(),reponse:qualite,suite:base}
    if(id===124)return {ref,question:phrase,reponse:correction,suite:nouveau}
    if(id===125)return {ref,question:nom+verbe+erreur+'.',reponse:phrase}
    return {ref,question:premier+' · '+base,suite:duo+' · '+commun,reponse:possible}
  })
  return series<LigneEquipe>('caractere-g'+id,lignes,n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite??'',r.fin??''].slice(0,champs[id].length),
    (r,[question,reponse,suite,fin])=>({...r,question,reponse,suite,fin,personnalise:question!==r.question || suite!==r.suite}),
    1,([question,reponse,suite])=>{
      if(id===121 && !/^[AB]$/.test(reponse))return 'Indiquez A ou B.'
      if(id===122 && (!question.includes(reponse)||!question.includes('. '+suite+' ')))
        return 'Gardez le groupe et le pronom de la deuxième phrase dans le récit.'
    })
}
export type LigneEquipe={ref:number,question:string,reponse:string,suite?:string,fin?:string,personnalise?:boolean}

// Le prénom et l’adjectif peuvent être édités. Pour une ancienne fiche sans
// séparateur, conserver la lettre comme corrigé de l’activité de repérage.
export function phraseEquipe(r:LigneEquipe) {
  const choix=r.reponse==='A'?r.suite:r.fin
  const base=r.question.split(' · ').at(-1)!
  if(!choix?.includes(' · ') || !Object.hasOwn(contraste,base))return r.reponse
  const nom=choix.split(' · ')[0]
  const p=scenes[r.ref][1]
  return r.reponse+' · '+nom+(p.endsWith('s')?' sont ':' est ')+forme(base,p)+'.'
}

export function membres(r:LigneEquipe,duo:boolean) {
  if(r.personnalise)return
  const {p,nom,duo:binome}=personne(r.ref)
  const noms=duo?binome:nom
  return {prenoms:noms.split(' et '),feminin:p.startsWith('Elle')}
}
