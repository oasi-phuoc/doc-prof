import './dialogue.css'

export function Dialogue({ text }: { text: string }) {
  return <div className="fle-turns">
    {text.split(' — ').map((line, i) => <p key={i}>
      <b>{i % 2 === 0 ? 'A' : 'B'}</b><span>{line}</span>
    </p>)}
  </div>
}
