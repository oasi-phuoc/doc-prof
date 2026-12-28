import { IdentityTraining } from '../grammaire/ExercicesIdentite'
import { Consigne } from './Consigne'
import type { Face, Word } from '../dossier/parcours'
import type { Lesson } from '../dossier/debut'
import { catalogue } from './catalogue'
import { batches } from './plan'
import { describe } from './lexique'
import { Vocabulary } from './Exercices'
import { VocabulaireA1 } from './VocabulaireA1'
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
      if (grammar && face.unit==='identite' && [1,2,3,5,7,17].includes(id)) {
        return <IdentityTraining key={id} id={id} correction={correction} batch={face.grammarBatch}
          quantity={quantity} draw={face.options.draw ?? 0}/>
      }
      const hints = stage < 8 && (help === 'guide' || (help !== 'autonome' && stage < 5))
      const props = {id, correction, draw:face.options.draw ?? 0, hints}
      return <section key={id} data-format={id} style={face.grammarBatch ? {counterReset:'question '+face.grammarBatch.offset} : undefined}>
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={titles.find(t => t.id === id)?.title ?? ''}/>
        {grammar ? <Grammar {...props} batch={face.grammarBatch} start={face.options.grammarOffset} quantity={quantity} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : <Vocabulary {...props} cards={batches(cards,id,quantity)[batch]}/>}
      </section>
    })}
  </article>
}
