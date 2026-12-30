import { documentPool } from '../co/document'
import { conversationPool } from '../salutations-bank'
import type { Course } from '@/grammaire/theory/fle/course'
import type { Face } from '../dossier/parcours'
import { ordered } from '../dossier/worksheet'
import corrections from '../co/questions.json'
import { comprehension } from '../vocabulaire/groupe'
import { supportCO } from '../co/banque'
import { householdChoices } from '../co/maison'
import { portraitChoices } from '../co/portrait'
import { timeChoices } from '../co/temps'
import { details } from './details'
import { writing } from '../dossier/ecrits'
import { drawContent } from '../dossier/draw'
import { illustrateReading } from '../lectures/reperes'
import { scenePool } from './scenarios'
import { complete, listeningOrder, fromTcf, question, type Pool } from './questions'

// Adapter la question à la piste FLE sans changer l’exercice TCF d’origine.
// Les clés sont les énoncés sources, car leur ordre varie selon le sous-thème.
const adaptations: Record<string, Record<string,string[]>> = corrections

export function dossierPool(lesson:Course|'B1',face:Face):Pool {
  const {unit,options,part}=face
  if(options.greeting==='conversation') return conversationPool(options.draw)
  if(part==='CO' && options.coMode==='document') return documentPool(unit,options.track,options.draw)
  if(part==='CO' && options.coMode==='scenes') return {key:'scenes',questions:[]}
  if(part==='CO') {
    const audio=supportCO(unit,options.track)
    const makeQuestion=(row:string[])=>{
      const q=question(row,audio.transcription ?? '')
      if (unit==='portrait') return portraitChoices(q)
      if (unit==='dateInvitation' || unit==='mois' || unit==='saisons' || unit==='heureInvitation') return timeChoices(q)
      return householdChoices(unit,q)
    }
    if (audio.script) {
      const questions=audio.script.questions.map(makeQuestion)
      return { key:audio.id, questions, defaults:listeningOrder(audio.transcription ?? '',questions) }
    }
    const edits=adaptations[comprehension(audio.src).code] ?? {}
    const questions=audio.questions.map((q,i)=>{
      if(edits[q.enonce]) return makeQuestion(edits[q.enonce])
      const value=fromTcf({...q,type_reponse:'qcm_texte'})
      if(q.illustrated){
        value.images=q.choix.map(c=>({text:c.texte,image:c.image,correct:!!c.correct}))
        value.initial='qcm_image'
      }
      if(options.draw) {
        value.choices=ordered(value.choices,options.draw+i)
        if(value.images)value.images=ordered(value.images,options.draw+i)
      }
      return value
    })
    for(const [key,row] of Object.entries(edits)){
      if(key.startsWith('+')) questions.push(makeQuestion(row))
    }
    const defaults=listeningOrder(audio.transcription ?? '',questions)
    return {key:audio.id+'/'+audio.src,questions,defaults}
  }
  if(options.scenario!=null || unit==='salutations') return scenePool(unit,options.scenario ?? 0,!!options.advanced)
  if(lesson==='B1')return {key:unit,questions:[]}
  const {reading}=drawContent(lesson,face)
  const rows=reading.questions.map(row=>question(row,reading.text))
  if(!options.advanced && details[unit] && reading.text===writing(lesson,unit,false).text) {
    for(const line of details[unit]) rows.push(question(line.split('|'),reading.text))
  }
  return {key:reading.text,questions:complete(reading.text,'CE',rows).map(illustrateReading)}
}
