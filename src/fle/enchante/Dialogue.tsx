import './dialogue.css'

export function Dialogue({ text }: { text: string }) {
  return <div className="fle-turns">
    {text.split(' — ').map((line, i) => <p key={i}>
      <b>{i % 2 === 0 ? 'A' : 'B'}</b><span>{line}</span>
    </p>)}
  </div>
}

export function Turn({children}:{children:React.ReactNode}) {
  return <p className="fle-dialogue-line"><span aria-hidden="true">–</span><span>{children}</span></p>
}
