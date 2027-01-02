import { positionSentence, positionValues } from './positions'
import { IllustratedChoices } from '../grammaire/a1/prepositions/Sheet'
import { Matching } from '../grammaire/Matching'
import { GenreNombre } from './GenreNombre'
import { ReadingClock } from '@/components/ReadingClock'
import { familyPicture, FamilyPicture } from '../dossier/FamilyPictures'
import { AnswerBox } from '@/fle/AnswerBox'
import { familyWords } from './famille'
import { vocabularyPractice, storyPractice, sentenceOf, type ExerciseCard } from './practice'
import { greetingSituations } from '../salutations'
import { Consigne } from './Consigne'
import type { Face } from '../dossier/parcours'
import { SentenceOrder } from './SentenceOrder'
import { a1Batches, eligible, groups, progression, wordsPerPage } from './progression'
import { definition, type Card, vowel } from './lexique'
import { cloze, example } from './textes'
import { letter } from './plan'
import { mix } from './Exercices'
import './vocabulaire-a1.css'

function Pieces({parts}:{parts:string[]}) {
  return <span className="va-puzzle">{parts.map((part,i)=>
    <span key={i}>{part}</span>)}</span>
}

const unitSkills:Record<string,string[]> = {
  descriptionLieu: [
    'Je situe un objet par rapport à un autre.',
    'Je nomme avec « c’est » et je signale une présence avec « il y a ».',
    'Je trouve un objet grâce à un indice oral.',
    'Je repère la place d’un objet dans un message.',
    'Je dis où se trouve un objet sur la table.',
    'Je décris une pièce en deux phrases.',
    'Je guide un camarade qui cherche ses clés.',
  ],
  portrait: [
    'Je décris la taille, les cheveux et les yeux.',
    'J’accorde l’adjectif avec le sujet ou avec le nom qu’il décrit.',
    'Je reconnais un personnage à sa description.',
    'Je retrouve le portrait qui correspond au texte.',
    'Je décris un personnage sans dire son nom.',
    'Je donne deux indices pour reconnaître une personne.',
    'J’aide un ami à retrouver un visiteur à la gare.',
  ],
  caractere: [
    'Je nomme des traits de caractère.',
    'J’accorde l’adjectif avec la personne ou le groupe.',
    'Je reconnais un trait de caractère dans un dialogue.',
    'Je relie une action à une qualité.',
    'Je décris le caractère d’un personnage.',
    'Je présente deux collègues imaginaires.',
    'Je propose une personne pour accueillir un groupe et je dis pourquoi.',
  ],
  dateInvitation: [
    'Je repère un jour, une semaine, un mois et une année.',
    'Je distingue « lundi » et « le lundi ».',
    'Je comprends le jour proposé au téléphone.',
    'Je retrouve une date dans un calendrier.',
    'Je dis quand j’ai cours chaque semaine.',
    'Je note un changement de jour.',
    'Je propose une nouvelle date de rendez-vous.',
  ],
  mois: [
    'Je retrouve les douze mois dans l’ordre.',
    'Je distingue « en juin » et « le 5 juin ».',
    'Je reconnais le mois d’une fête.',
    'Je retrouve une date sur une invitation.',
    'Je demande la date d’une sortie.',
    'J’écris une date avec le mois en lettres.',
    'Je vérifie avec un ami le jour de notre sortie.',
  ],
  saisons: [
    'Je nomme les saisons et des fêtes en Suisse.',
    'Je dis « au printemps », « en été » et « à Noël ».',
    'Je comprends quand a lieu une fête.',
    'Je repère la saison sur une affiche.',
    'Je dis à quelle période a lieu le carnaval.',
    'J’annonce une fête dans un court message.',
    'Je choisis avec un ami une activité de saison.',
  ],
  heureInvitation: [
    'Je lis les deux aiguilles et je reconnais les quarts d’heure.',
    'Je distingue « il est neuf heures » et « à neuf heures ».',
    'Je comprends une heure dans un message vocal.',
    'Je retrouve une heure sur une invitation.',
    'Je demande et je donne l’heure.',
    'Je confirme un horaire par écrit.',
    'Je fixe un rendez-vous avec une autre personne.',
  ],
  'a1-l02': [
    'Je nomme les personnes de ma famille.',
    'Je choisis le bon déterminant possessif.',
    'Je reconnais les membres d’une famille dans un dialogue.',
    'Je retrouve les parents et les enfants sur un arbre.',
    'Je présente ma famille à une autre personne.',
    'J’écris deux phrases sur ma famille.',
    'Je montre une photo et je présente les personnes.',
  ],
  etatCivil: [
    'Je comprends les mots de la situation familiale.',
    'Je distingue une durée, une date et un moment à venir.',
    'Je comprends si une personne est en couple.',
    'Je repère la situation familiale dans un message.',
    'Je parle de ma situation avec le verbe être.',
    'J’accorde marié au féminin et au pluriel.',
    'Je demande des nouvelles de la famille d’un ami.',
  ],
  parente: [
    'Je nomme les membres de la famille élargie.',
    'Je choisis « à », « de » ou « avec » pour parler des liens.',
    'Je comprends de qui on parle dans une famille.',
    'Je retrouve les liens de parenté sur un arbre.',
    'Je présente les liens entre deux personnes.',
    'Je relie deux personnes avec de ou d’.',
    'Je présente deux branches de ma famille.',
  ],
}
function Review({unit}:{unit:string}) {
  const greetings=unit==='salutations'
  const skills = [
    ['Vocabulaire', greetings ? 'Je salue une personne et je dis au revoir.' : 'Je comprends et je réutilise les mots du cours.'],
    ['Grammaire', greetings ? 'Je choisis « tu » ou « vous ».' : 'Je construis une phrase avec la règle du cours.'],
    ['Écouter', greetings ? 'Je reconnais les salutations dans un dialogue.' : 'Je comprends un message oral.'],
    ['Lire', greetings ? 'Je repère qui se salue dans le texte.' : 'Je trouve une information dans le texte.'],
    ['Parler', greetings ? 'Je demande des nouvelles et je réponds.' : 'Je pose une question et je réponds.'],
    ['Écrire', greetings ? 'Je salue un ami ou mon professeur par écrit.' : 'J’écris un message adapté à la situation.'],
    ['En situation', greetings ? 'Je parle à un ami, puis à mon professeur.' : 'Je joue un dialogue avec une autre personne.'],
  ]
  return <>
    <p>Pour chaque ligne, <b>cochez</b> une case.</p>
    <table><thead><tr><th>Je fais le point</th><th>Seul</th><th>Avec de l’aide</th><th>À revoir</th></tr></thead>
      <tbody>{skills.map(([title,skill],i)=>
        <tr key={title}><td><b>{title}</b><br/>{unitSkills[unit]?.[i] ?? skill}</td><td><AnswerBox/></td><td><AnswerBox/></td><td><AnswerBox/></td></tr>)}</tbody>
    </table>
    {['Une phrase que je sais dire','Ce que je veux encore travailler'].map(p=>
      <div className="va-review" key={p}><b>{p}</b><div/><div/></div>)}
  </>
}

export function VocabularyExercise({id,cards,correction,draw,face,offset}:{id:number,offset:number,cards:Card[],correction:boolean,draw:number,face:Face}) {
  const {help,textIndex,storyRevision,quantity,reconstruction,proposals} = face.options.training!
  const rows:ExerciseCard[] = cards
  const num = (i:number)=><b className="fle-num">{offset+i+1}.</b>
  const other = mix(rows,draw+171)
  const key = (s:string)=>correction ? <b className="fd-key">{s}</b> : null
  const family=['a1-l02','etatCivil','parente'].includes(face.unit)
  function picture(c:Card, hint=true) {
    const visual = familyPicture(face.unit,c)
    return visual ? <FamilyPicture picture={visual} hint={hint}/> : <img src={c.image} alt=""/>
  }
  const labelOf=(c:Card)=>familyWords.has(c.word) && c.word.includes(' / ') ? c.word : c.label
  if (id===50) return <Review unit={face.unit}/>
  if (id===52) return <IllustratedChoices offset={offset} correction={correction} rows={rows.map(c=>{
    const [prompt,answer,...choices]=c.custom??positionValues(c,draw)
    return {image:c.image,prompt,answer,choices}
  })}/>
  if (id===53) return <div className="fp fr-relations prep-practice" data-kind="relier">
    <Matching items={rows.map(c=>({image:c.image,prompt:c.word,answer:c.custom?.[0]??positionSentence(c)}))}
      offset={offset} draw={draw} correction={correction}/>
  </div>
  if (id===51) return <div className="va-situations">{rows.map(({word,custom},i)=>{
    const [line,x,y]=greetingSituations[word]
    const [prompt,answer,a,b]=custom??[line,word[0].toUpperCase()+word.slice(1),x,y]
    return <div key={word}><p>{num(i)} {prompt}</p>
      <div>{mix([a,answer,b],draw+offset+i).map(option=>
        <span key={option}>{option}<AnswerBox checked={correction && option===answer}/></span>)}</div>
    </div>
  })}</div>
  if (id===49) {
    const count=Math.min(face.vocabularyBatch?.total ?? quantity ?? 8,cards.length,8)
    const {title,opening,transition,paragraphs,answers,ending,bank} = cloze(face.unit,cards,draw,textIndex,storyRevision===2?8:count,storyRevision??1)
    if(storyRevision===2 && (face.options.practice || count<answers.length)){
      // Les fragments sont liés. Remplir les blancs non retenus dans le récit
      // au lieu de juxtaposer les morceaux des seules questions sélectionnées.
      const rows=storyPractice(face.unit,cards,draw,face.options.training!).select(face.options.practice)
      const active=new Set(rows.slice(0,count).map(g=>g.index))
      const ordered=rows.sort((a,b)=>a.index-b.index)
      const kept:typeof paragraphs[number]=[]
      const labels:string[]=[]
      let prefix=''
      for(const g of ordered){
        if(!active.has(g.index)){
          prefix+=g.before+g.answer+g.after+' '
          continue
        }
        answers[kept.length]=g.answer
        labels.push(g.label)
        kept.push({...g,before:prefix+g.before,index:kept.length})
        prefix=''
      }
      if(kept.length){
        kept[kept.length-1].after+=prefix?' '+prefix.trimEnd():''
        answers.length=kept.length
        bank.splice(0,bank.length,...mix(labels,draw+319))
        paragraphs.splice(0,paragraphs.length,kept)
      }
    } else if(face.options.practice){
      const chosen=storyPractice(face.unit,cards,draw,face.options.training!).select(face.options.practice).slice(0,answers.length)
      const labels=mix(chosen.map(g=>g.label),draw+319)
      paragraphs.flat().forEach((g,i)=>{
        const {before,after,image,answer,clock}=chosen[i]
        Object.assign(g,{before,after,image,clock})
        answers[i]=answer
        bank[i]=labels[i]
      })
    }
    const byImage = new Map(cards.map(c=>[c.image,c]))
    const start=face.vocabularyBatch?.offset??0
    const end=start+(face.vocabularyBatch?.length??answers.length)
    return <div className="va-story">
      {family ? <p><b>Choisissez</b> un mot de la liste pour chaque image. Écrivez-le sans l’article.</p>
        : storyRevision===2
        ? <p><b>Observez</b> les images. <b>Utilisez</b> chaque mot une seule fois.{['dateInvitation','saisons'].includes(face.unit) && ' Ne répétez pas un article déjà écrit.'}</p>
        : ['descriptionLieu','portrait','caractere'].includes(face.unit)
        ? <p><b>Regardez</b> les images. <b>Complétez</b> le texte avec les mots de la liste.</p>
        : <p><b>Choisissez</b> les mots. <b>Regardez</b> les articles pour écrire le singulier ou le pluriel.</p>}
      <div className="va-bank">{bank.map((word,i)=><b key={i}>{word}</b>)}</div>
      <h3>{title}</h3>
      {!start && opening && <p>{opening}</p>}
      {paragraphs.map(lines=>lines.filter(g=>g.index>=start && g.index<end)).map((lines,i)=>lines.length>0 && <p key={i}>{i===1 && lines[0]===paragraphs[1][0] && transition && <>{transition} </>}{lines.map(({before,after,index,image,clock},j)=>
        <span key={j}>{before}<span className="va-gap">
          <strong>({index+1})</strong>
          {clock ? <ReadingClock clock={clock} highlight={answers[index]==='la petite aiguille'?'hour':answers[index]==='la grande aiguille'?'minute':undefined}/>
            : image && (family && byImage.has(image) ? picture(byImage.get(image)!,false) : <img src={image} alt=""/>)}
          <span className="fle-blank">{key(answers[index])}</span>
        </span>{after} </span>)}</p>)}
      {end>=answers.length && ending && <p>{ending}</p>}
    </div>
  }
  if (id===5) return <div className="va-copy">{rows.map((c,i)=><div key={i}>
    {picture(c,false)}<span>{num(i)} {labelOf(c)}</span><span className="va-write">{key(labelOf(c))}</span>
  </div>)}</div>
  if (id===9) return <>
    {correction && <p className="va-bank"><b>À dicter</b>　{other.map((c,i)=>letter(i)+'. '+c.label).join('　')}</p>}
    <div className="va-pictures" data-rows={Math.ceil(rows.length/3)}>{rows.map((c,i)=><figure key={i}>
      {picture(c)}<div>{key(letter(other.indexOf(c)))}</div>
    </figure>)}</div>
  </>
  if (id===3) return <div className="va-voice" data-columns={face.options.training?.syllableColumns ?? 1}>{rows.map((c,i)=><div key={i}>
    {num(i)}<Pieces parts={c.custom?.[0].split(/\s*\/\s*/)??groups(c)}/>
  </div>)}</div>
  if (id===7) return <div className="va-match">{rows.map((c,i)=><div key={i}>
    <span>{num(i)} {labelOf(c)}</span>
    <strong>•</strong><span>{key(letter(other.indexOf(c)))}</span><strong>•</strong>
    <span><b className="fle-num">{letter(i)}.</b> {picture(other[i])}</span>
  </div>)}</div>
  if (id===29) return <GenreNombre rows={rows} correction={correction} offset={offset}/>
  if (id===48) return <div className="va-dictation">{rows.map((c,i)=><div key={i}>
    {num(i)}<span className="va-write">{key(c.label)}</span>
  </div>)}</div>
  return <div className="va-lines">{rows.map((c,i)=>{
    const {bare,label,pair,custom} = c
    const seed = draw+(c.index??(offset+i))
    const parts = custom?.[0].split(/\s*\/\s*/)??groups(c)
    const phrase = id===36 && custom?custom[0].replace('…','~'):example(c,seed)
    const answer = custom?.[id===38?0:1]??sentenceOf(face.unit,id,c,seed)
    function line() {
      if(custom && [11,27,28,33,34].includes(id))return <><span>{custom[0]}</span><span className="va-write">{key(custom[1])}</span></>
      switch (id) {
        case 11: return <><span>{definition(c)}{help==='guide' && <small>Je commence par « {bare[0]} ».</small>}</span>
          <span className="va-write">{key(bare)}</span></>
        case 17: return <>{reconstruction==='slashes' ? <span>{mix(parts,seed).join(' / ')}</span> : <Pieces parts={mix(parts,seed)}/>}<span className="va-write">{key(custom?.[1]??label)}</span></>
        case 21: case 22: return <span className="va-mask">
          {c.prefix && !c.prefix.endsWith('’') && <span>{c.prefix.trim()}</span>}
          {bare.split(/\s+/).map((word,k)=><span key={k}>{!k && c.prefix.endsWith('’') && c.prefix}{[...word].map((x,j)=>
            /\p{L}/u.test(x) && vowel.test(x)===(id===21) ? <span key={j}>{key(x)}</span> : x)}</span>)}
        </span>
        case 28: return <><span>{c.indefinite}{bare}</span><span className="va-write">{key(c.definite+bare)}</span></>
        case 27: return <><span>{c.definite}{bare}</span><span className="va-write">{key(c.indefinite+bare)}</span></>
        case 31: case 32: {
          const male = id===31
          if (face.unit==='a1-l02' || face.unit==='parente' || face.unit==='portrait') {
            const prompt=custom?.[0]??(male?pair!.masculine:pair!.feminine)
            const answer=custom?.[1]??(male?pair!.feminine:pair!.masculine)
            return <><span>{prompt}</span><span className="va-write">{key(answer)}</span></>
          }
          if(custom)return <><span>{male?'Il':'Elle'} est {custom[0]}.</span><span className="va-write">{male?'Elle':'Il'} est {key(custom[1])}</span></>
          if (face.unit==='salutations') return <><span>{male?pair!.masculine:pair!.feminine}</span>
            <span className="va-write">{key(male?pair!.feminine:pair!.masculine)}</span></>
          return <><span>{male?'Il est '+pair!.masculine:'Elle est '+pair!.feminine}.</span>
            <span className="va-write">{male?'Elle':'Il'} est {key(male?pair!.feminine:pair!.masculine)}</span></>
        }
        case 33: case 34: return <>
          <span>{id===33 ? c.singular : c.plural}</span>
          <span className="va-write">{key(id===33 ? c.plural : c.singular)}</span>
        </>
        case 36: return <>{help!=='autonome' && c.image && picture(c,false)}
          <span>{phrase.split('~')[0]}{key(custom?.[1]??bare) ?? <span className="fle-blank"/>}{phrase.split('~')[1]}
            {family && !custom && ['fils','enfant','ami','copain','petit ami'].includes(bare) &&
              <small> ({bare.replaceAll(' ','').length} lettres)</small>}</span></>
        case 38: return <SentenceOrder sentence={answer} card={c} seed={seed} correction={correction} proposals={proposals}/>
        case 40: return <div>{custom?.[0]??label}<p className="va-write">{answer && key('Ex. '+answer)}</p></div>
      }
    }
    return <div className="va-row" key={i}>{num(i)}{line()}</div>
  })}</div>
}

export function VocabulaireA1({face,correction,cards,exerciseNumbers}:{exerciseNumbers?:number[],face:Face,correction:boolean,cards:Card[]}) {
  const {tasks} = face.session!
  const training = face.options.training!
  const saved = face.options.step && !training.quantity && !tasks.some(t=>[17,32,34,38,40,48].includes(t.id) ||
    t.id===31 && (face.unit==='a1-l02' || face.unit==='parente'))
  const draw = face.options.draw ?? 0
  return <article className="fle-activity fle-dossier va-sheet" data-unit={face.unit} data-step="vocabulaire">
    {tasks.map(({id,batch},i)=>{
      const batches = saved
        ? [cards.slice(batch*wordsPerPage,(batch+1)*wordsPerPage).filter(card=>eligible(card,id))]
        : a1Batches(cards,id,training,draw)
      const slice=id===49 ? undefined : face.vocabularyBatch
      const offset = slice?.offset ?? (saved ? batch*wordsPerPage : batches.slice(0,batch).reduce((sum,b)=>sum+b.length,0))
      const practice=face.options.practice && vocabularyPractice(face.unit,cards,id,training,draw,face.options.practice.initialCount)
      const rows=practice ? practice.select(face.options.practice).slice(offset,offset+(slice?.length??practice.pool.defaults!.length)) : slice ? batches.flat().slice(offset,offset+slice.length) : batches[saved?0:batch] ?? []
      return <section key={id} data-format={id}>
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={face.unit==='salutations' && id===31 ? 'Remplacez « Monsieur » par « Madame ».'
          : face.unit==='salutations' && id===32 ? 'Remplacez « Madame » par « Monsieur ».'
          : id===38 && training.proposals==='none'
          ? 'Écrivez les phrases dictées par le professeur.'
          : progression.flatMap(([,items])=>[...items]).find(t=>t[0]===id)?.[1] ?? ''}/>
        <VocabularyExercise id={id} face={face} draw={draw+id*111} correction={correction} cards={rows} offset={offset}/>
      </section>
    })}
  </article>
}
