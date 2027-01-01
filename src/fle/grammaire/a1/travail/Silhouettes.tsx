import {article} from './rayon'

// Contours et annotations sont lisibles quand l’imprimante ne sort pas les couleurs.
const bleus='#bfd1e7'
const tissu:Record<string,string>={
  veste:'M30 17L20 21 8 51 17 55 25 37 22 64 40 59 58 64 55 37 63 55 72 51 60 21 50 17 40 29Z',
  chemise:'M31 15L19 21 7 51 16 55 25 36 25 58 40 62 55 58 55 36 64 55 73 51 61 21 49 15 40 23Z',
  pull:'M31 18L20 21 8 52 17 55 25 37 25 60 55 60 55 37 63 55 72 52 60 21 49 18Q40 28 31 18Z',
  blouson:'M31 18L20 21 8 52 17 55 25 37 23 58 27 61 53 61 57 58 55 37 63 55 72 52 60 21 49 18Q40 28 31 18Z',
  manteau:'M31 18L20 21 8 52 17 55 25 37 21 73 59 73 55 37 63 55 72 52 60 21 49 18 40 28Z',
  débardeur:'M33 18H27Q31 29 25 33V60H55V33Q49 29 53 18H47C47 38 33 38 33 18Z',
  'tee-shirt':'M31 18L20 21 10 34 20 41 25 33V60H55V33L60 41 70 34 60 21 49 18Q40 29 31 18Z',
  robe:'M31 15L22 18 15 30 24 34 28 29 32 40 16 70Q40 78 64 70L48 40 52 29 56 34 65 30 58 18 49 15Q40 25 31 15Z',
  gilet:'M31 16L22 20Q30 32 24 35V61H56V35Q50 32 58 20L49 16 40 32Z',
  jupe:'M26 23H54L66 61Q40 68 14 61Z',
  pantalon:'M25 12H55L59 72H46L40 32 34 72H21Z',
  jean:'M25 12H55L59 72H46L40 32 34 72H21Z',
  chaussures:'M17 29L25 31 33 41Q42 41 38 49H14ZM47 29L55 31 63 41Q72 41 68 49H44Z',
  chaussettes:'M15 16H28V45L39 54Q37 63 30 61L14 52ZM45 16H58V45L69 54Q67 63 60 61L44 52Z',
}
export function Dessin({nom,couleur}:{nom:string,couleur:string}){
  return <>
    <path d={tissu[nom==='baskets'?'chaussures':nom]} fill={couleur}/>
    {['chemise','veste','blouson','manteau','gilet'].includes(nom)&&<path d="M40 24V60" fill="none"/>}
    {['chemise','veste','manteau'].includes(nom)&&<path d="M30 15L31 27 40 23 49 27 50 15 40 22Z" fill="#fff"/>}
    {nom==='blouson'&&<path d="M24 56H56M28 45L34 50M52 45L46 50"/>}
    {nom==='jean'&&<path d="M25 18H55M39 18V29M24 26Q32 26 32 18M56 26Q48 26 48 18" fill="none"/>}
    {nom==='baskets'&&<path d="M15 45H38M45 45H68M22 38L29 35M52 38L59 35" strokeWidth="2"/>}
  </>
}
export function Vetement({nom,couleur}:{nom:string,couleur:string}){
  return <svg className="fgb-article" role="img" aria-label={article(nom).un} viewBox="0 0 80 80" stroke="#253149" strokeWidth="1.6" strokeLinejoin="round">
    <Dessin {...{nom,couleur}}/>
  </svg>
}
export function Portrait({haut='pull',accessoire,ton=bleus}:{haut?:string,accessoire?:string,ton?:string}){
  return <svg role="img" aria-label={[haut,accessoire].filter(Boolean).join(', ')} className="fgb-portrait" viewBox="0 -13 80 117" stroke="#253149" strokeWidth="1.5" strokeLinejoin="round">
    <path fill="#677592" d="M26 54H54L55 95H43L40 65 37 95H25Z"/>
    <path fill="#39465f" d="M26 94H37V101H16Q18 94 26 94ZM54 94H43V101H64Q62 94 54 94Z"/>
    <g fill="#eab489">
      <path d="M28 21L20 23 7 56 14 58 29 31H51L66 58 73 56 60 23 52 21Z"/>
      <g fill={accessoire==='gants'?'#b83226':undefined}><circle cx="10" cy="58" r="5"/><circle cx="70" cy="58" r="5"/></g>
    </g>
    <Dessin nom={haut} couleur={ton}/>
    <circle fill="#f5c296" cx="40" cy="10" r="11"/>
    <path fill="#59402f" d="M29 12Q26 -3 40 -2Q54 -3 51 12L47 5Q40 2 32 6Z"/>
    <path d="M36 10h1M43 10h1M37 15Q40 18 43 15" fill="none" strokeLinecap="round"/>
    {accessoire==='bonnet'&&<g fill="#dd6827"><circle cx="40" cy="-9" r="3"/><path d="M26 5Q28 -8 40 -8Q52 -8 54 5ZM26 1H54V6H26Z"/></g>}
    {accessoire==='casquette'&&<path d="M27 5Q28 -6 40 -6Q52 -6 53 5H67Q60 11 48 6Z" fill="#1f8566"/>}
    {accessoire==='chapeau'&&<path d="M20 4H29L31 -7H49L51 4H60V6H20Z" fill="#e2bb70"/>}
    {accessoire==='bandeau'&&<path d="M27 0H53V6H27Z" fill="#862491"/>}
    {accessoire==='lunettes de soleil'&&<g fill="#2f3e5c"><circle cx="35" cy="10" r="4"/><circle cx="45" cy="10" r="4"/><path d="M39 10H41"/></g>}
    {accessoire==='écharpe'&&<path d="M28 18Q40 23 52 18L54 25 45 27 50 44 41 46 36 28 26 25Z" fill="#ce432f"/>}
  </svg>
}
