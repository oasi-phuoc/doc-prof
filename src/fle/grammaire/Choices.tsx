export function Choices({words, answer}:{words:readonly string[],answer?:string}) {
  return <span className="fd-word-choices" style={{gridTemplateColumns:`repeat(${Math.min(words.length,4)},minmax(0,1fr))`}}>{words.map((word,i)=>
    <span key={i}>{word===answer ? <u>{word}</u> : word}</span>)}</span>
}
