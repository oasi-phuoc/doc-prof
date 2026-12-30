export function Choices({words, answer, balanced}:{words:readonly string[],answer?:string,balanced?:boolean}) {
  const columns = balanced && words.length===4 ? 2 : balanced && words.length===6 ? 3 : Math.min(words.length,4)
  return <span className="fd-word-choices" style={{gridTemplateColumns:`repeat(${columns},minmax(0,1fr))`}}>{words.map((word,i)=>
    <span key={i}>{word===answer ? <u>{word}</u> : word}</span>)}</span>
}
