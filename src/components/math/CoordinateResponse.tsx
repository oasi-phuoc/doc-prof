export function CoordinateResponse({ value }: { value?: readonly [string | number, string | number] }) {
  return <span className="coord-pair">
    ({value ? <strong>{value[0]}</strong> : <span className="answer-line-field compact">{'\u00a0'}</span>}
    <span className="coord-pair-sep">;</span>
    {value ? <strong>{value[1]}</strong> : <span className="answer-line-field compact">{'\u00a0'}</span>})
  </span>
}
