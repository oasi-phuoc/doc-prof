import { portrait } from '../vocabulaire/famille'
import { createRng, shuffle } from '@/math/rng'
import { series } from '../comprehension/practice'
import type { Options } from '../dossier/parcours'
import { families, treePortrait } from '../dossier/tree-families'

export const formats = {
  phrases:['Compléter les phrases','Complétez les phrases avec le bon déterminant possessif.',12],
  choix:['Choisir le bon déterminant','Entourez le bon déterminant possessif.',10],
  indices:['À qui ?','Complétez les phrases avec le déterminant qui correspond à l’indice.',10],
  images:['Observer les images et compléter','Observez les images et complétez les phrases.',9],
  relier:['Relier les éléments','Reliez chaque pronom personnel au groupe de mots correspondant.',6],
  classer:['Classer les mots','Classez les mots dans la bonne colonne.',4],
  pluriel:['Du singulier au pluriel','Mettez les groupes de mots au pluriel.',10],
  singulier:['Du pluriel au singulier','Mettez les groupes de mots au singulier.',10],
  personne:['Changer la personne','Réécrivez les phrases avec la personne indiquée.',7],
  remplacer:['Remplacer le déterminant','Remplacez les déterminants soulignés par des déterminants possessifs correspondant au sujet.',10],
  proprietaire:['Identifier le propriétaire','Observez les personnes et complétez les phrases.',6],
  erreurs:['Corriger les erreurs','Trouvez et corrigez les déterminants possessifs incorrects.',10],
  voyelle:['Devant une voyelle ou un h muet','Complétez les phrases avec mon, ma, ton, ta, son ou sa.',12],
  texte:['Compléter un texte','Complétez le texte avec les déterminants possessifs.',1],
  tableau:['Compléter le tableau','Complétez le tableau avec les déterminants possessifs.',6],
  intrus:['Barrer l’intrus','Barrez le groupe de mots incorrect.',9],
  genre:['Identifier le genre et le nombre','Identifiez le genre et le nombre du nom, puis complétez avec mon, ma ou mes.',10],
  repondre:['Répondre aux questions','Répondez aux questions en utilisant un déterminant possessif.',6],
  demander:['Poser la question','Écrivez une question avec un déterminant possessif pour chaque réponse.',6],
  possession:['Exprimer la possession','Transformez les phrases en utilisant un déterminant possessif.',10],
} as const
export type Possessive = keyof typeof formats
export const modes=Object.keys(formats) as Possessive[]
export const forms=[
  ['Je','mon','ma','mes'],['Tu','ton','ta','tes'],['Il / Elle','son','sa','ses'],
  ['Nous','notre','notre','nos'],['Vous','votre','votre','vos'],['Ils / Elles','leur','leur','leurs'],
]
export const upper=(s:string)=>s[0].toUpperCase()+s.slice(1)
const persons=['Je','Tu','Il','Elle','Nous','Vous','Ils','Elles']
const hints=['à moi','à toi','à lui','à elle','à nous','à vous','à eux','à elles']
const who=[0,1,2,2,3,4,5,5]
const soundsVowel=(name:string)=>/^[aeiouhéè]/.test(name)
type Noun={name:string,female:boolean,plural:boolean}
function noun(name:string,female=false,plural=false):Noun {return {name,female,plural}}
function pair(name:string,female=false,plural=name+'s') {
  return [noun(name,female),noun(plural,female,true)]
}
const nouns=[
  ...pair('frère'),...pair('sœur',true),...pair('père'),...pair('mère',true),
  ...pair('grand-père',false,'grands-pères'),...pair('grand-mère',true,'grands-mères'),
  ...pair('fils',false,'fils'),...pair('fille',true),...pair('enfant'),...pair('bébé'),
  ...pair('petit-fils',false,'petits-fils'),...pair('petite-fille',true,'petites-filles'),
  ...pair('cousin'),...pair('cousine',true),...pair('oncle'),...pair('tante',true),
  ...pair('ami'),...pair('amie',true),...pair('photo',true),...pair('cadeau',false,'cadeaux'),
  ...pair('jouet'),...pair('livre'),...pair('clé',true),...pair('sac'),...pair('valise',true),
  ...pair('veste',true),...pair('voiture',true),...pair('maison',true),
  ...pair('table',true),...pair('chaise',true),...pair('tasse',true),...pair('chambre',true),...pair('vélo'),...pair('téléphone'),...pair('chien'),...pair('chat'),
]
const kin=[...nouns.slice(0,36).filter(n=>!['pères','mères'].includes(n.name)),
  noun('famille',true),noun('parents',false,true),noun('grands-parents',false,true),noun('petits-enfants',false,true)]
function form(person:number,n:Noun) {
  return forms[who[person]][n.plural?3:n.female && !soundsVowel(n.name)?2:1]
}
function article(n:Noun) {return n.plural?'les ':soundsVowel(n.name)?'l’':n.female?'la ':'le '}
const point=(n:Noun)=>n.plural?'Ce sont':'C’est'
const group=(p:number,n:Noun)=>form(p,n)+' '+n.name
const verbs=[
  ['présente','présentes','présente','présentons','présentez','présentent'],
  ['cherche','cherches','cherche','cherchons','cherchez','cherchent'],
  ['retrouve','retrouves','retrouve','retrouvons','retrouvez','retrouvent'],
  ['regarde','regardes','regarde','regardons','regardez','regardent'],
  ['invite','invites','invite','invitons','invitez','invitent'],
  ['appelle','appelles','appelle','appelons','appelez','appellent'],
  ['aide','aides','aide','aidons','aidez','aident'],
  ['écoute','écoutes','écoute','écoutons','écoutez','écoutent'],
]
function start(p:number,v:number) {
  const verb=verbs[v][who[p]]
  return (p===0 && soundsVowel(verb)?'J’':persons[p]+' ')+verb
}
export type PossessiveRow={
  prompt:string,answer:string,choices?:string[],cue?:string,source?:string,image?:string,
  legende?:string,gender?:boolean,plural?:boolean,wrong?:number,columns?:string[],
}
type Row=PossessiveRow
const owners:[string,number,Noun][]=[
  ['Awa',3,noun('sac')],['Adam',2,noun('téléphone')],['Marc et Nina',6,noun('maison',true)],
  ['Rosa',3,noun('clé',true)],['Lina et Sara',7,noun('livres',false,true)],['Sami',2,noun('ballon')],
  ['Lucie',3,noun('photo',true)],['Jean et Léo',6,noun('chien')],['Louis',2,noun('chat')],
  ['Mila',3,noun('ours')],['Inès et Anna',7,noun('gâteau')],['Karim',2,noun('chaussures',true,true)],
]
const objects:[string,string,boolean?,boolean?][]=[
  ['sac','grammaire/fle/lexique/sac'],['montre','tcf/co/qcm/mobile-a2/detoures/montre',true],
  ['chaussures','tcf/co/qcm/ecoutes-a1/018-c-baskets',true,true],['voiture','grammaire/fle/lexique/voiture',true],
  ['maison','vocabulaire/maison/maison',true],['livre','vocabulaire/ecole-bureau/livre'],
  ['lunettes','grammaire/fle/parcours/a2-mot-lunettes',true,true],['clé','vocabulaire/objets/cle',true],
  ['chat','vocabulaire/animaux-ferme-compagnie/chat'],['cadeau','vocabulaire/objets/cadeau'],
  ['chien','vocabulaire/animaux-ferme-compagnie/chien'],['poupée','vocabulaire/loisirs/poupée',true],
  ['bottes','vocabulaire/vetements/bottes',true,true],['gâteau','grammaire/fle/parcours/a2-mot-gateau'],
  ['chaussettes','vocabulaire/vetements/chaussettes',true,true],['valise','grammaire/fle/parcours/a2-mot-valise',true],
  ['veste','grammaire/fle/parcours/a2-mot-veste',true],['téléphone','grammaire/fle/parcours/a2-mot-telephone'],
]
function pictureRows(mode:Possessive,seed:number) {
  const rng=createRng(seed)
  return Array.from({length:mode==='images'?8:5},(_,k)=>{
    if(mode==='images')return shuffle(rng,objects.map(([word,path,female,plural],i)=>{
      const n=noun(word,female,plural), p=(i+k+seed%8)%8
      return {prompt:point(n)+' … '+word+'.',answer:form(p,n),cue:persons[p],image:'/lib/images/'+path+'.webp'}
    }))
    return shuffle(rng,owners.map(([names,p,n],i)=>{
      const lead=[point(n),'Voici','Je vois','Regardez',n.plural?'Où sont':'Où est'][(k+seed%5)%5]
      return {cue:names+' ('+persons[p].toLowerCase()+')',answer:form(p,n),
        prompt:lead+' … '+n.name+(lead.startsWith('Où')?' ?':'.'),image:'/lib/images/fle/possessifs/'+i+'.webp'}
    }))
  }).flat()
}
// Les photos du cahier reprennent les mêmes visages et les mêmes liens
// que la lecture d’arbre. La légende distingue notamment « fils » et « fils » au pluriel.
function portraits(seed:number):Row[] {
  const mots=[noun('grand-père'),noun('grand-mère',true),noun('mère',true),noun('père'),
    noun('fils'),noun('fille',true),noun('petite-fille',true)]
  return shuffle(createRng(seed),families.flatMap((famille,i)=>mots.map((n,j)=>{
    const p=(i+j)%persons.length
    return {cue:persons[p],legende:famille[j]+' · '+(n.female?'une ':'un ')+n.name,image:i?treePortrait(i,j):portrait((['jean','rosa','nina','marc','leo','mila','ines'] as const)[j]),
      prompt:point(n)+' … '+n.name+'.',answer:form(p,n)}
  })))
}
function withPeople(mode:Possessive,seed:number,cahier=false):Row[] {
  const rows:Row[]=[]
  for(const [i,n] of kin.entries())for(const [p,hint] of hints.entries()){
    // « Fils » seul ne permet pas de choisir entre « mon » et « mes ».
    if(n.name==='fils' && ['phrases','choix','erreurs'].includes(mode))continue
    const v=(i*3+p)%verbs.length, first=start(p,v)
    const det=form(p,n), answer=first+' '+group(p,n)+'.'
    const blank=first+' … '+n.name+'.'
    const other=(p+1+i%7)%8
    switch(mode){
      case 'phrases':rows.push({prompt:blank,answer:det});break
      case 'choix':{
        if(cahier){
          const serie=forms[who[p]]
          const choices=who[p]<3 ? serie.slice(1) : [serie[1],serie[3]]
          rows.push({prompt:blank,answer:det,choices})
          break
        }
        const choices=who[p]<3 ? forms[who[p]].slice(1)
          : [forms[who[p]][1],forms[who[p]][3],forms[who[p]===4?3:4][n.plural?1:3]]
        const prefix=['Sur la photo, on voit','Voici','Je vous présente','Voilà','On voit','Tu reconnais'][(i+1)%6]
        const prompt=who[p]<3 ? prefix+' … '+n.name+(prefix==='Tu reconnais'?' ?':'.') : blank
        rows.push({prompt,answer:det,choices})
        break
      }
      case 'indices':rows.push({prompt:point(n)+' … '+n.name+' ?',cue:hint,answer:det});break
      case 'remplacer':rows.push({prompt:blank,answer:det,source:article(n).trim()});break
      case 'personne':{
        const next=who[p]===who[other] ? (other+2)%8 : other
        rows.push({prompt:answer,cue:persons[next],answer:start(next,v)+' '+group(next,n)+'.'})
        break
      }
      case 'erreurs':{
        const wrong=forms[who[p]].slice(1).filter(d=>d!==det)
        rows.push({prompt:first+' '+wrong[i%wrong.length]+' '+n.name+'.',answer})
        break
      }
    }
  }
  const unique=new Map(rows.map(r=>[[r.cue,r.prompt,r.choices?.join('/')].join('-'),r]))
  const bank=shuffle(createRng(seed),[...unique.values()])
  if(mode==='phrases'||mode==='remplacer'||mode==='erreurs'){
    // Garder la première série assez courte pour deux colonnes, sans écarter les phrases longues de la banque.
    const first:Row[]=[]
    for(let i=0;i<formats[mode][2];i++){
      const person=[0,1,2,4,5,6,0,1,3,4,5,7][i]
      const fits=(r:Row)=>(r.prompt.startsWith(persons[person]+' ') || person===0 && r.prompt.startsWith('J’')) &&
        r.prompt.length<=(mode==='remplacer'?20:mode==='phrases'?23:24)
      let idx=bank.findIndex(r=>fits(r) && !first.some(other=>other.prompt.split(' ').at(-1)===r.prompt.split(' ').at(-1)))
      if(idx<0)idx=bank.findIndex(fits)
      if(idx>=0)first.push(...bank.splice(idx,1))
    }
    bank.unshift(...first)
  }
  if(mode==='choix' && cahier){
    // Couvrir les six séries et les trois accords sans déplacer les formes.
    const debut:Row[]=[]
    for(const det of ['mon','ta','ses','notre','vos','leur','ma','tes','son','nos']){
      const index=bank.findIndex(r=>r.answer===det && !debut.some(v=>v.prompt.split('…')[1]===r.prompt.split('…')[1]))
      if(index>=0)debut.push(...bank.splice(index,1))
    }
    return [...debut,...bank]
  }
  if(mode==='choix'){
    const intro=bank.findIndex(r=>r.prompt==='Sur la photo, on voit … mère.' && r.answer==='ma')
    if(intro>=0)bank.unshift(...bank.splice(intro,1))
  }
  return bank
}

function conversations(mode:Possessive,seed:number,cahier=false) {
  const rows:Row[]=[]
  const places=['à la maison','dans le jardin','à la gare','à Genève','à la fête']
  function add(question:string,answer:string,info:string){
    if(cahier){
      const cue=mode==='repondre' ? 'Sara · '+info
        : question.startsWith('Où')?'Demandez le lieu.':'Demandez le prénom.'
      rows.push(mode==='repondre'?{cue,prompt:question,answer}:{cue,prompt:answer,answer:question})
      return
    }
    rows.push(mode==='repondre'?{prompt:question,answer}:{prompt:answer,answer:question})
  }
  for(const p of cahier?[1]:[1,5]){
    const other=p===1?0:4
    for(const [i,n] of kin.entries()){
      if(n.name==='famille' && p===5)continue
      const place=places[(i+p)%places.length]
      const verb=n.plural?'sont':'est'
      add('Où '+verb+' '+group(p,n)+' ?',upper(group(other,n))+' '+verb+' '+place+'.',n.name+' · '+place)
      if(!n.plural && n.name!=='famille'){
        const names=families[i%families.length]
        add('Comment s’appelle '+group(p,n)+' ?',upper(group(other,n))+' s’appelle '+names[n.female?2:3]+'.',n.name+' · '+names[n.female?2:3])
      }
    }
  }
  return shuffle(createRng(seed),rows)
}

// Une histoire complète reste sur une page. Le premier mot de phrase conserve sa majuscule.
export const storyTitles=['La photo de famille','Chez les grands-parents','Une invitation','Le sac perdu',
  'Une surprise pour maman','En classe','Dimanche au parc','Un appel','En vacances','Un anniversaire']
export function story(index:number) {
  const family=families[index%families.length]
  const [grandfather,grandmother,mother,father,son,girl,sister]=family
  const paragraphs=[
    ['Je m’appelle '+girl+'. Sur cette photo, je suis avec {ma} famille. Voici {mon} frère '+son+' et {ma} sœur '+sister+'. {Mes} parents sont derrière nous.',
      'Nous habitons à Sion. {Notre} appartement est près de l’école. '+son+' range {ses} livres dans {sa} chambre. Moi, je range {mes} photos dans un album.'],
    ['Samedi, je vais chez {mes} grands-parents avec {ma} sœur. {Mon} grand-père nous ouvre la porte. {Ma} grand-mère prépare un gâteau.',
      'Nous posons {nos} sacs dans le salon. {Notre} grand-père nous montre {ses} photos. Mes grands-parents racontent {leur} histoire.'],
    ['Bonjour '+girl+' ! Tu viens à la fête avec {tes} parents ? Tu peux inviter {ton} frère et {ta} sœur. Pense à prendre {ton} appareil photo.',
      'Nous préparons {notre} maison pour la fête. {Nos} parents font les courses. Ils prennent {leurs} vélos et laissent {leur} voiture à la maison.'],
    [girl+' cherche {son} sac. Elle demande à {sa} mère où il est. '+mother+' lui répond « Regarde dans {ta} chambre, près de {ton} lit. »',
      girl+' trouve {son} sac sous la table. Elle range {ses} affaires et rejoint {son} frère. Ensemble, ils vont chez {leurs} grands-parents.'],
    ['Nous préparons une surprise pour {notre} mère. '+son+' apporte {sa} guitare. '+girl+' prépare {son} gâteau préféré. Je décore la table avec {mes} fleurs.',
      'À midi, {nos} grands-parents arrivent avec {leur} chien. Ils posent {leurs} cadeaux sur la table. Nous chantons pour {notre} mère.'],
    ['Vous présentez {votre} famille à la classe. Vous montrez {vos} photos. Vous écrivez {votre} nom et {votre} prénom sur une feuille.',
      'Je présente aussi {ma} famille. Voici {mes} parents. Ils sont dans {leur} jardin avec {leurs} enfants.'],
    [son+' passe le dimanche avec {son} père. Ils prennent {leurs} vélos pour aller au parc. '+father+' met {son} casque. '+son+' remplit {sa} gourde.',
      'Au parc, ils retrouvent '+mother+' et {ses} filles. Les filles jouent avec {leur} ballon. Toute la famille partage {son} repas.'],
    ['Je téléphone à {ma} sœur. Je lui demande « Tu viens avec {tes} enfants ? Tu as {mon} adresse ? » Elle vérifie {son} carnet dans {son} sac.',
      'Elle me demande le nom de {ma} rue. Je lui envoie {mon} adresse et une photo de {ma} maison.'],
    ['Nous partons en vacances chez {nos} grands-parents. Je prépare {ma} valise et '+sister+' prépare {son} sac. {Notre} père achète les billets.',
      'Dans le train, nous regardons {nos} photos. À la gare, '+grandmother+' nous attend avec '+grandfather+'. Ils nous accueillent dans {leur} maison.'],
    ['Aujourd’hui, '+girl+' fête {son} anniversaire. Elle invite {ses} amis. {Sa} sœur décore le salon. '+son+' lui offre {son} livre préféré.',
      'Les enfants ouvrent {leurs} cadeaux. Je prends une photo de {ma} famille. Nous envoyons cette photo à {nos} grands-parents.'],
  ]
  return paragraphs[index%paragraphs.length]
}

// Une seule ligne par personne afin qu’aucune liaison ne soit ambiguë.
// Les dix séries proposent 60 associations distinctes, choisies dans Contenu.
const relatives=kin.filter(n=>n.name!=='fils')
export const matchingSets=Array.from({length:10},(_,index)=>{
  const people=[0,1,index%2?3:2,4,5,index%2?6:7]
  return people.map((p,i)=>({prompt:persons[p],answer:upper(group(p,relatives[(index+i*5)%relatives.length]))}))
})

function build(mode:Possessive,seed:number,cahier:boolean):Row[] {
  if(cahier&&mode==='images')return portraits(seed)
  const rng=createRng(seed)
  const people=[0,1,seed%2?3:2,4,5,seed%2?6:7]
  if(mode==='images'||mode==='proprietaire')return pictureRows(mode,seed)
  if(mode==='repondre'||mode==='demander')return conversations(mode,seed,cahier)
  if(mode==='relier')return matchingSets[seed%matchingSets.length]
  if(mode==='tableau')return forms.map(([prompt,...columns],i)=>({
    prompt,columns,answer:columns.join(' / '),wrong:(i+seed)%3,
  }))
  if(mode==='classer'){
    const lists=['mon','ma','mes'].map(det=>shuffle(rng,nouns.filter(n=>form(0,n)===det && n.name!=='fils')))
    return Array.from({length:Math.min(...lists.map(l=>l.length))},(_,i)=>{
      const columns=lists.map(l=>l[i].name)
      return {columns,prompt:columns.join(' · '),answer:columns.join(' / ')}
    })
  }
  if(mode==='pluriel'||mode==='singulier'){
    const rows:Row[]=[]
    for(let i=0;i<nouns.length;i+=2)for(const p of people){
      const one=upper(group(p,nouns[i])),many=upper(group(p,nouns[i+1]))
      rows.push(mode==='pluriel'?{prompt:one,answer:many}:{prompt:many,answer:one})
    }
    return shuffle(rng,rows)
  }
  if(mode==='possession')return shuffle(rng,nouns.slice(36).flatMap(n=>hints.map((hint,p)=>({
    source:upper(article(n)+n.name)+(n.plural?' sont ':' est ')+hint+'.',prompt:point(n)+' … '+n.name+'.',answer:form(p,n),
  }))))
  if(mode==='genre')return shuffle(rng,nouns.filter(n=>!['fils','enfant','enfants'].includes(n.name)).map(n=>({
    prompt:n.name,answer:form(0,n),gender:n.female,plural:n.plural,
  })))
  if(mode==='voyelle'){
    const words=['amie','école','adresse','histoire','habitude','armoire','écharpe','équipe','heure','invitation','image','enveloppe','sœur','mère','fille','tante','cousine','famille','grand-mère','maison','chambre','photo','valise','voiture']
    return shuffle(rng,words.flatMap(word=>[0,1,2,3].map(p=>({
      prompt:'C’est … '+word+'.',cue:persons[p],answer:form(p,noun(word,true)),
    }))))
  }
  if(mode==='intrus'){
    return Array.from({length:72},(_,i)=>{
      const p=people[i%6],det=forms[who[p]][1+Math.floor(i/6)%3]
      const valid=shuffle(rng,nouns.filter(n=>form(p,n)===det && n.name!=='fils' && n.name.length<=8)).slice(0,3)
      const wrong=shuffle(rng,nouns.filter(n=>form(p,n)!==det && n.name!=='fils' && n.name.length<=8))[0]
      const list=shuffle(rng,[...valid,wrong])
      const choices=list.map(n=>det+' '+n.name)
      return {prompt:choices.join(' – '),choices,wrong:list.indexOf(wrong),answer:group(p,wrong)}
    })
  }
  return withPeople(mode,seed,cahier)
}

export function possessivePractice(mode:Possessive,options:Options) {
  const seed=Math.abs(options.draw??0)
  const rows=build(mode,seed,!!options.cahierA1)
  const count=Math.min(rows.length,Math.max(mode==='relier'?2:1,options.practiceQuantity??formats[mode][2]))
  const key=(options.cahierA1?'cahier-':'')+'possessifs/'+mode+'/'+seed
  if(mode==='choix' && options.cahierA1)return series(key,rows,count,['Phrase avec …','Choix séparés par /','Réponse'],
    r=>[r.prompt,r.choices!.join(' / '),r.answer],
    (r,[prompt,choices,answer])=>({...r,prompt,choices:choices.split('/').map(s=>s.trim()),answer}),1,([prompt,list,answer])=>{
      if(prompt.split('…').length!==2)return 'Gardez un seul signe « … » pour les choix.'
      const choix=list.split('/').map(s=>s.trim())
      if(![2,3].includes(choix.length)||choix.some(s=>!s)||new Set(choix).size!==choix.length||!choix.includes(answer))
        return 'Indiquez deux ou trois choix différents, dont la réponse.'
    })
  if(mode==='choix')return series(key,rows,count,['Phrase avec …','Choix 1','Choix 2','Choix 3','Réponse'],
    r=>[r.prompt,...r.choices!,r.answer],(r,v)=>({...r,prompt:v[0],choices:v.slice(1,4),answer:v[4]}),1,v=>{
      if(v[0].split('…').length!==2)return 'Gardez un seul signe « … » pour les choix.'
      if(new Set(v.slice(1,4)).size!==3 || !v.slice(1,4).includes(v[4]))return 'Indiquez trois choix différents, dont la réponse.'
    })
  if(mode==='tableau')return series(key,rows,count,['Personne','Masculin','Féminin','Pluriel'],
    r=>[r.prompt,...r.columns!],(r,[prompt,...columns])=>({...r,prompt,columns,answer:columns.join(' / ')}))
  if(mode==='classer')return series(key,rows,count,['Masculin','Féminin','Pluriel'],
    r=>r.columns!, (r,columns)=>({...r,columns,answer:columns.join(' / ')}))
  const fields=['Question','Réponse']
  if(mode==='intrus')return series(key,rows,count,['Groupe 1','Groupe 2','Groupe 3','Groupe 4','Forme correcte'],
    r=>[...r.choices!,r.answer],(r,v)=>({...r,choices:v.slice(0,4),answer:v[4]}))
  const extra=rows[0]?.cue?'Indice':rows[0]?.source?'Départ':undefined
  if(extra)fields.unshift(extra)
  return series(key,rows,count,fields,
    r=>[...(extra?[r.cue??r.source!]:[]),r.prompt,r.answer],
    (r,v)=>({...r,prompt:v.at(-2)!,answer:v.at(-1)!,...(r.cue?{cue:v[0]}:r.source?{source:v[0]}:{})}),
    mode==='relier'?2:1,values=>{
      if(rows[0]?.prompt.includes('…') && values.at(-2)!.split('…').length!==2)return 'Gardez un seul signe « … » pour la réponse.'
    })
}
