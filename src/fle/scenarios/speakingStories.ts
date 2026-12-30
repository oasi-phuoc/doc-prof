import csc from '@/tcf/content/a0-a1/po.json'
import { missions, ready, titles, withoutArt, type MissionId, type Parcours } from '../fide/catalogue'
import { scenarios } from '../fide/parcours'
import sequences from './series-tcf-a1.json'
import prompts from './reperes-po-a1.json'

type Story = {
  title:string
  images?:readonly string[]
  cues:readonly string[]
  instruction:string
  questions:readonly string[]
  model:string
}
const illustrated='Observez les quatre images. Racontez l’histoire dans l’ordre.'
const cscByPath=new Map<string,Pick<Story,'questions'|'model'|'images'>>()
for (const {support:{images,questions,description_modele}} of csc) {
  if (images?.length===4 && questions && description_modele)
    cscByPath.set(images[0],{images,questions,model:description_modele})
}
const tcf:Record<string,Record<string,string>>=sequences
const additional:Record<string,string[][]>=prompts
const banks=new Map<string,Story[]>()

function publishedStory(id:Parcours):Story {
  const title=titles[id]
  if (!withoutArt.has(id)) {
    return {title,images:[1,2,3,4].map(n=>'/lib/images/fle/fide/'+id+'-'+n+'.webp'),
      cues:[],instruction:illustrated,questions:['Qui voyez-vous ? Où sont les personnes ?',
        'Que font-elles au début ? Et après ?', 'Comment se termine l’histoire ?'],
      model:scenarios[id].scenes.join(' ')}
  }
  // Avant la livraison des quatre illustrations, la mission se joue à partir des indices.
  const {question,alternative,answer,detail}=missions.get(id as MissionId)!.item
  return {title, instruction:'À deux, jouez la scène. Une personne se trompe. L’autre la corrige.',
    questions:['Quelle question posez-vous ?', 'Que répondez-vous pour corriger l’erreur ?'],
    cues:[question,'Erreur · '+alternative,'Bonne information · '+answer,'Précision · '+detail],
    model:'— '+question+' — '+alternative+' ? — Non. '+answer+'. '+detail+'.'}
}

export function speakingStories(unit:string):Story[] {
  const cached=banks.get(unit)
  if (cached) return cached
  const stories:Story[]=[]
  for (const [prefix,title] of Object.entries(tcf[unit] ?? {})) {
    const support=cscByPath.get('/lib/images/tcf/po/a1/'+prefix+'-1.webp')!
    stories.push({title,instruction:illustrated,cues:[],...support})
  }
  // Une seule occurrence du retour de baskets, qui figure dans deux menus FIDE.
  // Les trois banques famille avaient déjà dix scénarios enregistrés par indice.
  // Ajouter leurs nouvelles missions à la fin pour conserver les fiches existantes.
  const family = ['a1-l02','etatCivil','parente'].includes(unit)
  const extras:Story[]=[]
  for (const id of ready[unit] ?? []) {
    if (id==='retour' && unit==='tenue') continue
    if (family) extras.push(publishedStory(id))
    else stories.push(publishedStory(id))
  }
  for (const [title,a,b,c,d,model] of additional[unit] ?? []) {
    stories.push({title,cues:[a,b,c,d],instruction:'Imaginez une scène avec ces quatre indices. Racontez-la dans l’ordre.',
      questions:['Où êtes-vous ? Que se passe-t-il ?', 'Que dites-vous à l’autre personne ?'],
      model:'Par exemple, vous pouvez dire « '+model+' »'})
  }
  stories.push(...extras)
  banks.set(unit,stories)
  return stories
}
