import { ateliersPersonnalises } from './ateliersPersonnalises'
import { fleTypes } from '../catalog'
import { lessonB1 } from '../b1/programme'
import pictures from '../a2/words.json'
import { chapter, unitFor, wordBank } from '../dossier/parcours'
import { describe } from '../entrainement/lexique'
import { objectives } from '../entrainement/plan'
import { missions, type MissionId, type Mission } from './catalogue'
import type { Workshop } from './workshop'
import { dinnerListening, invitationDiner } from './invitation'
import { cinema, cinemaListening } from './cinema'
import { jardin, gardenListening } from './repas'
import { annulation, cancelListening } from './annulation'
import { parc, parcListening } from './parc'

type Pair = [string,string]
type Prepared = Workshop & {theme:string,languageTitle:string}
const names = [['Inès','Léo'],['Sam','Nora'],['Yara','Alex'],['Tom','Léa'],['Zoé','Amir']]
const orders:Workshop['dialogue']['order'][]=[[3,1,4,2],[2,4,1,3],[4,1,3,2],[3,2,4,1],[2,3,1,4]]
const channels=[['un SMS','un courriel'],['un courriel','un appel'],['un appel','un SMS']]
const banks=new Map<string,Workshop['lexicon'][number][]>()

// Chaque paire oppose une expression prononcée à un distracteur absent de la piste.
const timeSounds:Workshop['listen']['sounds'][]=[
  [['au café / au marché','au café'],['cinq minutes / quinze minutes','quinze minutes'],['en terrasse / en salle','en terrasse']],
  [['le dernier bus / le premier bus','le premier bus'],['six heures dix / six heures cinq','six heures dix'],['les clés / les valises','les valises']],
  [['mon téléphone / ma montre','mon téléphone'],['la petite aiguille / la grande aiguille','la grande aiguille'],['sur le six / sur le trois','sur le six']],
  [['ce soir / ce matin','ce matin'],['près de la gare / près du parc','près de la gare'],['ton âge / ton nom','ton nom']],
  [['demain / dimanche','demain'],['le premier service / le dernier service','le premier service'],['une carte / une copie','une copie']],
]
const clinicHours:Workshop['document']={
  title:'Permanences médicales · Heures d’ouverture',
  clocks:[['Le centre','10h00'],['Le lac','11h00']],
  text:'Tom, les deux permanences ferment à midi. Choisis celle qui est ouverte à dix heures. Confirme ton rendez-vous par SMS. Léa',
  questions:[['À quelle heure ouvre la permanence du centre ?','À dix heures.'],
    ['Quand ouvre celle du lac ?','À onze heures.'],['À quelle heure ferment les deux permanences ?','À midi.'],
    ['Comment Tom doit-il confirmer son rendez-vous ?','Par un SMS.']],
  decision:['Tom arrive à dix heures. Où va-t-il ? Pourquoi ?','Au centre. La permanence du lac est encore fermée.'],
}

function vocabulary(unit:string,position:number,item:Mission):Workshop['lexicon'] {
  let pool=banks.get(unit)
  if(!pool) {
    const b1=lessonB1(unit)
    const course=fleTypes.find(t=>unitFor(t)===unit)?.lesson
    const cards=b1 ? b1.words.map(word=>({word,image:pictures[word][0]})) :
      course && course!=='B1' ? wordBank(course,unit) : []
    pool=[]
    for(const card of cards){
      const {image,label,gloss}=describe(card)
      if(!gloss || !image?.startsWith('/lib/images/') || !image.endsWith('.webp')) continue
      if(pool.some(([word])=>word===label)) continue
      pool.push([label,image.slice(12,-5),gloss])
    }
    if(pool.length<4) throw new Error('Lexique incomplet pour '+unit)
    banks.set(unit,pool)
  }
  const context=[item.title,item.question,item.answer,item.detail].join(' ').toLowerCase()
  const matches=(word:string)=>Number(context.includes(word.replace(/^(le |la |les |l’|une? )/,'').toLowerCase()))
  const start=position*3%pool.length
  const sorted=[...pool.slice(start),...pool.slice(0,start)].sort(([a],[b])=>matches(b)-matches(a))
  return [sorted[0],sorted[1],sorted[2],sorted[3]]
}

function language(unit:string,index:number,speak:Pair,item:Mission):Workshop['language'] {
  const course=chapter(unit)
  const target=objectives.get(unit)
  if(course && target){
    const exercises=course.exercises
    const practice=(i:number):Pair=>{
      const [prompt,answer,other]=exercises[(index+i)%exercises.length]
      const choices=(i+index)%2 ? [other,answer] : [answer,other]
      return [prompt+' ('+choices.join(' / ')+')',prompt.replace('…',answer)]
    }
    const [sentence,subject,model]=target.changes[index%target.changes.length]
    return {title:course.heading,rule:course.rule,
      practice:[practice(0),practice(1),practice(2),exercises.length>=4?practice(3):['Les cours commencent … mai. (au / en)','Les cours commencent en mai.']],
      change:['Reprenez la phrase avec « '+subject+' ». '+sentence,model],speak,tip:course.example}
  }
  const b1=lessonB1(unit)!
  const [title,rule,phrase,answer,example]=b1.points[index%b1.points.length]
  const filled=example.replaceAll(/[\[\]]/g,'')
  const [first,second]=b1.expressions
  return {title,rule,practice:[
    [phrase,answer],[example.replace(/\[.*?\]/g,'…'),filled],
    ['Quelle expression signifie « '+first[1]+' » ?',first[0]],
    ['Quelle expression signifie « '+second[1]+' » ?',second[0]],
  ],change:['Rapportez cette réponse en commençant par « La personne précise que… ». « '+item.detail+'. »',
    'La personne précise que le point à retenir est le suivant. '+item.detail+'.'],
    speak,tip:filled}
}

export function prepareMission(id:MissionId):Prepared {
  const {unit,position:i,item,transfer}=missions.get(id)!
  // La bibliothèque réunit des activités de plusieurs leçons, sans chapitre propre.
  const library=unit==='fle-b1-communication'
  const sourceUnit=library ? ['fle-b1-l09','fle-b1-l13','fle-b1-l07','fle-b1-l11','fle-b1-l08'][i] : unit
  const chapterB1=lessonB1(sourceUnit)
  const level=chapterB1?'B1':unit.includes('A2') || unit.startsWith('a2-')?'A2':'A1'
  const theme=library ? 'Communication' : chapterB1?.title ?? chapter(unit)!.title
  const {title,question,answer,alternative,detail}=item
  const [a,b]=item.speakers ?? names[i]
  const [channel,other]=channels[i%channels.length]
  const simple=level==='A1'
  const argument=level==='B1'
  const confirm=answer+'. '+detail+'.'
  const decision=argument?'Écartez une autre proposition et expliquez votre raisonnement.':simple?'Confirmez la réponse.':'Ajoutez une précision utile.'
  const report=argument ? 'Nous écartons la proposition « '+alternative+' ». Nous retenons « '+answer+' ». '+detail+'.' : confirm
  const lines:Workshop['dialogue']['lines']=[question,'Je vérifie. '+answer+'.',
    'J’avais noté « '+alternative+' ». C’est juste ?','Non. '+confirm]
  const exchange=item.exchange ?? (argument ? [
    'Bonjour. '+question,
    'Voici ce que je propose. '+answer+'.',
    'Je voudrais revenir sur la première idée. '+alternative+'. Pourquoi l’écarter ?',
    detail+'.',
    'Dans ce cas, je comprends mieux votre point de vue. Comment informer les autres ?',
    'Par '+channel+'. Il faudrait aussi expliquer ce qui a motivé notre décision.',
    'Très bien, je prépare un résumé.',
  ] : [
    'Bonjour ! '+question,
    'Bonjour. '+answer+'.',
    'Pardon, j’ai compris « '+alternative+' ».',
    'Non. '+confirm,
    argument?'Je comprends mieux. Comment prévenir les autres ?':'D’accord. Comment confirmer ?',
    'Par '+channel+'.',
    'Merci, je le fais maintenant.',
  ])
  const source=['Note de '+b,'Message de '+b,'Carnet de '+b,'Courriel de '+b,'Fiche de liaison'][i]
  const help=simple?'Bonjour.　·　Je voudrais savoir…　·　Pardon ?　·　C’est bien ça ?　·　Merci !':
    'Si je comprends bien…　·　Je pensais que…　·　Pourriez-vous préciser ?　·　Nous retenons donc…'
  const [first,second,third,last] = item.scenes ?? []
  const grammar=language(sourceUnit,i,['Posez la question « '+question+' » et donnez une réponse précise.',question+' — '+confirm],item)
  const workshop:Prepared={
    level,theme,languageTitle:'Je choisis la bonne forme',language:grammar,
    readFirst:i===1 || i===3, dialogueFirst:i%2===0,
    titles:{listening:'J’écoute '+a+' et '+b,read:'Je vérifie les informations',dialogue:'Je retrouve le fil du dialogue',writing:'Je confirme par écrit'},
    start:'Votre mission · '+title+'. '+a+' a un doute. Aidez les deux personnes à se comprendre.',
    scenes:[
      first ?? a+' prépare une question pour '+b+'.',
      second ?? a+' demande à '+b+' « '+question+' »',
      third ?? 'Après la réponse, '+a+' demande de répéter un détail.',
      last ?? b+' précise sa réponse. '+a+' remercie '+b+'.',
    ], order:orders[i],firstClue:item.firstClue ?? a+' prépare sa question avant de parler à '+b+'.',
    goals:['Je peux poser une question précise.','Je peux repérer une erreur.',argument?'Je peux défendre un choix malgré une objection.':'Je peux demander une précision.','Je peux transmettre la réponse.'],
    priority:'Je veux apprendre à '+title.charAt(0).toLowerCase()+title.slice(1)+'.',
    lexicon:vocabulary(sourceUnit,i,item),
    listen:{scene:2,script:exchange.map((text,n)=>(n%2?b:a)+' — '+text).join('\n'),
      questions:[
        ['Quelle question entendez-vous au début ?',question],
        [argument?'Quelle est la proposition de départ de la deuxième personne ?':'Quelle réponse donne la deuxième personne ?',answer+'.'],
        [argument?'Quelle première idée est discutée ?':'Quel détail est mal compris ?',alternative+'.'],
        [argument?'Quel élément justifie la réponse ?':'Quelle précision donne la deuxième personne ?',detail+'.'],
        [argument?'Comment informer les autres ?':'Comment faut-il confirmer ?', 'Par '+channel+'.'],
      ], sounds:unit==='heureInvitation' ? timeSounds[i] : [[answer+' / '+alternative,answer],[other+' / '+channel,channel],['je vérifie / je répète',i%2?'je vérifie':'je répète']]},
    document:id==='atelier-heureInvitation-4' ? clinicHours : {title:source,text:'Pour '+a+' · '+question+'\n'+detail+'. Merci de confirmer par '+channel+'.',
      table:{head:['Première note','Après vérification'],rows:[[alternative,answer]]},
      questions:[['À qui s’adresse la note ?',a+'.'],['Que disait la première note ?',alternative+'.'],
        ['Quelle est la réponse après vérification ?',answer+'.'],['Comment confirmer ?', 'Par '+channel+'.']],
      decision:['Quelle information faut-il garder ? '+decision,report]},
    writing:{draft:[alternative+'. Confirmation par '+other+'.',answer+'. Confirmation par '+channel+'.'],
      fields:[['Destinataire',a],['Réponse',answer],['Précision',detail],['Contact',channel]],
      task:['Écrivez à '+a+'. Reprenez la réponse vérifiée. '+decision,'Bonjour '+a+', je confirme. '+report+' Merci !'],
      review:'Comparez les deux messages. La réponse correspond-elle à la dernière note ?'},
    dialogue:{lines,speakers:[a,b],order:orders[(i+2)%5],
      change:['La réponse est difficile à entendre. Changez la troisième réplique.','Pardon, pouvez-vous répéter plus lentement ?']},
    forms:[['Saluez et posez votre question.','Bonjour. '+question],['Faites répéter un détail.','Pardon, pouvez-vous répéter ?'],
      ['Vérifiez votre première note.','J’ai noté « '+alternative+' ». C’est bien ça ?'],['Reformulez la réponse et remerciez.','D’accord. '+answer+'. Merci !']],
    help,partner:b+' demande « On confirme par '+other+' ? »',reply:'Non, par '+channel+'.',
    cards:[a,b,'Observation'],roles:[
      'Vous préparez cette mission · '+title+'. Votre note indique « '+alternative+' ». Posez votre question. Vérifiez la réponse et le moyen de confirmation.',
      'Vous avez vérifié. '+confirm+' Demandez une confirmation par '+channel+'. Laissez votre partenaire poser la question.',
    ],
    observation:'Écoutez la correction. Vérifiez si A peut redire la réponse et le moyen de confirmation.',
    success:answer+'. Je confirme par '+channel+'.',
    twistFor:'B',twist:'Vous relisez vos notes. Il faut finalement confirmer par '+other+'. Prévenez votre partenaire et faites répéter.',
    outcome:'Attention, il faut confirmer par '+other+'. — D’accord, par '+other+'.',
    reuse:[item.transferAlt ?? transfer.title+'.',transfer.question+' Imaginez une réponse. '+decision,(argument?'Nous écartons « '+transfer.alternative+' ». ':'')+transfer.answer+'. '+transfer.detail+'.'],
    field:'Dans votre quartier ou en classe, posez une question sur le thème « '+theme+' ». Faites vérifier la réponse.',fieldQuestion:question,
    guide:{first:'Repérer la demande et la réponse utile pour la mission « '+title+' ».',
      second:'Résoudre le malentendu, puis transmettre une réponse vérifiée.',
      spot:'Faire identifier qui a besoin d’aide. Ne pas donner la réponse.',
      hear:'Lire à deux voix. Marquer une pause après la première réponse.',
      read:id==='atelier-heureInvitation-4' ? 'Faire lire les deux cadrans. Quelle permanence est déjà ouverte à dix heures ?' : 'Comparer la première note et la réponse vérifiée. Faire barrer la donnée périmée.',
      teach:'Faire repérer la forme correcte dans un exemple. La réutiliser à deux.',
      check:'La réponse retenue est « '+answer+' ». Le groupe explique son choix.',
      props:'Deux fiches pour noter les réponses avant et après vérification.',
      support:'Lire les scènes à voix haute. Mimer la demande de répétition.',
      game:'C signale le changement de moyen de confirmation. Faire préciser qui transmet le message.',
      challenge:argument?'Faire défendre une autre solution et négocier un compromis.':'Modifier un second détail. Faire vérifier la réponse sans aide.',
      result:'Le message final conserve la réponse utile et tient compte du changement.'},
    criteria:['Pose la question utile.','Repère la confusion.',argument?'Justifie sa position et répond à une objection.':'Demande une précision.','Transmet la réponse vérifiée.'],
    follow:'Rejouer sans les notes, avec un nouveau partenaire. Commencer par « '+question+' ».',
  }
  if(id==='atelier-a1-l03-1') {
    return {...workshop,...invitationDiner,listen:{...workshop.listen,...dinnerListening}}
  }
  if(id==='atelier-a1-l03-2') {
    return {...workshop,...cinema,listen:{...workshop.listen,...cinemaListening}}
  }
  if(id==='atelier-a1-l03-3') {
    return {...workshop,...jardin,listen:{...workshop.listen,...gardenListening}}
  }
  if(id==='atelier-a1-l03-4') {
    return {...workshop,...parc,listen:{...workshop.listen,...parcListening}}
  }
  if(id==='atelier-a1-l03-5') {
    return {...workshop,...annulation,listen:{...workshop.listen,...cancelListening}}
  }
  const menu=ateliersPersonnalises[id]
  if(menu){
    const {listen,transfer,...content}=menu
    return {...workshop,...content,listen:{...workshop.listen,...listen},reuse:[workshop.reuse[0],...transfer]}
  }
  return workshop
}
