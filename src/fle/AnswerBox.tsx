import './answer-box.css'

export function AnswerBox({checked=false}:{checked?:boolean}) {
  return <span className={'tcf-case fle-answer-box'+(checked?' is-filled':'')} aria-hidden="true">{checked?'✓':''}</span>
}
