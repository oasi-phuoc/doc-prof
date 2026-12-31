import { ordered } from '../dossier/worksheet'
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
import { atelierGrammaire } from '../grammaire/ateliers'
import { notionFor } from '../dossier/notions'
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
      const edite=Object.keys(face.options.practice?.edits ?? {}).length>0
      const consigne=grammar && !face.options.grammarNotion && face.options.grammarRevision
        ? atelierGrammaire(face.unit,id,face.options.grammarRevision,edite)?.[1] : undefined
      const hints = stage < 8 && (help === 'guide' || (help !== 'autonome' && stage < 5))
      const props = {id, correction, draw:face.options.draw ?? 0, hints}
      const saved=face.options.practice
      const bank=!grammar && saved && additionalPractice(face.unit,cards,id,face.options.training!,props.draw,saved.initialCount)
      const range=face.vocabularyBatch
      const offset=range?.offset ?? 0
      const end=range ? offset+range.length : quantity
      const chosen=bank && bank.select(saved)
      const groups=grammar ? [] : chosen ? id===13?chosen:[chosen.flat()] : batches(cards,id,quantity)
      const shared=!grammar && (id===3 || id===38)
      // Tirer une fois pour toute la série, puis prélever la tranche de la feuille.
      const sets=id===13 ? groups.slice(offset,end) : groups.map(group=>
        (chosen || shared ? group : ordered(group,props.draw)).slice(offset,end))
      return <section key={id} className={shared?'va-sheet':undefined} data-format={id} style={face.grammarBatch ? {counterReset:'question '+face.grammarBatch.offset} : undefined}>
        {face.options.grammarNotion && <h3>{notionFor(face.unit,face.options.grammarNotion)?.[1]}</h3>}
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={consigne ?? titles.find(t => t.id === id)?.title ?? ''}/>
        {grammar ? <Grammar notion={face.options.grammarNotion} practice={face.options.practice} {...props} batch={face.grammarBatch} start={face.options.grammarOffset} quantity={quantity} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : shared ? <VocabularyExercise {...props} face={face} offset={face.vocabularyBatch?.offset ?? 0} cards={sets[batch] ?? sets[0] ?? []}/>
          : id===13 ? sets.map((group,j)=><Vocabulary selected offset={offset} {...props} key={j} cards={group}/>)
          : <Vocabulary selected offset={offset} {...props} cards={sets[batch] ?? sets[0]}/>}
      </section>
    })}
  </article>
}
