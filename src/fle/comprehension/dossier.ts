import type { Course } from '@/grammaire/theory/fle/course'
import type { Face } from '../dossier/parcours'
import { ordered } from '../dossier/worksheet'
import { supportCO } from '../co/banque'
import { details } from './details'
import { writing } from '../dossier/ecrits'
import { drawContent } from '../dossier/draw'
import { illustrateReading } from '../lectures/reperes'
import { scenePool } from './scenarios'
import { complete, fromTcf, question, type Pool } from './questions'

export function dossierPool(lesson:Course|'B1',face:Face):Pool {
  const {unit,options,part}=face
  if(part==='CO') {
    const audio=supportCO(unit,options.track)
    if (audio.script) {
      const questions=audio.script.questions.map(row=>question(row,audio.script.texte))
      return { key:audio.id, questions, defaults:ordered(questions.map((_,i)=>i),options.draw).slice(0,5) }
    }
    const questions=audio.questions.map((q,i)=>{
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
    const defaults=ordered(questions.map((_,i)=>i),options.draw).slice(0,5)
    return {key:audio.id+'/'+audio.src,questions,defaults}
  }
  if(options.scenario!=null) return scenePool(unit,options.scenario,!!options.advanced)
  if(lesson==='B1')return {key:unit,questions:[]}
  const {reading}=drawContent(lesson,face)
  const rows=reading.questions.map(row=>question(row,reading.text))
  if(!options.advanced && details[unit] && reading.text===writing(lesson,unit,false).text) {
    for(const line of details[unit]) rows.push(question(line.split('|'),reading.text))
  }
  return {key:reading.text,questions:complete(reading.text,'CE',rows).map(illustrateReading)}
}
