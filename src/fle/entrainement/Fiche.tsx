import type { Face, Word } from '../dossier/parcours'
import type { Lesson } from '../dossier/debut'
import { catalogue } from './catalogue'
import { batches, objectives } from './plan'
import { describe } from './lexique'
import { Vocabulary } from './Exercices'
import { VocabulaireA1 } from './VocabulaireA1'
import { Grammar } from './Grammaire'
import './fiche.css'

export function TrainingPage({level, face, correction, chapter, words}: {level:string, face:Face, correction:boolean, chapter:Lesson, words:Word[]}) {
  const { stage, tasks } = face.session!
  const { subject, help } = face.options.training!
  const grammar = subject === 'grammaire'
  const cards = grammar ? [] : words.map(describe)
  if (face.options.training?.sequence) return <VocabulaireA1 level={level} face={face} correction={correction} cards={cards} title={chapter.title}/>
  const { name, titles } = catalogue(subject)[stage]
  return <article className="fle-activity fle-dossier fle-training" data-unit={face.unit} data-step={subject}>
    <header><b>{level} · {grammar ? 'Grammaire' : 'Vocabulaire'} · {chapter.title}</b>
      <span>{correction && 'Corrigé · '}{face.index+1} / {face.count}</span></header>
    <h2>{stage+1} · {name}</h2>
    {grammar && <p className="ft-goal">{objectives.get(face.unit)?.goal}</p>}
    {tasks.map(({id,batch}) => {
      const hints = stage < 8 && (help === 'guide' || (help !== 'autonome' && stage < 5))
      const props = {id, correction, draw:face.options.draw ?? 0, hints}
      return <section key={id} data-format={id}>
        <h3><b>{String(id).padStart(2,'0')}</b>{titles.find(t => t.id === id)?.title}</h3>
        {grammar ? <Grammar {...props} chapter={chapter} unit={face.unit} revision={face.options.grammarRevision}/>
          : <Vocabulary {...props} cards={batches(cards,id)[batch]}/>}
      </section>
    })}
  </article>
}
