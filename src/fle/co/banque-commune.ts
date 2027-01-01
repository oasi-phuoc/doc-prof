import { listening, tracks } from '../dossier/ecoutes'
import { comprehension } from '../vocabulaire/groupe'
import { localDocuments } from '../voix-provisoires'
import retraits from './retraits.json'

export type ScriptCO = {
  titre: string
  type: string
  texte: string
  questions: string[][]
  src?: string
  openQuestions?: boolean
}
export type Banque = Record<string, ScriptCO[]>
export const scriptId=(unit:string,index:number)=>'fle-co-' + unit + '-' + String(index + 1).padStart(2,'0')
const localById=new Map(localDocuments.map(c=>[c.id,c.src]))

type Support = { id: string, title: string, source?: number, script?: ScriptCO }

export function createListeningBank(themes: Record<string, Banque>) {
  const scripts: Banque = {}
  for (const [file, bank] of Object.entries(themes)) {
    for (const [unit, entries] of Object.entries(bank)) {
      if (Object.hasOwn(scripts, unit)) throw new Error('Sous-thème CO déjà présent · ' + unit + ' · ' + file)
      scripts[unit] = entries.map((script,i)=>{
        const src=localById.get(scriptId(unit,i))
        return !script.src && src ? {...script,src,openQuestions:script.questions.some(q=>q.length===2)} : script
      })
    }
  }

  // Les numéros des anciens QR restent réservés dans titres-ecoutes.json.
  // Garder aussi la position de chaque enregistrement retenu dans les fiches sauvegardées.
  function catalogue(unit: string): Support[] {
    const manuscripts = (scripts[unit] ?? []).map((script, index) => ({
      id: scriptId(unit,index), title: script.titre, script,
    }))
    const items: Support[] = []
    for (const [source,[id,src]] of (tracks[unit] ?? []).entries()) {
      const { code, title } = comprehension(src)
      if (Object.hasOwn(retraits,code)) {
        const replacement = manuscripts.shift()
        if (replacement) items.push(replacement)
      } else {
        items.push({ id, title, source })
      }
    }
    return [...items, ...manuscripts]
  }
  const supports: Record<string, Support[]> = Object.fromEntries(
    Array.from(new Set([...Object.keys(tracks),...Object.keys(scripts)])).map(unit => [unit, catalogue(unit)]))

  const enregistrements = new Map(Object.values(scripts).flat().filter(s=>s.src).map(s=>[s.src,s]))
  function recordedScript(src: string) {
    return enregistrements.get(src)
  }
  function supportsFor(unit:string) {
    return supports[unit]
  }

  function supportCO(unit: string, index = 0) {
    const item = supports[unit][index] ?? supports[unit][0]
    if (item.source != null) {
      return { ...listening(unit,item.source), title: item.title, script: undefined }
    }
    const script = item.script!
    return { id:item.id, title:script.titre, src:script.src, transcription:script.texte, script }
  }
  return { scripts, supports, recordedScript, supportsFor, supportCO }
}
