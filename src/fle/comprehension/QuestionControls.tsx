export function QuestionControls({ title = 'Questions', shown, selected, count, minimum, mix, resize, columns }: {
  columns?:React.ReactNode
  title?: string
  shown: number
  selected: number
  count: number
  minimum: number
  mix?: () => void
  resize: (count: number) => void
}) {
  return <>
    <summary>{title}
      <span className="fq-counts">
        <span>Sur la fiche <b>{shown}</b></span>
        <span>Banque <b>{selected} / {count}</b></span>
      </span>
      {mix && <button type="button" className="fq-shuffle" aria-label="Mélanger les questions" title="Mélanger les questions"
        disabled={selected<2} onClick={e=>{e.preventDefault();mix()}}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h2c5 0 9 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3"/>
        </svg>
        Mélanger
      </button>}
    </summary>
    <div className="fd-quantity">
      <span>Nombre de questions</span>
      <button type="button" aria-label="Retirer une question" disabled={selected<=minimum} onClick={()=>resize(selected-1)}>−</button>
      <input className="pill-input" aria-label="Nombre de questions" type="number" min={minimum} max={count} value={selected}
        onChange={e=>resize(e.target.valueAsNumber)}/>
      <button type="button" aria-label="Ajouter une question" disabled={selected===count} onClick={()=>resize(selected+1)}>+</button>
      {columns}
    </div>
    <p className="fd-limit">{mix ? 'Cochez les questions à conserver. Faites glisser la poignée ou utilisez les flèches ↑ et ↓ pour les déplacer.' : 'Cochez les mots à compléter. Les autres restent écrits dans le texte.'}</p>
  </>
}

export function revealQuestionEditor(node: HTMLElement | null) {
  node?.scrollIntoView({ block: 'nearest' })
}
