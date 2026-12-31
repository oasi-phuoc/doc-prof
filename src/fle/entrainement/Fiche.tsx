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
import { familyWorkshop } from '../grammaire/a1/famille'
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
      const personnalise = (face.unit==='a1-l02' || face.unit==='parente') && [4,7,8,14].includes(id)
        && Object.keys(face.options.practice?.edits ?? {}).length>0
      const cadran = grammar && face.unit==='heureInvitation' && face.options.grammarRevision===2 &&
        [4,7,16].includes(id) && !Object.keys(face.options.practice?.edits ?? {}).length
      const portrait = grammar && face.unit==='portrait' && face.options.grammarRevision===2 &&
        [4,7,16].includes(id) && !Object.keys(face.options.practice?.edits ?? {}).length
      const bulletin = grammar && face.unit==='meteo' && face.options.grammarRevision===2 &&
        [4,7,16].includes(id) && !Object.keys(face.options.practice?.edits ?? {}).length
      const consigne = bulletin ? id===4 ? 'Choisissez une formule pour chaque bulletin. Une formule peut servir plusieurs fois.'
        : 'Complétez le bulletin de chaque lieu ou moment. Utilisez une formule météo au présent.'
        : portrait ? id===4 ? 'Écrivez le verbe conjugué dans la bonne colonne.'
        : 'Écrivez chaque légende avec être ou avoir au présent.'
        : cadran ? 'Lisez les aiguilles. Complétez avec à et l’heure en lettres.'
        : grammar && face.options.grammarRevision && !personnalise
        ? familyWorkshop(face.unit,id,face.options.grammarRevision)?.[1] : undefined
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
        <Consigne number={i ? exerciseNumbers?.[i] : undefined} text={consigne ?? titles.find(t => t.id === id)?.title ?? ''}/>
        {grammar ? <Grammar practice={face.options.practice} {...props} batch={face.grammarBatch} start={face.options.grammarOffset} quantity={quantity} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : shared ? <VocabularyExercise {...props} face={face} offset={face.vocabularyBatch?.offset ?? 0} cards={sets[batch] ?? sets[0] ?? []}/>
          : id===13 ? sets.map((group,j)=><Vocabulary selected offset={offset} {...props} key={j} cards={group}/>)
          : <Vocabulary selected offset={offset} {...props} cards={sets[batch] ?? sets[0]}/>}
      </section>
    })}
  </article>
}
