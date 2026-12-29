import { additionalPractice } from './additional-practice'
import { IdentityTraining } from '../grammaire/ExercicesIdentite'
import { Consigne } from './Consigne'
import type { Face, Word } from '../dossier/parcours'
import type { Lesson } from '../dossier/debut'
import { catalogue } from './catalogue'
import { batches } from './plan'
import { describe } from './lexique'
import { Vocabulary } from './Exercices'
import { VocabulaireA1, VocabularyExercise } from './VocabulaireA1'
import { Grammar } from './Grammaire'
import './fiche.css'

export function TrainingPage({face, correction, chapter, words, exerciseNumbers}: {level?:string, exerciseNumbers?:number[], face:Face, correction:boolean, chapter:Lesson, words:Word[]}) {
  const { stage, tasks } = face.session!
  const { subject, help, quantity } = face.options.training!
  const grammar = subject === 'grammaire'
  const cards = grammar ? [] : words.map(describe)
  if (face.options.training?.sequence) return <VocabulaireA1 exerciseNumbers={exerciseNumbers} face={face} correction={correction} cards={cards}/>
  const { titles } = catalogue(subject)[stage]
  return <article className="fle-activity fle-dossier fle-training" data-unit={face.unit} data-step={subject}>
    {tasks.map(({id,batch},i) => {
      if (grammar && face.unit==='identite' && [1,2,3,4,5,7,17].includes(id)) {
        return <IdentityTraining practice={face.options.practice} key={id} id={id} correction={correction} batch={face.grammarBatch}
          quantity={quantity} draw={face.options.draw ?? 0}/>
      }
      const hints = stage < 8 && (help === 'guide' || (help !== 'autonome' && stage < 5))
      const props = {id, correction, draw:face.options.draw ?? 0, hints}
      const saved=face.options.practice
      const bank=!grammar && saved && additionalPractice(face.unit,cards,id,face.options.training!,props.draw,saved.initialCount)
      const count=face.vocabularyBatch?.length ?? quantity
      const chosen=bank && bank.select(saved).slice(0,count)
      const sets=grammar ? [] : chosen ? id===13?chosen:[chosen.flat()] : batches(cards,id,count)
      const shared=!grammar && (id===3 || id===38)
      return <section key={id} className={shared?'va-sheet':undefined} data-format={id} style={face.grammarBatch ? {counterReset:'question '+face.grammarBatch.offset} : undefined}>
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={titles.find(t => t.id === id)?.title ?? ''}/>
        {grammar ? <Grammar practice={face.options.practice} {...props} batch={face.grammarBatch} start={face.options.grammarOffset} quantity={quantity} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : shared ? <VocabularyExercise {...props} face={face} offset={face.vocabularyBatch?.offset ?? 0} cards={sets[batch] ?? sets[0] ?? []}/>
          : id===13 ? sets.map((group,j)=><Vocabulary selected={!!chosen} {...props} key={j} cards={group}/>)
          : <Vocabulary selected={!!chosen} {...props} cards={sets[batch] ?? sets[0]}/>}
      </section>
    })}
  </article>
}
