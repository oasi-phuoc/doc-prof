export function Choices({words, answer}:{words:readonly string[],answer?:string}) {
  return <span className="fd-verb-choices">{words.map((word,i)=>
    <span key={i}>{word===answer ? <u>{word}</u> : word}</span>)}</span>
}
