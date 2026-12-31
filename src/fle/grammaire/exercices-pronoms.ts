import { createRng, shuffle } from '@/math/rng'
import { series } from '../comprehension/practice'
import { illustratedCard } from '../vocabulaire/dessins'
import banks from '../dossier/banques.json'
import { examples, persons, pronouns, pronounModes, sample, subject, present, type PronounMode } from './pronoms-possessifs'

type Item={
  prompt:string, answer:string, choices?:string[], image?:string, person?:string, noun?:string,
  form?:number, group?:number, source?:string, plural?:boolean,
}
const objectNames=['le sac','la veste','le livre','la valise','le stylo','la clé','le téléphone','la photo',
  'le vélo','la montre','le parapluie','la robe','le cahier','la chaise','le billet','la voiture','le manteau',
  'la tablette','le chapeau','l’écharpe','le passeport','l’enveloppe','l’ordinateur','la trousse','le cartable']
const images=new Map(Object.values(banks).flat().map(c=>[c.word,illustratedCard(c).image]))
const portraits:[string,string,string,number][]=[
  ['Mariama','elle','Ce sac',0],['Thomas','il','Ce livre',0],['Linh-An','elle','Ce parapluie',0],
  ['Amir','il','Ce sac à dos',0],['Mia et Binta','elles','Cette valise',1],['Dev','il','Ce téléphone',0],
  ['Malik','il','Ces chaussures',3],['Bianca et Rosa','elles','Cet appareil photo',0],['Nora','elle','Ces clés',3],
]
const passages=[
  'Chez ma tante, tout le monde pose un sac dans le couloir. « Le sac bleu est à moi. C’est [le mien]. Et toi, où est [le tien] ? » Luc montre un sac rouge. C’est [le sien].',
  'Mes cousins et moi préparons deux tartes. La tarte aux pommes est à nous. C’est [la nôtre]. Celle aux poires est à vous. C’est [la vôtre]. Les voisins apportent aussi une tarte. Voici [la leur] !',
  'Au parc, chacun cherche ses clés. « Ces clés sont à toi ? Ce sont [les tiennes] ? » Je regarde dans ma poche. Les clés en argent sont à moi. Ce sont [les miennes]. Sara trouve enfin [les siennes].',
  'Il y a trois vélos devant la maison. Le vélo vert est à moi. C’est [le mien]. Le bleu est à Paul. C’est [le sien]. Et toi, où est [le tien] ?',
  'Deux familles attendent le train. Les billets sur la table sont à nous. Ce sont [les nôtres]. Les billets dans la poche de Marc sont à lui. Ce sont [les siens]. Et vous, avez-vous [les vôtres] ?',
  'À la fête, Léa montre une photo de famille. C’est [la sienne]. Je montre aussi une photo de famille. C’est [la mienne]. Et toi, tu as apporté [la tienne] ?',
  'À la sortie de l’école, les enfants cherchent les manteaux. « Celui-ci est à toi. C’est [le tien]. » Les deux manteaux bleus sont à mes cousins. Ce sont [les leurs]. Et moi, je cherche encore [le mien].',
  'Devant la gare, il y a trois voitures. La blanche est à nous. C’est [la nôtre]. La grise est à ma tante. C’est [la sienne]. « Et vous, où est [la vôtre] ? »',
  'Au retour du voyage, nous ouvrons les valises. Ces deux valises sont à nous. Ce sont [les nôtres]. La petite est à Eva. C’est [la sienne]. Ali, où est [la tienne] ?',
  'À la maison, tout le monde lit. Ce livre est à moi. C’est [le mien]. Ces deux livres sont à ma sœur. Ce sont [les siens]. Et vous, où sont [les vôtres] ?',
]
function rowsFor(mode:PronounMode,draw:number):Item[] {
  if(mode==='texte')return passages.map(text=>({
    prompt:text.replace(/\[[^\]]+\]/g,'…'),answer:[...text.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]).join(' / '),
  }))
  if(mode==='proprietaire')return portraits.map(([name,who,noun,form],i)=>({
    prompt:noun+', '+present(form>=2).toLowerCase()+' ….',person:name+' ('+who+')',
    answer:pronouns[who==='elles'?5:2][form],image:'/lib/images/fle/possessifs/'+(i+1)+'.png',
  }))
  if(mode==='tableau')return persons.map((prompt,i)=>({prompt,group:(i+draw)%4,answer:pronouns[i].join(' / ')}))
  if(mode==='relier')return persons.map((prompt,i)=>({prompt,answer:pronouns[i][(draw+i)%4]}))
  return examples.map((e,i):Item=>{
    const {one,many,noun,person,form,plural,owner,answer,prompt,choices,label,be}=e
    const start=present(plural)
    const forms=pronouns[person]
    const other=pronouns[(person+1+i%5)%6][form]
    const bad=forms[plural?form-2:form+2]
    switch(mode) {
      case 'phrases':return {prompt,answer}
      case 'choix':return {prompt,answer,choices}
      case 'indice':return {prompt:label+', '+start.toLowerCase()+' [à '+e.who+'] … ?',answer}
      case 'images': {
        const j=i%objectNames.length
        const who=(i+Math.floor(i/25)*2)%6
        const name=objectNames[j]
        const pair=i>=25
        return {image:images.get(name),person:subject(i,who),prompt:present(pair)+' ….',
          noun:pair?'les '+examples[j+14].many:name,plural:pair,answer:pronouns[who][j%2+(pair?2:0)]}
      }
      case 'classer': {
        const group=3+draw%3
        return {prompt:noun,answer:pronouns[group][form],choices:pronouns[group].slice(0,3)}
      }
      case 'pluriel':return {prompt:one+' → '+forms[form%2],answer:forms[2+form%2]}
      case 'singulier':return {prompt:many+' → '+forms[2+form%2],answer:forms[form%2]}
      case 'personne':return {prompt:label+', '+start.toLowerCase()+' '+other+'.',person:owner,
        answer:label+', '+start.toLowerCase()+' '+answer+'.'}
      case 'remplacer': {
        const personName=['Léo','Nina','Paul et Emma','Mila','Jean et Rosa'][i%5]
        const group=personName.includes(' et ')?5:2
        const article=plural?'les ':/^[aéhiou]/.test(noun)?'l’':form===1?'la ':'le '
        return {source:article+noun+' de '+personName,prompt:start+' ….',answer:pronouns[group][form]}
      }
      case 'erreurs':return {prompt:prompt.replace('…',bad),answer:prompt.replace('…',answer)}
      case 'voyelles': {
        const j=[33,41,43,45,47,3,5,7,9,13,42,46,2,0,35,11,49][i%17]
        const p=i%3
        const word=examples[j].one
        const article=/^[aéhiou]/.test(word)?'L’':j%2?'La ':'Le '
        return {person:subject(i,p),prompt:article+word+' ? C’est ….',answer:pronouns[p][j%2]}
      }
      case 'intrus': {
        const items=[...choices,other]
        return {prompt:owner,choices:shuffle(createRng(draw+i+53),items),answer:other}
      }
      case 'accord':return {prompt:noun,form,answer:pronouns[0][form]}
      case 'repondre':
      case 'question': {
        const group=(i%4===1 || i%4===2)
        const from=pronouns[group?4:1][form]
        const to=pronouns[group?3:0][form]
        const question=label+' '+e.be+' '+from+' ?'
        const reply='Oui, '+label.toLowerCase()+' '+e.be+' '+to+'.'
        return mode==='repondre'?{prompt:question,answer:reply}:{prompt:reply,answer:question}
      }
      case 'possession': {
        const obj=sample(14+i%30,person,i>=30)
        return {prompt:obj.label+' '+obj.be+' à '+obj.who+'.',answer:obj.answer,source:present(obj.plural)}
      }
      case 'ordre':return {prompt:label+' '+be+' '+answer+'.',answer:label+' '+be+' '+answer+'.'}
    }
  })
}

export function pronounPractice(mode:PronounMode,draw=0,quantity?:number) {
  const rows=rowsFor(mode,draw)
  let ordered=mode==='tableau'?rows:shuffle(createRng(draw+71),rows)
  if(mode==='classer'){
    // Répartir les premières propositions sur les trois colonnes, sans donner l’ordre de la réponse.
    const rng=createRng(draw+193)
    const groups=rows[0].choices!.map(c=>ordered.filter(r=>r.answer===c))
    ordered=[]
    while(groups.some(g=>g.length))ordered.push(...shuffle(rng,groups.flatMap(g=>g.splice(0,1))))
  }
  const minimum=mode==='relier'?2:1
  const count=Math.max(minimum,Math.min(ordered.length,Math.round(quantity || pronounModes[mode][2])))
  const choices=mode==='choix'?3:mode==='intrus'?4:0
  const fields=mode==='ordre'?['Phrase à remettre dans l’ordre']:
    ['Énoncé','Réponse',...Array.from({length:choices},(_,i)=>'Proposition '+(i+1))]
  function write(r:Item,[prompt,answer,...options]:string[]):Item {
    if(mode==='ordre')return {...r,prompt,answer:prompt}
    return choices?{...r,prompt,answer,choices:options}:{...r,prompt,answer}
  }
  const bank=series('pronoms/'+mode+'/'+draw,ordered,count,fields,
    r=>mode==='ordre'?[r.prompt]:[r.prompt,r.answer,...(choices?r.choices!:[])],write,
    minimum,([prompt,answer,...options])=>{
      if (['phrases','choix','indice','images','remplacer','proprietaire','voyelles'].includes(mode) && prompt.split('…').length!==2) return 'Gardez une seule lacune « … ».'
      if (choices && (new Set(options).size!==choices || !options.includes(answer))) return 'Proposez des réponses différentes et incluez la bonne réponse.'
      if (mode==='classer' && !ordered[0].choices!.includes(answer))return 'Choisissez l’un des trois pronoms du tableau.'
      if (mode==='texte' && prompt.split('…').length-1!==answer.split('/').length) return 'Séparez les réponses par des barres obliques, une par lacune.'
      if (mode==='tableau' && answer.split('/').length!==4) return 'Indiquez les quatre formes séparées par des barres obliques.'
    })
  // Les objets et les personnes distinguent les énoncés « C’est … » dans le sélecteur.
  bank.pool.preview=(values,i)=>{
    const r=write(ordered[i],values)
    const cue=[r.person,r.noun,r.source, r.choices?.join(' / ')].filter(Boolean)
    return [...cue,r.prompt].join(' · ')
  }
  return bank
}
