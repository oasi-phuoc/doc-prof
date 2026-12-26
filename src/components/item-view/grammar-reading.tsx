import { editedQuestion } from '@/fle/comprehension/questions'
import { FleQuestion } from '@/fle/comprehension/QuestionList'
import { readingQuestion } from '@/fle/comprehension/resources'
import type {PreviewMode} from '@/math/types'
import type {GrammarQuestion} from '@/grammaire/curriculum/types'
import {grammarReadingChild} from '@/grammaire/curriculum/items'
import { GrammarImageSupports } from '@/components/grammar/GrammarImageSupports'
import { GrammarSentence } from './grammar-fields'
import { renderActivityPrompt } from '@/components/sheet-copy'

export function GrammarReadingView({question:q,mode}:{question:GrammarQuestion;mode:PreviewMode}) {
  const u=q.unit,corrected=mode==='answers'
  if (u.kind!=='reading') return null
  const illustrated = u.source.partition === 'daily-illustrated'
  const child=grammarReadingChild(q)
  if (!child) return <div className={`grammar-question grammar-reading-support${illustrated ? ' grammar-illustrated-document' : ''}`} data-document-id={u.id}>
    <p className="grammar-reading-genre">Texte {q.readingPart?.kind==='support'?q.readingPart.documentNumber:''} · {u.genre}</p>
    <h3>{u.prompt}{q.readingPart?.kind==='support'&&q.readingPart.continued?' (suite)':''}</h3>
    {u.supportLayout==='image-left'?<div className="grammar-reading-image-left"><GrammarImageSupports supports={u.imageSupports}/><div className="grammar-reading-text">{u.text}</div></div>:<>
      <div className="grammar-reading-text">{u.text}</div><GrammarImageSupports supports={u.imageSupports}/>
    </>}
  </div>
  if(!child.writingTask)return <div className="grammar-question grammar-reading-question" data-reading-question-id={child.id}>
    <FleQuestion q={editedQuestion(readingQuestion(child,u.text),q.readingEdits?.[child.id])} slot={0} correction={corrected}/>
    {corrected && !q.readingEdits?.[child.id] && <p className="grammar-explanation">{child.explanation}</p>}
  </div>
  const options=q.readingOptions?.[child.id]
  return <div className={`grammar-question grammar-reading-question${u.responseLines===1?'':' grammar-two-lines'}${child.writingTask?' grammar-reading-writing':''}`} data-reading-question-id={child.id}>
    <p>{child.prompt.includes('___') ? <GrammarSentence text={child.prompt} answer={corrected?child.answers[0]:undefined}/> : renderActivityPrompt(child.prompt)}</p>
    {child.response==='choice'?<ul className="grammar-choices" aria-label="Propositions">{options?.map((o,index)=><li key={o.id}>
      <span className="grammar-choice-box" aria-hidden="true" data-worksheet-checked={corrected&&child.answers.includes(o.text) || undefined} /> <b>{String.fromCharCode(65+index)}.</b> {o.text}
    </li>)}</ul>:<div className="grammar-written-response"><span className={`answer-line-field${corrected?' filled':''}`}>{corrected?(child.writingTask?'Modèle possible : '+child.answers[0]:child.answers.join(' / ')):'\u00a0'}</span></div>}
    {corrected&&child.writingTask?<><ul className="grammar-rubric">{child.writingTask.rubric.map(r=><li key={r.id}>□ {r.label}</li>)}</ul></>:null}
    {corrected?<p className="grammar-explanation">{child.explanation} Dans le texte : {child.evidence.map(quote=>`« ${quote} »`).join(' ; ')}.</p>:null}
  </div>
}
