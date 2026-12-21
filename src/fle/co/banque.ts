import { listening, tracks } from '../dossier/ecoutes'
import { comprehension } from '../vocabulaire/groupe'
import a1_01 from './a1-01.json'
import a1_02 from './a1-02.json'
import a1_03 from './a1-03.json'
import a1_04 from './a1-04.json'
import a1_05 from './a1-05.json'
import a1_06 from './a1-06.json'
import a1_07 from './a1-07.json'
import a1_08 from './a1-08.json'
import a1_09 from './a1-09.json'
import a1_10 from './a1-10.json'
import a1_11 from './a1-11.json'
import a1_12 from './a1-12.json'
import a1_13 from './a1-13.json'
import a1_14 from './a1-14.json'
import a1_15 from './a1-15.json'
import a1_16 from './a1-16.json'
import a1_17 from './a1-17.json'
import a1_18 from './a1-18.json'
import a1_19 from './a1-19.json'
import a1_20 from './a1-20.json'
import a1_21 from './a1-21.json'
import a1_22 from './a1-22.json'
import a1_23 from './a1-23.json'
import a1_24 from './a1-24.json'
import a2_01 from './a2-01.json'
import a2_02 from './a2-02.json'
import a2_03 from './a2-03.json'
import a2_04 from './a2-04.json'
import a2_05 from './a2-05.json'
import a2_06 from './a2-06.json'
import a2_07 from './a2-07.json'
import a2_08 from './a2-08.json'
import a2_09 from './a2-09.json'
import a2_10 from './a2-10.json'
import a2_11 from './a2-11.json'
import a2_12 from './a2-12.json'
import a2_13 from './a2-13.json'
import a2_14 from './a2-14.json'
import a2_15 from './a2-15.json'
import a2_16 from './a2-16.json'
import a2_17 from './a2-17.json'
import a2_18 from './a2-18.json'
import a2_19 from './a2-19.json'
import a2_20 from './a2-20.json'
import a2_21 from './a2-21.json'
import a2_22 from './a2-22.json'
import a2_23 from './a2-23.json'
import a2_24 from './a2-24.json'
import retraits from './retraits.json'

export type ScriptCO = {
  titre: string
  type: string
  texte: string
  questions: string[][]
  src?: string
}
export const scripts: Record<string, ScriptCO[]> = {
  ...a1_01, ...a1_02, ...a1_03, ...a1_04, ...a1_05, ...a1_06,
  ...a1_07, ...a1_08, ...a1_09, ...a1_10, ...a1_11, ...a1_12,
  ...a1_13, ...a1_14, ...a1_15, ...a1_16, ...a1_17, ...a1_18,
  ...a1_19, ...a1_20, ...a1_21, ...a1_22, ...a1_23, ...a1_24,
  ...a2_01, ...a2_02, ...a2_03, ...a2_04, ...a2_05, ...a2_06,
  ...a2_07, ...a2_08, ...a2_09, ...a2_10, ...a2_11, ...a2_12,
  ...a2_13, ...a2_14, ...a2_15, ...a2_16, ...a2_17, ...a2_18,
  ...a2_19, ...a2_20, ...a2_21, ...a2_22, ...a2_23, ...a2_24,
}

type Support = { id: string, title: string, source?: number, script?: ScriptCO }

// Les numéros des anciens QR restent réservés dans titres-ecoutes.json.
// Garder aussi la position de chaque enregistrement retenu dans les fiches sauvegardées.
function catalogue(unit: string): Support[] {
  const manuscripts = (scripts[unit] ?? []).map((script, index) => ({
    id: 'fle-co-' + unit + '-' + String(index + 1).padStart(2,'0'), title: script.titre, script,
  }))
  const items: Support[] = []
  for (const [source,[id,src]] of tracks[unit].entries()) {
    const { code, title } = comprehension(src)
    if (Object.hasOwn(retraits,code) && manuscripts.length) items.push(manuscripts.shift()!)
    else items.push({ id, title, source })
  }
  return [...items, ...manuscripts]
}
export const supports: Record<string, Support[]> = Object.fromEntries(
  Object.keys(tracks).map(unit => [unit, catalogue(unit)]))

export function supportCO(unit: string, index = 0) {
  const item = supports[unit][index] ?? supports[unit][0]
  if (item.source != null) {
    return { ...listening(unit,item.source), title: item.title, script: undefined }
  }
  const script = item.script!
  return { id:item.id, title:script.titre, src:script.src, transcription:script.texte, script }
}
