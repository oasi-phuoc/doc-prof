import type { Activity, Questions, Scenario, Session } from './parcours'

type Pair = [string,string]
type Four<T> = [T,T,T,T]
export type Workshop = Omit<Scenario,'words'|'theme'|'sessions'|'transfer'|'reading'|'listening'> & {
  lexicon:Four<[word:string,path:string,clue:string]>
  titles?:Partial<Record<'listening'|'read'|'writing'|'dialogue',string>>
  readFirst?:boolean
  dialogueFirst?:boolean
  listen:{
    scene:1|2|3|4, script:string, questions:[Pair,Pair,Pair,Pair,Pair],
    sounds:[Pair,Pair,Pair]
  }
  document:{title:string, clocks?:[label:string, time:string][], table?:{head:string[], rows:string[][]}, text:string, questions:Four<Pair>, decision:Pair}
  language:{title:string, rule:string, practice:Four<Pair>, change:Pair, speak:Pair, tip:string}
  writing:{
    draft:Pair, fields:Questions, task:Pair,
    instruction?:string, title?:string, taskTitle?:string, review?:string,
    plan?:{instruction:string, rooms:[string,string,string,string,string]}
    map?:{image:string,alt:string,markers:[label:string,xPercent:number,yPercent:number][]}
  }
  dialogue:{lines:Four<string>, order:Four<number>, speakers:Pair, change:Pair}
  reuse:[alt:string,task:string,model:string]
  // Deux séances générées, ou un plan personnalisé de deux à quatre séances.
  guide:[Session,Session] | [Session,Session,Session] | [Session,Session,Session,Session] | {
    material?:string
    first:string, second:string, spot:string, hear:string, read:string, teach:string, check:string,
    props:string, support:string, game:string, challenge:string, result:string
  }
}

export function workshopActivities(w:Workshop):Activity[] {
  const input:Activity[] = w.readFirst ? ['read','listening'] : ['listening','read']
  const output:Activity[] = w.dialogueFirst ? ['dialogue','writing'] : ['writing','dialogue']
  return ['story','words',...input,'language',...output,'rehearsal','roles','review']
}

function course(w:Workshop, textOnly:boolean):Session[] {
  const g=w.guide
  if (Array.isArray(g)) return g
  const scenes=textOnly ? 'les scènes' : 'les images'
  const activities=workshopActivities(w)
  const page=(name:Activity)=>'F'+(activities.indexOf(name)+1)
  const reading:Session['steps'][number]=[15,'Lire',g.read,'Souligner les indices, puis justifier la décision à deux.','Duos · lecture · '+page('read')]
  const listening:Session['steps']=[
    [15,'Écouter',g.hear,'Identifier la demande. À la seconde écoute, noter les détails et comparer.','Seul puis duos · '+page('listening')],
    [10,'Distinguer','Dicter les trois éléments du guide en laissant une pause.','Entourer les mots entendus. Vérifier un doute à voix haute.','Duos · écoute · '+page('listening')],
  ]
  const writing:Session['steps'][number]=[15,'Écrire','Faire relire le document avant de corriger le brouillon.','Rectifier les erreurs, compléter les champs puis écrire le texte.','Seul puis duos · '+page('writing')]
  const dialogue:Session['steps'][number]=[10,'Enchaîner','Faire relier les questions aux réponses.','Ordonner les répliques et jouer une variante.','Duos · lecture · '+page('dialogue')]
  return [
    {
      title:'Comprendre la demande',goal:g.first,
      material:g.material ?? 'Feuilles 1 à 5, dialogue du guide et crayons. Utiliser uniquement des personnages fictifs.',
      steps:[
        [10,'Observer',g.spot,'Montrer un détail et mimer le geste du personnage.','Groupe · oral · F1'],
        [10,'Raconter','Accepter plusieurs hypothèses. Demander un indice pour la fin.','Ordonner '+scenes+' et raconter à tour de rôle.','Trios · oral · F1'],
        [10,'Choisir','Écrire au tableau les demandes du groupe.','Choisir un objectif et le dire à un partenaire.','Duos · oral · F2'],
        [10,'Nommer','Faire deviner un mot à partir de son image.','Associer les mots aux images puis vérifier avec les indices.','Duos · écrit · F2'],
        ...(w.readFirst ? [reading,...listening] : [...listening,reading]),
        [10,'Reformuler',g.teach,'Compléter les phrases et poser une question sans lire.','Duos · F5'],
      ],
      support:g.support,
      challenge:'Cacher le document. Faire retrouver une information en posant deux questions à un partenaire.',
      check:g.check,
    },
    {
      title:'Agir et vérifier',goal:g.second,
      material:'Feuilles 1 à 10 et cartes à découper. '+g.props,
      steps:[
        [10,'Rappeler','Montrer la deuxième scène et cacher les autres.','Rejouer la rencontre et rappeler le problème.','Duos · oral · F1'],
        ...(w.dialogueFirst ? [dialogue,writing] : [writing,dialogue]),
        [10,'Vérifier','Lire la phrase erronée. Attendre une correction précise.','Préparer quatre phrases. Corriger le détail puis cacher la feuille.','Duos · écrit et oral · F8'],
        [15,'Jouer','Donner une seule carte à chacun. Confier l’imprévu à C.','Jouer la scène. C note une réussite sans interrompre.','Trios · oral · F9'],
        [10,'Réagir',g.game,'Rejouer avec l’imprévu. Tourner les rôles pour que chacun joue A.','Trios · oral · F9',true],
        [10,'Transférer','Retirer les cartes. Montrer la nouvelle scène.','Jouer sans modèle et noter sa propre réponse.','Duos · oral · F10'],
        [10,'Évaluer','Reprendre les objectifs. Demander un exemple de progrès.','Comparer les bilans et choisir une phrase à réutiliser.','Seul · F2 et 10'],
      ],
      support:'Donner le début des phrases de la feuille 8. Au second essai, garder seulement les mots clés.',
      challenge:g.challenge,check:g.result,
    },
  ]
}

export function workshopScenario(id:string,theme:string,w:Workshop,textOnly=false):Scenario {
  const {lexicon,listen,document,reuse,...scenario}=w
  const [alt,task,model]=reuse
  return {
    ...scenario,theme,level:w.level ?? 'A1', sessions:course(w,textOnly), reading:document.questions,
    words:lexicon.map(([word,path,clue])=>[word,'/lib/images/'+path+'.webp',clue]),
    listening:{
      scene:listen.scene,script:listen.script,questions:listen.questions,expressions:true,
      choices:listen.sounds.map(([options])=>options),dictation:listen.sounds.map(([,answer])=>answer),
    },
    transfer:{image:'fle/fide/'+id+'-transfert',alt,task,model},
  }
}
