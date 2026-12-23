import { IdentityAnswers, IdentityQuestionWriting } from '../grammaire/ExercicesIdentite'
import { identityAnswerInstruction, identityQuestionInstruction, identityQuestions } from '../grammaire/expressions-identite'
import { Consigne } from './Consigne'
import type { Face, Word } from '../dossier/parcours'
import type { Lesson } from '../dossier/debut'
import { catalogue } from './catalogue'
import { batches, objectives } from './plan'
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
      if (grammar && id===1 && face.unit==='identite') {
        const count = Math.max(1, Math.min(7, Math.round(quantity ?? 3)))
        const askCount = Math.max(1, Math.min(identityQuestions.length - count, 3))
        return <section key={id} data-format={id}>
          <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={identityAnswerInstruction}/>
          <IdentityAnswers correction={correction} quantity={count}/>
          <Consigne text={identityQuestionInstruction}/>
          <IdentityQuestionWriting correction={correction} quantity={askCount} start={count}/>
        </section>
      }
      const hints = stage < 8 && (help === 'guide' || (help !== 'autonome' && stage < 5))
      const props = {id, correction, draw:face.options.draw ?? 0, hints}
      return <section key={id} data-format={id} style={face.grammarBatch ? {counterReset:'question '+face.grammarBatch.offset} : undefined}>
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={titles.find(t => t.id === id)?.title ?? ''}/>
        {grammar && i===0 && <p className="ft-goal">{objectives.get(face.unit)?.goal}</p>}
        {grammar ? <Grammar {...props} batch={face.grammarBatch} start={face.options.grammarOffset} quantity={quantity} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : <Vocabulary {...props} cards={batches(cards,id,quantity)[batch]}/>}
      </section>
    })}
  </article>
}
