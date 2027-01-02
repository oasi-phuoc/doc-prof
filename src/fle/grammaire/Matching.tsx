import { createRng, shuffle } from '@/math/rng'

type Pair={prompt:string,answer:string,image?:string}
export function Matching({items,draw,offset,correction}:{items:Pair[],draw:number,offset:number,correction:boolean}){
  let right=shuffle(createRng(draw+offset+41),items)
  if(right.length>1 && right.some((r,i)=>r===items[i]))right=items.slice(1).concat(items[0])
  return <div className="pp-match">{items.map((row,i)=><div key={i}>
    <span><b className="fle-num">{offset+i+1}.</b> {row.image?<img className="prep-match" src={row.image} alt=""/>:row.prompt}</span><i/><span/><i/><span>{right[i].answer}</span>
  </div>)}
    {correction && <svg viewBox={'0 0 100 '+items.length*10} preserveAspectRatio="none" aria-hidden="true">
      {items.map((row,i)=><line key={i} x1="0" x2="100" y1={5+i*10} y2={5+right.indexOf(row)*10}
        stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
    </svg>}
  </div>
}
