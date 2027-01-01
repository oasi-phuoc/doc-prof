import { BLOCK_SEED_STEP, createRng, shuffle } from '@/math/rng'
import { series } from '../comprehension/practice'
import { extendedFamilies, treePortrait, ofName } from '../dossier/tree-families'
import { portrait } from '../vocabulaire/famille'
import { guestImage } from '../vocabulaire/famille-cartes'
import { nationalites } from '../dossier/banques.json'
import { markers, preps, relationBank, timeBank } from './relations-bank'

// Notion, intitulé du menu, consigne, taille initiale et étape de progression.
export const familyModes={
  rappelEtre:['situation','Rappel du verbe être','Complétez avec être au présent.',8,1],
  accordTable:['situation','Le genre et le nombre','Complétez les quatre formes de chaque adjectif.',6,1],
  accordChoix:['situation','Choisir la bonne forme','Entourez la bonne forme de l’adjectif.',9,2],
  accordFin:['situation','Compléter les terminaisons','Complétez la fin des adjectifs.',10,2],
  accordGenre:['situation','Du masculin au féminin et inversement','Réécrivez chaque phrase avec le sujet proposé.',6,3],
  accordNombre:['situation','Du singulier au pluriel et inversement','Réécrivez chaque phrase avec le sujet proposé.',6,3],
  accordImage:['situation','Écrire la situation à partir de l’image','Observez la scène et utilisez l’indice pour compléter la phrase.',6,3],
  accordProfil:['situation','Se présenter','Imaginez que vous êtes cette personne. Présentez-vous avec je.',2,4],
  accordOrdre:['situation','Remettre les mots dans l’ordre','Remettez les mots dans l’ordre pour écrire une phrase.',6,4],
  repere:['temps','La bonne forme','Entourez le bon indicateur de temps.',6,1],
  calendrier:['temps','Compléter les phrases','Complétez les phrases avec les indicateurs proposés. Vous pouvez les réutiliser.',10,2],
  duree:['temps','Situer les situations sans aide','Complétez chaque phrase avec un indicateur de temps.',10,2],
  chronologie:['temps','Distinguer les moments de la vie','Complétez chaque histoire avec deux indicateurs de temps.',10,3],
  portraitTemps:['temps','Décrire une personne','Présentez ce membre de votre famille. Précisez son métier, son origine ou sa nationalité, puis situez les deux moments dans le temps.',2,5],

  // Modèle 12
  observer:['prepositions','Observer un mini-arbre','Observez le portrait et le mini-arbre, puis complétez les phrases avec la bonne préposition.',2,1],
  comparerDeux:['prepositions','Choisir entre deux prépositions','Entourez la préposition correcte.',6,1],
  // Modèle 04
  choix:['prepositions','Entourer la préposition','Entourez la bonne réponse dans chaque phrase.',6,1],
  // Modèle 01
  aide:['prepositions','Compléter avec une aide','Complétez les phrases avec à, de ou avec. Utilisez chaque mot autant de fois que nécessaire.',8,2],
  // Modèle 02
  seul:['prepositions','Compléter sans aide','Complétez les phrases avec la préposition correcte.',8,2],
  // Modèle 06
  relier:['prepositions','Relier les deux parties','Reliez les éléments pour former des phrases correctes.',3,2],
  classer:['prepositions','Classer les liens de famille','Classez les phrases. Écrivez « couple » pour une relation de couple ou « parenté » pour un lien de parenté.',6,2],
  // Modèle 15
  comparer:['prepositions','Distinguer à, de et avec','Complétez les phrases avec à, de ou avec. Comparez les liens dans chaque groupe.',3,2],
  // Modèle 08
  intrus:['prepositions','Cocher l’intrus','Cochez la seule phrase incorrecte de chaque groupe.',3,3],
  // Modèle 09
  doubles:['prepositions','Trouver deux prépositions','Complétez chaque phrase avec les deux prépositions manquantes.',5,3],
  // Modèle 13
  carte:['prepositions','Lire une fiche de famille','Lisez chaque fiche. Complétez les phrases avec le lien de famille et sa préposition.',2,3],
  // Modèle 17
  corriger:['prepositions','Corriger une erreur','Corrigez la préposition incorrecte et réécrivez la phrase.',4,3],
  // Modèle 18
  ordre:['prepositions','Remettre les groupes dans l’ordre','Remettez les groupes dans le bon ordre. Utilisez les couleurs pour reconstruire la phrase.',4,3],
  // Modèle 21
  inverse:['prepositions','Inverser un lien de famille','Inversez le lien de famille. Commencez par la deuxième personne.',5,4],
  // Modèle 23
  construire:['prepositions','Écrire avec des mots-clés','Utilisez les informations pour écrire une phrase complète avec la bonne préposition.',5,4],
  demander:['prepositions','Poser une question sur un proche','Écrivez une question pour chaque réponse. Utilisez « qui » et la bonne préposition.',4,4],
  presenter:['prepositions','Présenter une famille fictive','Présentez le personnage en trois phrases. Utilisez les trois informations de la fiche.',1,5],
} as const
export type FamilyMode=keyof typeof familyModes
export const relationModes=Object.keys(familyModes) as FamilyMode[]
export const stages=['Découverte','Application','Consolidation','Transformation','Production']
type Profile={name:string,partner:string,child:string,relative:string,photo:string,details:string[],link:string}
type Row={image?:string,flag?:string,forms?:string[],prompt:string,answer:string,choices?:string[],profile?:Profile}
const pair=(prompt:string,answer:string):Row=>({prompt,answer})
const missing=(text:string):Row=>{
  const answers=[...text.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1])
  return pair(text.replace(/\[[^\]]+\]/g,'…'),answers.join(' / '))
}
const stories=[
  'Lina a rencontré Marc [en] 2019. Ils sont en couple [depuis] six ans.',
  'Mon oncle est arrivé [il y a] deux jours. Il va repartir [dans] une semaine.',
  'J’ai vécu seule [pendant] toute ma jeunesse. Je suis mariée [depuis] trois ans.',
  'Le fils de Lina est né [en] 2021. Il va voir sa marraine [dans] un mois.',
  'Mila a appelé sa tante [il y a] une heure. Elles vont se voir [dans] dix minutes.',
  'Ma marraine a travaillé à Bâle [pendant] toute sa carrière. Elle est à la retraite [depuis] mai.',
  'Mes parents ont divorcé [en] 2018. Mon père vit seul [depuis] cette date.',
  'Mon neveu est né [il y a] trois mois. Je le garde tous les jeudis [depuis] janvier.',
  'Ma sœur va se marier [dans] un mois. Elle est fiancée [depuis] un an.',
  'Mon grand-père a pris cette photo [en] 1980. Je l’ai retrouvée [il y a] deux jours.',
  'Mon frère est né [en] 1998. Il va se marier [dans] deux mois.',
  'Ma cousine a divorcé [il y a] un an. Elle vit seule [depuis] ce jour.',
  'Ma tante a vécu à Lyon [pendant] toute son enfance. Elle est partie [en] 2009.',
  'Mes parents se sont mariés [en] 2001. Ils habitent ici [depuis] janvier.',
  'Mon oncle va venir [dans] une semaine. Je ne l’ai pas vu [depuis] Noël.',
]
const doubles=[
  'Paul est marié [à] Sophie et il est le père [de] Lucas.',
  'Marie est séparée [de] son mari et elle est en couple [avec] Paul.',
  'Emma est la sœur [de] Julie et la fille [de] Marc.',
  'Lucas est fiancé [à] Sophie et il est le frère [de] Thomas.',
  'Lina est la tante [de] Tom et elle est mariée [à] David.',
  'Ma cousine est en couple [avec] Léo, le fils [de] Nadine.',
  'Tu es la sœur [de] Luc et tu es fiancée [à] Marc ?',
  'Mon beau-frère est marié [à] ma sœur et il est le parrain [de] ma fille.',
  'Je suis la marraine [de] Rose et la tante [de] Sami.',
  'Mon grand-père est séparé [de] ma grand-mère et il est en couple [avec] Lina.',
  'Mon neveu est fiancé [à] Fatou, la nièce [de] Karim.',
  'Elle est en couple [avec] Hugo, le cousin [de] Zoé.',
  'Mon père est le frère [de] Lise et le beau-frère [de] Pierre.',
  'Vous êtes la mère [de] Jade et vous êtes mariée [à] Nathan ?',
  'Sa fille est mariée [à] mon frère et elle est la mère [de] Ben.',
]
const inverse=[
  ['Marc','le père','Julie','la fille'],['Emma','la sœur','Lucas','le frère'],
  ['Paul','l’oncle','Marie','la nièce'],['Sophie','la grand-mère','Thomas','le petit-fils'],
  ['Tom','le cousin','Sarah','la cousine'],['Rosa','la tante','Nils','le neveu'],
  ['Nora','la petite-fille','Pierre','le grand-père'],['Luc','le fils','Carla','la mère'],
  ['Hugo','le gendre','Rose','la belle-mère'],['Inès','la belle-fille','Marc','le beau-père'],
  ['Alice','la sœur','Louise','la sœur'],['Nathan','le frère','Léo','le frère'],
  ['Mila','la cousine','Eva','la cousine'],['Samir','le beau-frère','Nadia','la belle-sœur'],
  ['Anne','la tante','Julie','la nièce'],['Bruno','l’oncle','Max','le neveu'],
]
function relationship(a:string,word:string,b:string){return a+' est '+word+' '+ofName(b)+'.'}

// Le portrait et les trois liens proviennent de la même branche de l’arbre.
// Un parent est le frère ou la sœur de l’autre branche, jamais son conjoint.
function profiles(mode:FamilyMode):Row[]{
  return extendedFamilies.flatMap((members,i)=>[false,true].map(uncle=>{
    const male=uncle===(i%2===0)
    const index=uncle?(male?7:8):(male?3:2)
    const partnerIndex=uncle?(male?8:7):(male?2:3)
    const relative=members[uncle?(male?2:3):(male?8:7)]
    const partner=members[partnerIndex],name=members[index],child=members[uncle?9:4]
    const spouse=male?'sa femme':'son mari'
    const sibling=male?'sa sœur':'son frère'
    const link=male?'le frère':'la sœur'
    const status=i%3===0?'marié'+(male?'':'e')+' à':i%3===1?'en couple avec':'fiancé'+(male?'':'e')+' à'
    const partnerInfo=i%3===0?spouse:i%3===1?(male?'sa compagne':'son compagnon'):(male?'sa fiancée':'son fiancé')
    const details=[partner+' est '+partnerInfo+'.',child+' est son fils.',relative+' est '+sibling+'.']
    const photo=i?treePortrait(i,index):uncle?guestImage('paul'):portrait('nina')
    const profile={name,partner,child,relative,photo,details,link:sibling.slice(3)}
    const target=male?'le père':'la mère'
    const lines=[status+' '+partner,target+' '+ofName(child),link+' '+ofName(relative)]
    const starts=[name+' est ',male?'Il est ':'Elle est ',male?'Il est ':'Elle est ']
    const full=lines.map((line,j)=>starts[j]+line+'.')
    const prompt=mode==='presenter'?details.join(' '):starts.map((s,j)=>s+(mode==='observer'?
      (j===0?status.replace(/ (à|avec)$/,' …')+' '+partner:lines[j].replace(/ de | d’/,' … ')):
      '… '+[partner,child,relative][j])+'.').join('\n')
    const answer=mode==='presenter'?full.join('\n'):lines.map(line=>{
      const match=line.match(/^(.*(?: de| d’| à| avec)) ?[^ ]+$/)!
      return mode==='observer'?match[1].split(' ').at(-1):match[1]
    }).join(' / ')
    return {prompt,answer,profile}
  }))
}

const extraChoices=[
  ['Laura dit merci … sa mère.','à'],['Milo est en couple … Chloé.','avec'],
  ['Arthur donne sa clé … sa cousine.','à'],['Clara est en couple … Zoé.','avec'],
  ['Yara souhaite une bonne fête … son beau-frère.','à'],['Mon fils est en couple … Sofia.','avec'],
  ['Mia offre un cadeau … son petit-fils.','à'],['Sami est en couple … Nour.','avec'],
  ['Lou ressemble … sa tante.','à'],['Ma sœur est en couple … Sofiane.','avec'],
  ['Zoé sourit … sa cousine.','à'],['Ton frère est en couple … Julie ?','avec'],
  ['Léa dit bonjour … son grand-père.','à'],['Sa tante est en couple … Luis.','avec'],
  ['Luis répond … sa marraine.','à'],['Malo est en couple … Inès.','avec'],
  ['Nina envoie une photo … son fils.','à'],['Ma fille est en couple … Max.','avec'],
  ['Ahmed demande conseil … son oncle.','à'],['Son cousin est en couple … Lucie.','avec'],
]

function person(sentence:string){ return sentence.split(/ (?:suis|es|est|êtes|sommes) /)[0] }

function practiceRows(mode:FamilyMode,draw:number):Row[]{
  const rng=createRng(draw+417)
  if(familyModes[mode][0]==='situation'||mode==='portraitTemps')return civilRows(mode,draw)
  const time=familyModes[mode][0]==='temps'
  const source=time?timeBank:relationBank
  const options=time?markers:preps
  // Une réponse par préposition pour que même une sélection partielle
  // n’ait qu’une solution. Le tirage change les personnes et les liens.
  if(mode==='relier'){
    const subjects=new Set<string>()
    return preps.map(p=>{
      const candidates=relationBank.cases.filter(c=>c.answer===p && c.full.endsWith('.'))
      const pick=shuffle(rng,candidates).find(c=>!subjects.has(person(c.full)))!
      subjects.add(person(pick.full))
      const [before,after]=pick.gap.split('…')
      return pair(before.trim(),p+after)
    })
  }
  if(mode==='observer'||mode==='carte'||mode==='presenter')return profiles(mode)
  if(mode==='doubles'||mode==='chronologie')return (time?stories:doubles).map(missing)
  if(mode==='inverse')return inverse.flatMap(([a,word,b,other])=>{
    const first=relationship(a,word,b),second=relationship(b,other,a)
    return [pair(first,second),pair(second,first)]
  })
  if(mode==='comparer')return extendedFamilies.flatMap(([grandpa,grandma,mother,father,son,girl,older,uncle,aunt,boy],i)=>{
    const first=i%2?mother:father,second=i%2?father:mother
    const subject=i%2?'Elle':'Il'
    const parent=i%2?'la mère':'le père'
    const name=[son,girl,older].find(n=>ofName(n).startsWith('de ')) ?? 'trois enfants'
    return [
      missing(first+' est marié'+(i%2?'e':'')+' [à] '+second+'.\n'+subject+' est '+parent+' [de] '+name+'.'),
      missing(grandma+' est en couple [avec] '+grandpa+'.\n'+grandpa+' est le grand-père [de] '+(ofName(boy).startsWith('de ')?boy:'cinq enfants')+'.'),
      missing(uncle+' est marié [à] '+aunt+'.\n'+aunt+' est la tante [de] '+name+'.'),
    ]
  })
  if(mode==='intrus')return Array.from({length:30},(_,i)=>{
    const prep=preps[i%3],k=Math.floor(i/3)
    const correct=relationBank.cases.filter(c=>c.answer===prep)
    const errors=relationBank.cases.filter(c=>c.answer!==prep &&
      (prep!=='avec'||c.hint==='indiquer un lien avec « de »') &&
      (prep!=='à'||c.hint!=='indiquer un lien avec « de »'))
    const bad=errors[(k*7+i%3)%errors.length]
    const answer=bad.gap.replace('…',prep)
    const choices=shuffle(rng,[correct[k].full,correct[(k+3)%correct.length].full,answer])
    return {prompt:prep,answer,choices}
  })
  return source.cases.map((c,i)=>{
    const {gap,full,answer}=c
    const [left,right]=gap.split('…')
    switch(mode){
      case 'classer':return pair(full,c.hint==='indiquer un lien avec « de »'?'parenté':'couple')
      case 'comparerDeux':
      case 'choix':
      case 'repere':{
        // « Marié avec » se rencontre aussi. Réserver les couples mariés et
        // fiancés au choix binaire à/de, sans distracteur discutable.
        if(mode==='choix' && answer==='à'){
          const [prompt,solution]=extraChoices[Math.floor(i/5)*2+i%5]
          return {prompt,answer:solution,choices:shuffle(rng,options)}
        }
        const distractors=shuffle(rng,options.filter(x=>x!==answer &&
          !(answer==='à' && x==='avec')))
        const choices=shuffle(rng,[answer,...distractors.slice(0,mode==='comparerDeux'?1:2)])
        return {prompt:gap,answer,choices}
      }
      case 'corriger':{
        const error=answer==='à'?'de':answer==='de'?'à':i%2?'à':'de'
        return pair(gap.replace('…',error),full)
      }
      case 'construire':{
        const parts=left.trim().split(/ (?:suis|es|est|êtes|sommes) /)
        const clue=['mariage','fiançailles','séparation','en couple',parts[1].replace(/^l’|^(le|la) /,'')][i%5]
        return pair(parts[0]+' / '+clue+' / '+right.trim().replace(/[.? ]+$/,''),full.replace(' ?','.'))
      }
      case 'ordre':return pair(full,full)
      case 'demander':{
        const question=left.trim()+' '+answer+' qui ?'
        return pair(full,question)
      }
      default:return pair(gap,answer)
    }
  })
}

// Les variantes restent rattachées au tirage pour que l’élève et le corrigé
// conservent les mêmes cartes, phrases et choix après réouverture.
export function familyPractice(mode:FamilyMode,draw=0,quantity?:number){
  // Deux exercices voisins ne doivent pas présenter la même série.
  // Garder la graine des exercices de parenté déjà enregistrés.
  const position=relationModes.indexOf(mode)
  const slot=familyModes[mode][0]==='prepositions'?position-relationModes.indexOf('observer')+6:
    familyModes[mode][0]==='temps'?position-relationModes.indexOf('repere'):position+100
  const rng=createRng(draw+37+slot*BLOCK_SEED_STEP)
  const base=practiceRows(mode,draw)
  let ordered=shuffle(rng,base)
  if(mode==='demander'||mode==='construire'){
    ordered=ordered.filter(r=>! /^(Je |Tu |Vous |Nous |Mon |Ma |Ton |Ta |Son |Sa |Elle |Il )/.test(r.prompt))
  }
  // Équilibrer chaque série, même si une forme est plus fréquente dans la banque.
  if(['calendrier','duree','classer','choix','comparerDeux','aide','seul','intrus','repere','construire','demander'].includes(mode)){
    const groups=new Map<string,Row[]>()
    for(const row of ordered){
      const key=mode==='intrus'?row.prompt:mode==='construire'||mode==='demander'?
        row.answer.match(/ (à|avec|de) /)?.[1]??'':row.answer
      if(!groups.has(key))groups.set(key,[])
      groups.get(key)!.push(row)
    }
    ordered=[]
    while(groups.size){
      for(const [key,rows] of shuffle(rng,[...groups])){
        ordered.push(rows.shift()!)
        if(!rows.length)groups.delete(key)
      }
    }
  }
  const minimum=mode==='relier'?2:1
  const count=Math.min(ordered.length,Math.max(minimum,Math.round(quantity||familyModes[mode][3])))
  const locked=familyModes[mode][0]==='situation'||mode==='portraitTemps'||['observer','carte','presenter','relier','intrus'].includes(mode)
  const n=mode==='choix'||mode==='repere'?3:mode==='comparerDeux'?2:0
  const fields=locked?[]:mode==='ordre'?['Phrase à remettre dans l’ordre']:
    ['Énoncé','Réponse',...Array.from({length:n},(_,i)=>'Proposition '+(i+1))]
  const gaps=['comparerDeux','aide','seul','choix','doubles','comparer','repere','calendrier','duree','chronologie']
  const result=series('famille/'+mode+'/'+draw,ordered,count,fields,
    row=>mode==='ordre'?[row.prompt]:[row.prompt,row.answer,...(row.choices??[])],
    (row,[prompt,answer,...choices])=>locked?row:mode==='ordre'?pair(prompt,prompt):{prompt,answer,choices},
    minimum,([prompt,answer,...choices])=>{
      if(gaps.includes(mode)){
        const wanted=['doubles','comparer','chronologie'].includes(mode)?2:1
        if(prompt.split('…').length!==wanted+1||answer.split('/').length!==wanted)
          return wanted===1?'Gardez une lacune « … ».':'Gardez deux lacunes « … » et séparez les réponses par une barre oblique.'
      }
      if(n && (new Set(choices).size!==n || !choices.includes(answer)))return 'Indiquez des choix distincts dont la réponse.'
    })
  result.pool.preview=([prompt,,...choices],i)=>{
    const name=ordered[i].profile?.name
    return (name?name+' · ':'')+(mode==='intrus'?choices.join(' / '):n?prompt.replace('…','('+choices.join(' / ')+')'):prompt)
  }
  return result
}

const civilForms = [
  ['marié','mariée','mariés','mariées'],
  ['fiancé','fiancée','fiancés','fiancées'],
  ['séparé','séparée','séparés','séparées'],
  ['divorcé','divorcée','divorcés','divorcées'],
  ['seul','seule','seuls','seules'],
  ['veuf','veuve','veufs','veuves'],
  ['célibataire','célibataire','célibataires','célibataires'],
]

function civilRows(mode:FamilyMode,draw:number):Row[]{
  const rng=createRng(draw+594)
  const people=[
    ['nina','Nina','Ma tante','infirmière'],['marc','Marc','Mon oncle','boulanger'],
    ['ines','Inès','Ma sœur','vendeuse'],['leo','Léo','Mon frère','cuisinier'],
    ['rosa','Rosa','Ma grand-mère','médecin'],['jean','Jean','Mon grand-père','jardinier'],
  ] as const
  if(mode==='portraitTemps'||mode==='accordProfil'){
    const variants=shuffle(rng,[0,1,2])
    return people.map(([id,name,relation,job],i)=>{
      const female=i%2===0
      const subject=female?'Elle':'Il'
      const suffix=female?'e':''
      const image=portrait(id)
      if(mode==='accordProfil'){
        const forms=shuffle(rng,civilForms)[0]
        return {image,prompt:name+' · '+forms[0]+' (masculin singulier)',answer:'Je m’appelle '+name+'. Je suis '+forms[Number(female)]+'.'}
      }
      const [country,origin,nationality]=shuffle(rng,[
        ['la France','de France','français'+suffix],['la Suisse','de Suisse','suisse'],
        ['le Portugal','du Portugal','portugais'+suffix],['l’Italie','d’Italie',female?'italienne':'italien'],
      ])[0]
      const variant=variants[i%3]
      const detail=['Métier · '+job,'Pays · '+country,'Nationalité · '+nationality][variant]
      const sentence=['est '+job,'vient '+origin,'est '+nationality][variant]
      const [notes,history]=shuffle(rng,[
        ['divorce · 5 ans avant aujourd’hui / en couple · 2 ans, encore maintenant',
          'a divorcé il y a cinq ans. '+subject+' est en couple depuis deux ans.'],
        ['fiançailles · 1 an, encore maintenant / mariage · 3 mois après aujourd’hui',
          'est fiancé'+suffix+' depuis un an. '+subject+' va se marier dans trois mois.'],
        ['mariage · 2015 / divorce · 2022',
          's’est marié'+suffix+' en 2015. '+subject+' a divorcé en 2022.'],
        ['vie en couple · 6 ans au total / séparation · 2 mois avant aujourd’hui',
          'a vécu en couple pendant six ans. '+subject+' s’est séparé'+suffix+' il y a deux mois.'],
      ])[0]
      return {image,flag:variant?nationalites.find(c=>c.word===country)?.image:undefined,
        prompt:name+' · '+relation.toLowerCase()+'\n'+detail+'\n'+notes,
        answer:relation+' s’appelle '+name+'. '+subject+' '+sentence+'.\n'+subject+' '+history}
    })
  }
  if(mode==='accordTable')return civilForms.map(forms=>({forms,prompt:forms[0],answer:forms.join(' / ')}))
  if(mode==='rappelEtre')return [
    ['Je','suis','en couple'],['Tu','es','célibataire'],['Ma tante','est','veuve'],['Nous','sommes','en couple'],
    ['Vous','êtes','en couple'],['Mes parents','sont','mariés'],['Mon frère','est','fiancé'],['Mes sœurs','sont','divorcées'],
    ['Mes oncles','sont','séparés'],['Ma mère','est','seule'],['Mon cousin','est','marié'],['Elles','sont','fiancées'],
  ].map(([who,verb,state])=>pair(who+' … '+state+'.',verb))
  const families=[
    ['Mon cousin','Ma cousine','Mes cousins','Mes cousines'],
    ['Mon frère','Ma sœur','Mes frères','Mes sœurs'],
    ['Mon oncle','Ma tante','Mes oncles','Mes tantes'],
    ['Mon neveu','Ma nièce','Mes neveux','Mes nièces'],
  ]
  const clues=['Le mariage a eu lieu hier.','Le mariage est prévu en juin.','La séparation est récente.',
    'Le divorce est officiel.','Personne ne partage le logement.','Le conjoint est décédé.']
  const images=['mariee','fiancee','separation','divorces','ines','jean']
  return civilForms.flatMap((forms,k):Row[]=>{
    if(mode==='accordImage' && k>=6 || mode==='accordChoix' && k===6)return []
    const subjects=families[(k+Math.abs(Math.trunc(draw)))%families.length]
    return (mode==='accordImage'?subjects.slice(0,2):subjects).map((who,i)=>{
      const lead=who+(i<2?' est ':' sont ')
      const answer=forms[i]
      const full=lead+answer+'.'
      if(mode==='accordGenre'||mode==='accordNombre'){
        const j=i^(mode==='accordGenre'?1:2)
        return pair(full+' → '+subjects[j],subjects[j]+(j<2?' est ':' sont ')+forms[j]+'.')
      }
      if(mode==='accordOrdre')return pair(full,full)
      if(mode==='accordFin'){
        const stem=k===5?'veu':forms[0].slice(0,-1)
        return pair(lead+stem+'….',answer.slice(stem.length))
      }
      if(mode==='accordImage')return {prompt:clues[k]+' '+lead+'….',answer,
        image:'/lib/images/grammaire/fle/'+([0,2,3].includes(k)?'vocabulaire/':'famille/')+images[k]+'.webp'}
      return {prompt:lead+'….',answer,choices:shuffle(rng,[answer,...shuffle(rng,forms.filter(x=>x!==answer)).slice(0,2)])}
    })
  })
}
