import { BLOCK_SEED_STEP, createRng, shuffle } from '@/math/rng'
import { series } from '../comprehension/practice'
import { extendedFamilies, treePortrait, ofName } from '../dossier/tree-families'
import { portrait } from '../vocabulaire/famille'
import { nationalites } from '../dossier/banques.json'
import { markers, preps, relationBank, timeBank } from './relations-bank'

// Notion, intitulé du menu, consigne, taille initiale et étape de progression.
export const familyModes={
  rappelEtre:['situation','Rappel du verbe être','Complétez avec être au présent.',8,1],
  accordTable:['situation','Le genre et le nombre','Cochez deux cases par ligne pour indiquer le genre et le nombre de l’adjectif.',15,1],
  accordChoix:['situation','Choisir la bonne forme','Soulignez la bonne forme de l’adjectif.',9,2],
  accordFin:['situation','Compléter les terminaisons','Complétez la fin des adjectifs.',10,2],
  accordGenre:['situation','Du masculin au féminin et inversement','Réécrivez chaque phrase avec le sujet proposé.',6,3],
  accordNombre:['situation','Du singulier au pluriel et inversement','Réécrivez chaque phrase avec le sujet proposé.',6,3],
  accordImage:['situation','Écrire la situation à partir de l’image','Observez la scène et utilisez l’indice pour compléter la phrase.',6,3],
  accordProfil:['situation','Se présenter','Imaginez que vous êtes cette personne. Présentez-vous avec je.',2,4],
  accordOrdre:['situation','Remettre les mots dans l’ordre','Remettez les mots dans l’ordre pour écrire une phrase.',6,4],
  repere:['temps','La bonne forme','Soulignez le bon indicateur de temps et réécrivez la phrase.',6,1],
  calendrier:['temps','Compléter les phrases','Complétez les phrases avec les indicateurs proposés. Vous pouvez les réutiliser.',10,2],
  duree:['temps','Situer les situations sans aide','Complétez chaque phrase avec un indicateur de temps.',10,2],
  chronologie:['temps','Distinguer les moments de la vie','Complétez chaque histoire avec deux indicateurs de temps.',10,3],
  portraitTemps:['temps','Décrire une personne','Présentez ce membre de votre famille. Précisez son métier, son origine ou sa nationalité, puis situez les deux moments dans le temps.',2,5],

  choix:['prepositions','La bonne forme','Soulignez la bonne préposition et réécrivez la phrase.',6,1],
  aide:['prepositions','Compléter avec une aide','Complétez avec les prépositions proposées. Vous pouvez les réutiliser.',10,2],
  seul:['prepositions','Compléter sans aide','Complétez les phrases avec la bonne préposition.',10,2],
  relier:['prepositions','Relier les deux parties','Reliez chaque début de phrase à la fin qui correspond à la situation.',7,2],
  intrus:['prepositions','Cocher l’intrus','Cochez la seule phrase incorrecte de chaque groupe.',6,3],
  observer:['prepositions','Observer un mini-arbre','Observez chaque arbre et complétez les phrases avec la bonne préposition.',2,3],
  carte:['prepositions','Lire une fiche de famille','Écrivez trois phrases pour présenter les liens de famille, comme dans l’exemple.',1,3],
  ordre:['prepositions','Remettre les mots dans l’ordre','Remettez les mots dans l’ordre et écrivez la phrase.',4,3],
  inverse:['prepositions','Inverser un lien de famille','Inversez le lien de famille. Commencez par la deuxième personne.',5,4],
  presenter:['prepositions','Présenter une famille','Écrivez trois phrases sur chaque famille. Utilisez les trois expressions proposées.',2,5],
} as const
export type FamilyMode=keyof typeof familyModes
export const relationModes=Object.keys(familyModes) as FamilyMode[]
// Les anciennes fiches enregistrées ne doivent pas provoquer une erreur à l’ouverture.
const replacements:Record<string,FamilyMode>={
  comparerDeux:'choix',classer:'relier',comparer:'aide',doubles:'seul',corriger:'intrus',
  construire:'ordre',demander:'inverse',reformuler:'duree',raconter:'portraitTemps',
}
export function currentFamilyMode(mode:FamilyMode):FamilyMode {
  return replacements[mode] ?? mode
}
export const stages=['Découverte','Application','Consolidation','Transformation','Production']
export type Row={
  prompt:string,answer:string,choices?:string[],profile?:ReturnType<typeof familyProfile>,
  name?:string,image?:string,flag?:string,details?:[string,string][],form?:number,
}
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
  'Mon neveu est né [il y a] trois mois. Je le garde tous les jeudis [depuis] sa naissance.',
  'Ma sœur va se marier [dans] un mois. Elle est fiancée [depuis] un an.',
  'Mon grand-père a pris cette photo [en] 1980. Je l’ai retrouvée [il y a] deux jours.',
  'Mon frère est né [en] 1998. Il va se marier [dans] deux mois.',
  'Ma cousine a divorcé [il y a] un an. Elle vit seule [depuis] ce jour.',
  'Ma tante a vécu à Lyon [pendant] toute son enfance. Elle est partie [en] 2009.',
  'Mes parents se sont mariés [en] 2001. Ils habitent ici [depuis] janvier.',
  'Mon oncle va venir [dans] une semaine. Je ne l’ai pas vu [depuis] Noël.',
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

// Un seul portrait par rôle, utilisé dans la fiche, l’arbre et le corrigé.
export function familyProfile(index:number) {
  const members=extendedFamilies[index]
  const male=index%2===1
  const originals=['nina','marc','paul','leo'] as const
  const [person,partner,relative,child]=[male?3:2,male?2:3,male?8:7,4].map((position,i)=>({
    name:members[position],photo:index ? treePortrait(index,position) : '/lib/images/grammaire/fle/famille/'+originals[i]+'.webp',
  }))
  const [status,prep,partnerRole]=[
    [male?'marié':'mariée','à',male?'épouse':'mari'],
    ['en couple','avec',male?'compagne':'compagnon'],
    [male?'fiancé':'fiancée','à',male?'fiancée':'fiancé'],
  ][index%3]
  const parent=male?'père':'mère'
  const sibling=male?'frère':'sœur'
  const relativeRole=male?'sœur':'frère'
  const pronoun=male?'Il':'Elle'
  const lines=[
    [person.name+' est '+status,prep,partner.name],
    [pronoun+' est '+(male?'le ':'la ')+parent,'de',child.name],
    [pronoun+' est '+(male?'le ':'la ')+sibling,'de',relative.name],
  ].map(([start,word,name])=>{
    const end=word==='de'?ofName(name):word+' '+name
    const answer=end.slice(0,-name.length).trim()
    return {prompt:start+' …'+(answer==='d’'?'':' ')+name+'.',answer,full:start+' '+end+'.'}
  })
  return {person,partner,child,relative,partnerRole,relativeRole,lines,keywords:[status,parent,sibling]}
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

const matching=[
  ['Nina est mariée','à Marc. Il est son mari.'],
  ['Paul est fiancé','à Léa. Ils vont se marier.'],
  ['Lina est séparée','de Luc. Ils vivent à part, toujours mariés.'],
  ['Hugo est en couple','avec Zoé. Ils sont amoureux.'],
  ['Julie est la mère','de Tom. Il est son fils.'],
  ['Rémi est divorcé','de Sarah. Leur divorce est officiel.'],
  ['Rose est veuve','de Louis. Il est décédé.'],
]

function practiceRows(mode:FamilyMode,draw:number):Row[]{
  const rng=createRng(draw+417)
  if(familyModes[mode][0]==='situation'||mode==='portraitTemps')return civilRows(mode,draw)
  if(mode==='relier')return matching.map(([prompt,answer])=>pair(prompt,answer))
  if(mode==='observer'||mode==='carte'||mode==='presenter'){
    // Une famille distincte par question. La famille 0 sert de modèle.
    return extendedFamilies.slice(1).map((_,i)=>{
      const profile=familyProfile(i+1)
      return {profile,prompt:profile.person.name+' · '+profile.keywords.join(', '),
        answer:profile.lines.map(line=>line.full).join('\n')}
    })
  }
  if(mode==='chronologie')return stories.map(missing)
  if(mode==='inverse')return inverse.flatMap(([a,word,b,other])=>{
    const first=relationship(a,word,b),second=relationship(b,other,a)
    return [pair(first,second),pair(second,first)]
  })
  if(mode==='intrus'){
    // Ne jamais présenter « marié avec » comme une erreur.
    const cases=shuffle(rng,relationBank.cases)
    return Array.from({length:Math.floor(cases.length/3)},(_,i)=>{
      const [first,second,bad]=cases.slice(i*3,i*3+3)
      const wrong=shuffle(rng,preps.filter(p=>p!==bad.answer && !(bad.answer==='à' && p==='avec')))[0]
      const answer=bad.gap.replace('…',wrong)
      return {prompt:'Groupe '+(i+1),answer,choices:shuffle(rng,[first.full,second.full,answer])}
    })
  }
  const time=familyModes[mode][0]==='temps'
  const source=time?timeBank:relationBank
  const rows:Row[]=source.cases.map(({gap,full,answer})=>{
    if(mode==='ordre')return pair(full,full)
    if(mode!=='choix' && mode!=='repere')return pair(gap,answer)
    // Éviter « marié avec » comme choix concurrent de « marié à ».
    const options=time?markers:answer==='à'?['à','de','en']:preps
    const others=shuffle(rng,options.filter(x=>x!==answer))
    return {prompt:gap,answer,choices:shuffle(rng,[answer,...others.slice(0,2)])}
  })
  // Réunir les deux anciennes séries à deux et trois choix.
  if(mode==='choix')for(const [prompt,answer] of extraChoices){
    rows.push({prompt,answer,choices:shuffle(rng,preps)})
  }
  return rows
}

// Les variantes restent rattachées au tirage pour que l’élève et le corrigé
// conservent les mêmes cartes, phrases et choix après réouverture.
export function familyPractice(mode:FamilyMode,draw=0,quantity?:number){
  // Deux exercices voisins ne doivent pas présenter la même série.
  mode=currentFamilyMode(mode)
  const slot=relationModes.indexOf(mode)
  const rng=createRng(draw+37+slot*BLOCK_SEED_STEP)
  const base=practiceRows(mode,draw)
  let ordered=shuffle(rng,base)
  if(['calendrier','duree','choix','aide','seul','repere'].includes(mode)){
    const groups=new Map<string,Row[]>()
    for(const row of ordered){
      const key=row.answer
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
  if(mode==='carte')ordered=ordered.slice(0,1)
  const minimum=mode==='relier'?2:1
  const count=Math.min(ordered.length,Math.max(minimum,Math.round(quantity||familyModes[mode][3])))
  const locked=familyModes[mode][0]==='situation'||mode==='portraitTemps'||['observer','carte','presenter','relier','intrus'].includes(mode)
  const n=mode==='choix'||mode==='repere'?3:0
  const fields=locked?[]:mode==='ordre'?['Phrase à remettre dans l’ordre']:
    ['Énoncé','Réponse',...Array.from({length:n},(_,i)=>'Proposition '+(i+1))]
  const gaps=['aide','seul','choix','repere','calendrier','duree','chronologie']
  const result=series('famille/'+mode+'/'+draw,ordered,count,fields,
    row=>mode==='ordre'?[row.prompt]:[row.prompt,row.answer,...(row.choices??[])],
    (row,[prompt,answer,...choices])=>locked?row:mode==='ordre'?pair(prompt,prompt):{prompt,answer,choices},
    minimum,([prompt,answer,...choices])=>{
      if(gaps.includes(mode)){
        const wanted=mode==='chronologie'?2:1
        if(prompt.split('…').length!==wanted+1||answer.split('/').length!==wanted)
          return wanted===1?'Gardez une lacune « … ».':'Gardez deux lacunes « … » et séparez les réponses par une barre oblique.'
      }
      if(n && (new Set(choices).size!==n || !choices.includes(answer)))return 'Indiquez des choix distincts dont la réponse.'
    })
  result.pool.preview=([prompt,,...choices])=>{
    return (mode==='intrus'?choices.join(' / '):n?prompt.replace('…','('+choices.join(' / ')+')'):prompt)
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
    return people.map(([id,name,relation,job],i):Row=>{
      const female=i%2===0
      const subject=female?'Elle':'Il'
      const suffix=female?'e':''
      const image=portrait(id)
      if(mode==='accordProfil'){
        const forms=shuffle(rng,civilForms)[0]
        return {image,name,details:[['Situation (au masculin)',forms[0]]],prompt:name+' · '+forms[0]+' (masculin singulier)',answer:'Je m’appelle '+name+'.\nJe suis '+forms[Number(female)]+'.'}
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
      const [field,value]=detail.split(' · ')
      const [first,second]=notes.split(' / ')
      const details:[string,string][]=[['Lien familial',relation.toLowerCase()],[field,value],['Situation 1',first],['Situation 2',second]]
      return {name,details,image,flag:variant?nationalites.find(c=>c.word===country)?.image:undefined,
        prompt:name+' · '+relation.toLowerCase()+'\n'+detail+'\n'+notes,
        answer:relation+' s’appelle '+name+'.\n'+subject+' '+sentence+'.\n'+subject+' '+history.replace('. ','.\n')}
    })
  }
  if(mode==='accordTable')return civilForms.flatMap(forms=>forms.map((word,form)=>{
    const hint=forms[0]===forms[1]?['Il est ','Elle est ','Ils sont ','Elles sont '][form]:''
    return {prompt:hint+word,form,answer:(form%2?'féminin':'masculin')+(form<2?' singulier':' pluriel')}
  }))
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
    if(k===6 && ['accordChoix','accordGenre','accordImage'].includes(mode))return []
    const subjects=families[(k+Math.abs(Math.trunc(draw)))%families.length]
    if(mode==='accordGenre'||mode==='accordNombre'){
      const flip=mode==='accordGenre'?1:2
      const sentence=(j:number)=>subjects[j]+(j<2?' est ':' sont ')+forms[j]+'.'
      return [0,3-flip].map(j=>{
        const reverse=3-j
        return pair(sentence(j)+'\n'+sentence(reverse),sentence(j+flip)+'\n'+sentence(reverse-flip))
      })
    }
    return (mode==='accordImage'?subjects.slice(0,2):subjects).map((who,i)=>{
      const lead=who+(i<2?' est ':' sont ')
      const answer=forms[i]
      const full=lead+answer+'.'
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

export function civilExample(mode:'portraitTemps'|'accordProfil'):Row{
  const example={name:'Mila',image:portrait('mila'),prompt:'Mila'}
  if(mode==='accordProfil')return {...example,details:[['Situation (au masculin)','fiancé']],
    answer:'Je m’appelle Mila.\nJe suis fiancée.'}
  return {...example,details:[['Lien familial','ma cousine'],['Métier','fleuriste'],
    ['Situation 1','divorce · 4 ans avant aujourd’hui'],['Situation 2','mariage · 1 an, encore maintenant']],
    answer:'Ma cousine s’appelle Mila.\nElle est fleuriste.\nElle a divorcé il y a quatre ans.\nElle est mariée depuis un an.'}
}
