import { describe } from '../entrainement/lexique'
import { vocabularyPractice } from '../entrainement/practice'
import { cards } from '../dossier/a2/model'
import { lessonB1 } from './programme'

export function b1NounPractice(topic:string,draw=0,quantity?:number,initialCount?:number) {
  const lesson=lessonB1(topic)
  if (!lesson) return
  const words=cards(...lesson.words).map(describe)
  return vocabularyPractice(topic,words,29,{subject:'vocabulaire',quantity},draw,initialCount)
}
