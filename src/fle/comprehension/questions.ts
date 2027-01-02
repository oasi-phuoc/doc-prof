import recordings from './ecoutes.json'
import trios from '../dossier/trios.json'
import { createRng, shuffle } from '@/math/rng'
import { groups, pictures } from './images.json'
import type { TcfCoComplet, TcfCoAssociation, TcfCoImages, TcfQuestion, TcfQuestionQcmTexte, TcfTypeReponse } from '@/tcf/types'

export type Skill = 'CE' | 'CO'
export type Choice = { text: string, correct: boolean, image?: string }
export type Question = {
  prompt: string, answer: string, choices: Choice[], initial: TcfTypeReponse
  images?: Choice[]
  image?: string
  track?: number
  reference?: boolean
}

// Conserver les passages à comparer quand la réponse doit être rédigée.
export function questionPrompt(q:Question, mode:TcfTypeReponse) {
  return q.reference && mode==='lignes'
    ? q.prompt+' ('+q.choices.map(c=>c.text).join(' · ')+')'
    : q.prompt
}
export type QuestionEdit = Partial<Pick<Question,'prompt'|'answer'>> & { tcf?: TcfQuestion, values?:string[] }
export type QuestionEdits = Record<number, QuestionEdit>
export type Picked = { key: string, ids: number[], initialCount?:number, edits?: QuestionEdits }

// Une modification appartient au support et au numéro dans sa banque, même
// après une permutation ou une désélection temporaire de la question.
export function editedQuestion(q:Question, edit?:QuestionEdit):Question {
  if (!edit) return q
  if (edit.tcf) {
    const source = edit.tcf
    const textChoices = source.type_reponse === 'qcm_texte' ? source.choix : source.formes?.qcm_texte?.choix
    const imageChoices = source.type_reponse === 'qcm_image' ? source.choix : source.formes?.qcm_image?.choix
    const choices = textChoices?.map(choice => {
      const previous = q.choices.find(item => item.text.trim().toLowerCase() === choice.texte.trim().toLowerCase())
      return { text: choice.texte, correct: Boolean(choice.correct), ...(previous?.image && { image: previous.image }) }
    })
    const images = imageChoices?.map(choice => {
      const previous = q.images?.find(item => item.image === choice.image)
      return { text: choice.alt ?? previous?.text ?? '', image: choice.image, correct: Boolean(choice.correct) }
    })
    const answer = source.type_reponse === 'lignes' ? source.reponse_modele
      : source.type_reponse === 'qcm_image' ? imageChoices?.find(choice => choice.correct)?.alt
        : textChoices?.find(choice => choice.correct)?.texte
    const responseAnswer = answer ?? source.formes?.lignes?.reponse_modele
    return {
      ...q,
      prompt: source.enonce,
      answer: responseAnswer ?? q.answer,
      choices: choices ?? q.choices,
      images: images?.length ? images : undefined,
      image: source.image,
      initial: source.type_reponse,
    }
  }
  const prompt=edit.prompt ?? q.prompt
  if (!edit.answer || edit.answer===q.answer) return {...q,prompt}
  const answer=edit.answer
  const matches=(choice:Choice)=>choice.text.trim().toLowerCase()===answer.trim().toLowerCase()
  const existing=q.choices.find(matches)
  const choices=q.choices.map(c=>existing
    ? {...c,text:c===existing?answer:c.text,correct:c===existing}
    : c.correct ? {text:answer,correct:true} : c)
  // Ne jamais conserver le dessin d’une ancienne réponse. Si l’enseignant
  // choisit un autre libellé déjà illustré, déplacer aussi la coche du corrigé.
  const illustrated=q.images?.find(matches)
  const images=illustrated ? q.images?.map(c=>({...c,text:c===illustrated?answer:c.text,correct:c===illustrated})) : undefined
  const initial=!images && q.initial==='qcm_image' ? 'qcm_texte' : q.initial
  return {...q,prompt,answer,choices,images,initial}
}
export type Pool = { key: string, questions: Question[], defaults?: number[] }
export function picked(pool: Pool, saved?: Picked) {
  const ids = saved?.key === pool.key ? [...new Set(saved.ids)].filter(i => Number.isInteger(i) && pool.questions[i]) : []
  if (ids.length) return ids
  return pool.defaults ?? pool.questions.slice(0,5).map((_,i) => i)
}

const clean = (value: string) => value.toLowerCase().replace(/['’]/g,' ').replace(/[^\p{L}\d]+/gu,' ').trim()
const noun = (value: string) => clean(value).replace(/^(?:à |dans |sur |de |c est )?(?:au |du |aux |le |la |les |l |un |une |des )?/,'')
const inside = (text: string, word: string) => !!word && (' '+text+' ').includes(' '+word+' ')
const picture = new Map(Object.entries(pictures).map(([word,path])=>[noun(word),path]))
picture.set('joues',pictures['la joue'])
picture.set('oreilles',pictures['l’oreille'])
const days = ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
const families = [...groups, ['Quel jour',...days],
  ['Quel mois','janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],
  ['Quelle saison','le printemps','l’été','l’automne','l’hiver'],
  ['Quelle langue','le français','l’italien','l’espagnol','l’allemand','l’anglais','le portugais'],
  ['Quel moment de la journée','le matin','le soir','l’après-midi','la nuit'],
  ['Quelle ville','Lausanne','Sion','Berne','Genève','Martigny','Fribourg','Neuchâtel','Zurich','Paris'],
  ['Quel prénom','Lina','Sofia','Mei','Ana','Rui','Léo','Inès','Dany','Léa','Nora','Mila','Paul','Nadia','Lucas','Noé','Tom','Olena','Idris','Zoé','Samira','Maksym','Bilal','Yara','Carlos'],
].map(([category,...words])=>({ category, entries:words.map(word=>({word,token:noun(word)})) }))

function seedOf(text:string) {
  let n=17
  for (const c of text) n=(Math.imul(n,31)+c.charCodeAt(0))>>>0
  return n
}

function optionsFor(prompt:string,answer:string,source:string) {
  const token = noun(answer)
  const corpus = clean(source)
  const rng = createRng(seedOf(prompt+answer))
  for (const {entries} of families) {
    if (!entries.some(e=>e.token===token)) continue
    const other = entries.filter(e=>e.token!==token && !inside(corpus,e.token))
    if (other.length>=2) return shuffle(rng,other).slice(0,2).map(e=>e.word)
  }
  const number = answer.match(/\d+/)
  if (number && number[0].length<=3) {
    const n=Number(number[0])
    const limit=/\d\s*h\b/.test(answer)?23:999
    const values=[n-1,n+1,n+2,n-2,n+3,n-3].filter(k=>k>0&&k<=limit && !inside(corpus,String(k)))
    if(values.length>=2)return values.slice(0,2).map(k=>answer.replace(/\d+/,String(k)))
  }
  if (/^qui |prénom|quel nom/i.test(prompt) && /^[\p{Lu}][\p{L}’'-]+(?: [\p{Lu}][\p{L}’'-]+)?\.?$/u.test(answer))
    return shuffle(rng,['Jules','Yasmine','Amélie','Samir','Maya','Benoît'].filter(v=>!inside(corpus,clean(v)) && clean(v)!==clean(answer))).slice(0,2)
  return []
}

// Deux heures séparées de douze heures ont le même cadran.
function imageChoices(choices:Choice[]) {
  if(choices.length<3 || choices.some(c=>!c.image))return
  const keys=choices.map(c=>{
    const hour=noun(c.text).match(/^(\d+) h(?: (\d+))?$/)
    return hour ? Number(hour[1])%12+':'+(hour[2]??'00') : c.image
  })
  if(new Set(keys).size===choices.length)return choices
}

// Pour les objets des situations, préférer les autres objets illustrés de la
// banque. Un même dessin ne peut pas représenter deux choix dans un QCM.
export function objectQuestion(row:readonly string[],text:string,objects:string[]) {
  const target=picture.get(noun(row[1]))
  if(!target)return
  const possible=new Map<string,string>()
  const corpus=clean(text)
  for(const word of objects){
    const token=noun(word)
    const src=picture.get(token)
    if(src && src!==target && !inside(corpus,token))possible.set(src,word)
  }
  if(possible.size<2)return
  const others=shuffle(createRng(seedOf(text)),Array.from(possible.values())).slice(0,2)
  return question([...row,...others],text)
}

// Le signe distingue les niveaux d’un ascenseur, même après normalisation.
const choiceKey = (value: string) => clean(value.replace(/^[−-](?=\d)/, 'moins '))

export function question(row:readonly string[], text:string, initial:TcfTypeReponse='lignes'):Question {
  const [prompt,answer,...alternatives]=row
  const distractors=alternatives.length ? alternatives : optionsFor(prompt,answer,text)
  const values=[answer,...distractors].filter((v,i,all)=>v && all.findIndex(a=>choiceKey(a)===choiceKey(v))===i)
  const choices=values.length<2?[]:shuffle(createRng(seedOf(prompt+answer)),values.map((v,i)=>({
    text:v,correct:i===0,image:picture.get(noun(v)),
  })))
  const images=imageChoices(choices)
  return {prompt,answer,choices,images,initial}
}

// Compléments vérifiables dans le support. On exclut les familles ambiguës
// et tout autre choix présent dans le document ou dans la transcription.
export function complete(text:string, skill:Skill, base:Question[]):Question[] {
  if (base.length>=5 || !text) return base
  const rows=[...base]
  const corpus=clean(text)
  const spoken=skill==='CO'
  const seen=clean(base.map(q=>q.answer).join(' '))
  function add(row:string[]) {
    if(rows.length<5 && !rows.some(q=>clean(q.prompt)===clean(row[0]) || noun(q.answer)===noun(row[1]))) {
      rows.push(question(row,text,'qcm_texte'))
    }
  }
  for(const {category,entries} of families){
    if(rows.length>=5) break
    const hits=entries.filter(e=>inside(corpus,e.token))
    if(hits.length!==1 || inside(seen,hits[0].token))continue
    const {word,token}=hits[0]
    if(category==='Quelle heure' && !new RegExp('(?:^|\\D)'+word.replaceAll(' ','\\s*')+'(?!\\s*\\d)').test(text))continue
    if(['porte','livre','montre','marche','dos','français','café','suisse'].includes(token) &&
      !new RegExp('(?:^| )(?:le|la|un|une|ce|cette|ma|mon|sa|son|votre|ton|ta|du|au|en) '+token+'(?: |$)').test(corpus))continue
    if(category==='Quel prénom' && !text.includes(word))continue
    if(category==='Quel métier' && token==='photographe' && /photographie/i.test(text) && !/photographe\b/i.test(text))continue
    const wrong=shuffle(createRng(seedOf(text+word)),entries.filter(e=>e.token!==token&&!inside(corpus,e.token)))
    if(wrong.length>=2)add([category+(spoken?' entendez-vous ?':category.startsWith('Quelle ')?' est citée dans le texte ?':' est cité dans le texte ?'),word,wrong[0].word,wrong[1].word])
  }
  // Un repérage de quantité, seulement lorsque l’unité n’apparaît qu’une fois.
  for(const [pattern,prompt] of [
    [/\b\d{1,2}\s+ans\b/gi,'Quel âge est indiqué ?'],
    [/\b\d+\s+(?:francs|euros)\b/gi,'Quel montant est indiqué ?'],
    [/\b\d+\s+minutes\b/gi,'Quelle durée est indiquée ?'],
  ] as const) {
    const match=text.match(pattern)
    if(match?.length===1&&!inside(seen,clean(match[0])))add([prompt,match[0]])
  }
  addSequenceQuestions(text,spoken,rows,add)
  return rows
}

export function fromTcf(q:TcfQuestionQcmTexte, illustrated=false):Question {
  const choices=q.choix.map(c=>({text:c.texte,correct:!!c.correct,image:picture.get(noun(c.texte))}))
  const stock=q.formes?.qcm_image?.choix
  const images=stock?.length && stock.every(c=>c.image) && stock.filter(c=>c.correct).length===1
    ? stock.map(c=>({text:c.alt??'',image:c.image,correct:!!c.correct}))
    : imageChoices(choices)
  return {prompt:q.enonce,choices,images,image:q.image,initial:illustrated && images?'qcm_image':'qcm_texte',
    answer:choices.find(c=>c.correct)?.text || q.formes?.lignes?.reponse_modele || ''}
}

export function asTcf(q:Question):TcfQuestionQcmTexte {
  return { enonce:q.prompt,image:q.image,type_reponse:'qcm_texte',
    choix:q.choices.map((c,i)=>({id:String(i+1),texte:c.text,correct:c.correct})),
    formes:{lignes:{nb_lignes:1,reponse_modele:q.answer},
      ...(q.images && {qcm_image:{choix:q.images.map((c,i)=>({id:String(i+1),image:c.image!,alt:c.text,correct:c.correct}))}}),
    },
  }
}

const additions:Record<string,string[]> = recordings
const illustrations:Record<string,{enonce:string, images:Record<string,string>}> = trios

export function audioQuestions(text:string, pool:TcfQuestion[], path='', id='') {
  const originals=pool.filter((q):q is TcfQuestionQcmTexte=>q.type_reponse==='qcm_texte')
  const base=originals.map(q=>fromTcf(q))
  const rows=[...base]
  for(const line of additions[path]??[]) {
    const row=line.split('|')
    if(!rows.some(q=>q.prompt===row[0])) rows.push(question(row,text,'qcm_texte'))
  }
  const extra=complete(text,'CO',rows).slice(base.length).filter(q=>q.choices.length===3)
  return [...pool.map(q=>{
    if(q.type_reponse!=='qcm_texte' || q.formes?.qcm_image) return q
    const row=fromTcf(q)
    const trio=illustrations[id]
    if(trio?.enonce===q.enonce && row.choices.every(c=>trio.images[c.text])) {
      row.images=row.choices.map(c=>({...c,image:trio.images[c.text]}))
    }
    return row.images ? {...q,formes:{...q.formes,qcm_image:asTcf(row).formes!.qcm_image}} : q
  }),...extra.map(asTcf)]
}

export function listeningPool(ex:TcfCoComplet|TcfCoAssociation|TcfCoImages) {
  const {support}=ex
  const audio='audios' in support && support.audios?.length?support.audios:[support.audio]
  const implicit=audio.length>1 && ex.questions.length===audio.length && ex.questions.every(q=>q.audio==null)
  return audio.flatMap((path,i)=>{
    const transcript=Array.isArray(support.transcription)?support.transcription[i]:audio.length===1?support.transcription:''
    const original=implicit?[ex.questions[i]]:ex.questions.filter(q=>(q.audio??1)===i+1)
    if(!original.length)return []
    return audioQuestions(transcript??'',original,path,ex.id).map(q=>audio.length>1?{...q,audio:i+1}:q)
  })
}

// Repérer l’ordre des informations sans inventer de détails. Ces propositions
// sont des extraits distincts d’un même support, jamais d’une autre écoute.
function addSequenceQuestions(text:string,spoken:boolean,rows:Question[],add:(row:string[])=>void) {
  if(rows.length>=5)return
  const body=text.replace(/^.*?Documents? [A-Z]\.\s*/i,'').replace(/^\s*(?:Page \d+\.?\s*)?(?:(?:Exercice|Activité|Piste) \d+\.?\s*)?/i,'')
  const parts=body.split(/\n+|[.?!;…]+(?:\s+|$)/u)
    .map(line=>line.replace(/^[-–—\s«]+|[»\s]+$/gu,'').replace(/^[\p{Lu}][\p{Ll}]+\s*:\s*/u,''))
    .filter(p=>p.split(/\s+/).length>=2 && p.length<=95 && !/^(?:page|exercice|piste|activité) \d/i.test(p))
  const vocab=Array.from(new Set(body.match(/(?<![\p{L}’'])[\p{Ll}]{5,}(?!\p{L})/gu)??[]))
  const rng=createRng(seedOf(text))
  const medium=spoken?'dans l’enregistrement':'dans le texte'
  if(parts.length>=3 && new Set(parts.map(clean)).size===parts.length){
    const quote=(s:string)=>'« '+s+' »'
    const choices=parts.length>3?parts.slice(1,4):parts
    add(['Parmi ces passages, lequel vient en premier '+medium+' ?',...choices.map(quote)])
  }
  // Une phrase à compléter avec trois mots du support de même nature apparente.
  // Les noms propres, adresses et numéros ne sont jamais découpés.
  if(rows.length>=5 || vocab.length<3)return
  const used=clean(rows.map(q=>q.answer).join(' '))
  const candidates=shuffle(rng,Array.from(body.matchAll(/\b(le|la|les|des|une?|du|au|aux|mon|ma|mes|son|sa|ses|votre|notre|cette|ce) ([\p{Ll}]{4,})(?=[\s.,!?;:]|$)/gu)))
  for(const match of candidates){
    const word=match[2]
    if(inside(used,word) || ['petit','grand','autre','nouveau','premier','dernier','jeune','même','bonne','petite','grande','autres'].includes(word))continue
    const before=body.slice(0,match.index).split(/[.?!;\n]/).at(-1)!.trim().split(/\s+/).slice(-5).join(' ')
    const prefix=(before+' '+match[1]).trim()
    if(!before||prefix.length<10 ||prefix.length>50 || body.split(prefix+' ').length!==2)continue
    const wrong=shuffle(rng,vocab.filter(v=>v!==word && !prefix.includes(v) && !inside(used,v)))
    if(wrong.length<2)continue
    add(['Quel mot vient après « '+prefix+' » ?',word,...wrong.slice(0,2)])
    break
  }
}

// Seul l’ordre proposé change. Les identifiants des questions et les corrections
// enregistrées restent attachés à la banque, même après un mélange manuel.
export function listeningOrder(text:string,questions:Question[],ids=questions.map((_,i)=>i)) {
  const script=' '+clean(text)+' '
  function position(answer:string) {
    for (const phrase of [clean(answer),noun(answer)]) {
      if (!phrase) continue
      const match=' '+phrase+' '
      const index=script.indexOf(match)
      if (index>=0 && index===script.lastIndexOf(match)) return index
    }
    const words=noun(answer).split(' ').filter(w=>w.length>=4 && !/^(avec|dans|pour|elle|nous|vous|sans|leur|cette|sont|fait|plus|être)$/.test(w))
    for (const word of words) {
      const match=' '+word+' '
      const index=script.indexOf(match)
      if (index>=0 && index===script.lastIndexOf(match)) return index
    }
  }
  // Conserver la place des inférences et des réponses sans repère univoque.
  const positions=ids.map(i=>position(questions[i].answer))
  const found=ids.filter((_,i)=>positions[i]!=null)
  const rank=new Map(ids.map((id,i)=>[id,positions[i]]))
  found.sort((a,b)=>rank.get(a)!-rank.get(b)!)
  let next=0
  return ids.map((id,i)=>positions[i]==null?id:found[next++])
}
