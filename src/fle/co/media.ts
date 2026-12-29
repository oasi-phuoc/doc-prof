import documents from './documents.json'
import { listeningTopics } from './selection'

// Les codes imprimés sont permanents. Ne pas renuméroter les entrées des deux banques.
export const recordings = new Map(documents.map(doc=>[doc.code,doc]))
export function documentsFor(unit:string) {
  return listeningTopics(unit).documents.map(code=>recordings.get(code)!)
}
export function recording(unit:string,index=0) {
  const bank=documentsFor(unit)
  return bank[index] ?? bank[0]
}
export const oralLabels={
  CO:'Compréhension orale · Type 1 · Document et questions',
  CO2:'Compréhension orale · Type 2 · Quatre dialogues en images',
}
