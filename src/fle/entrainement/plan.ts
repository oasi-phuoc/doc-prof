import { nounValues } from './genre-nombre'
import { parcoursA2 } from '../grammaire/a2/parcours'
import { rencontres } from '../grammaire/a1/rencontres/modeles'
import { ateliers } from '../grammaire/a1/parcours'
import { atelierGrammaire } from '../grammaire/ateliers'
import { a1Plan } from './progression'
import type { Step, Word } from '../dossier/parcours'
import { catalogue, selection, type Training, type Session } from './catalogue'
import { describe, vowel, type Card } from './lexique'
import targets from './objectifs.json'
import targetsA2 from './objectifs-a2.json'

export const objectives = new Map(Object.entries({ ...targets, ...targetsA2 }))
export function letter(index:number):string {
  return (index<26 ? '' : letter(Math.floor(index/26)-1))+String.fromCharCode(65+index%26)
}
export const initial = (c: Card) => c.bare[0].toLowerCase()
const different = (cards: Card[], key: (c: Card) => string) =>
  cards.filter((c,i) => cards.findIndex(w => key(c) === key(w)) === i)

function accepts(c: Card, id: number) {
  switch (id) {
    case 1: case 9: case 46: case 5: case 6: case 7: case 8: case 10: case 41: return c.image
    case 3: case 16: return c.parts.length
    case 17: return new Set(c.parts).size > 1
    case 11: case 12: case 15: case 47: return c.gloss
    case 19: case 24: return /^[\p{L}]{3,}$/u.test(c.bare) && new Set(c.bare).size > 1
    case 20: return c.label.includes(' ')
    case 21: return vowel.test(c.bare)
    case 22: return [...c.bare].some(x => /\p{L}/u.test(x) && !vowel.test(x))
    case 23: return c.bare.length > 2
    case 26: return c.definite
    case 27: case 28: return c.indefinite
    case 29: return nounValues(c)
    case 30: return c.partitive
    case 31: case 32: return c.pair
    case 33: case 34: return c.singular && c.plural
    case 35: return c.gender || c.pair
    case 36: case 38: case 39: case 49: return c.phrase
    case 37: return c.phrase && c.image
    case 43: return c.prefix || c.indefinite
    default: return true
  }
}

export function minimumQuestions(id:number) {
  return [6,7,8,9,10,14,15,16,20,44,46,49].includes(id) ? 2 : 1
}

export function batches(all: Card[], id: number, quantity?:number) {
  let cards = all.filter(c => accepts(c,id))
  if ([6,7,8,9,10,46].includes(id)) cards = different(cards, c => c.image!)
  if (id === 15) cards = different(cards, c => c.gloss!)
  if (id === 16) cards = different(different(cards, c => c.parts[0]), c => c.parts.slice(1).join(''))
  if (id === 13) {
    const groups = different(cards,initial).map(c => cards.filter(w => initial(w) === initial(c)))
    return groups.flatMap((g,i) => g.length < 2 || groups.length < 2 ? [] : [[g[0],g[1],groups[(i+1)%groups.length][0]]]).slice(0,quantity)
  }
  if (id === 14 && new Set(cards.map(c => vowel.test(initial(c)))).size < 2) return []
  if (id === 50) return cards.length ? [cards] : []
  const min = minimumQuestions(id)
  if (id===38) quantity ??= 7
  if (quantity) cards = cards.slice(0,Math.max(min,quantity))
  if (cards.length < min) return []
  return [cards]
}

export const identityOrder=[2,4,1,3,7]

export function trainingPlan(words: Word[], training: Training, unit?:string, revision?:number): Step[] {
  if (training.subject==='vocabulaire' && training.ids?.includes(18)) {
    const ids = training.ids.filter(id=>id!==18)
    training = {...training,ids:ids.length ? ids : [17]}
  }
  if (training.sequence) return a1Plan(words, training, unit)
  const part = training.subject
  const cards = part === 'vocabulaire' ? words.filter(w => w.word.trim()).map(describe) : []
  const cible=part==='grammaire' && revision===3 && unit
  // Une fiche enregistrée en révision 3 peut encore référencer les anciens formats.
  // Les dossiers antérieurs sans sélection explicite conservent le parcours de leur révision.
  const parcours=part==='grammaire' && unit && (ateliers(unit,training.ids) ?? (training.ids?.length ? rencontres[unit] ?? parcoursA2[unit] : undefined))
  if (parcours && (cible && !training.ids?.length || training.ids?.some(id=>parcours[id]))) {
    const ids=Object.keys(parcours).map(Number).filter(id=>!training.ids?.length || training.ids.includes(id))
    return ids.map((id,index)=>({part,index,count:ids.length,session:{stage:0,tasks:[{id,batch:0}]}}))
  }
  const stages = catalogue(part).map(({titles}) => titles.filter(({id}) =>
    cible ? atelierGrammaire(cible,id,3) : part!=='grammaire' || unit!=='identite' || identityOrder.includes(id)).map(({id}) => ({
    id, count: part === 'grammaire' ? 1 : Number(batches(cards,id,training.quantity).length>0),
  })).filter(t => t.count))
  const ids = selection(training, stages.flat().map(t => t.id))
  const sessions: Session[] = []
  stages.forEach((tasks,stage) => {
    const active = tasks.filter(t => ids.includes(t.id))
    for (let batch = 0; batch < Math.max(...active.map(t => t.count)); batch++) {
      const tasks = active.filter(t => batch < t.count).map(({id}) => ({id,batch}))
      for (let i = 0; i < tasks.length;) {
        // Ne pas mettre sur la même page les deux sens d’une transformation,
        // ni une dictée et sa liste de mots. La remise en ordre demande
        // à elle seule une feuille entière avec les sept phrases par défaut.
        const fullPage = unit && ['a1-l02','parente','etatCivil','salsaA2','a2-l07','orientationA2','a2-l20'].includes(unit)
        const separate = (part==='grammaire' && (cible || unit==='identite' || tasks[i].id===6 ||
          fullPage && [3,8,13].includes(tasks[i].id))) ||
          (part === 'vocabulaire' && [31,32,33,34,43,44,45,48].includes(tasks[i].id))
        const length = separate ? 1 : 2
        sessions.push({stage, tasks:tasks.slice(i,i+length)})
        i += length
      }
    }
  })
  if (part==='grammaire' && unit==='identite') sessions.sort((a,b)=>identityOrder.indexOf(a.tasks[0].id)-identityOrder.indexOf(b.tasks[0].id))
  return sessions.map((session,index) => {
    const id=session.tasks[0].id
    const rows=part==='vocabulaire' && session.tasks.length===1 && id!==50 ? batches(cards,id,training.quantity) : []
    const total=id===13 ? rows.length : rows[0]?.length
    return {part,index,count:sessions.length,session,
      vocabularyBatch:total ? {offset:0,length:total,total} : undefined}
  })
}
