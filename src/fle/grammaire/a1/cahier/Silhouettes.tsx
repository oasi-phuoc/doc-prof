type Point=[number,number]
const peau='#f6d7b8',trait='#24374b',marque='#a52a20'
const paires:Record<string,Point>={
  épaule:[61,68],coude:[52,91],poignet:[48,113],main:[47,121],hanche:[68,110],
  jambe:[68,149],genou:[68,137],cheville:[67,163],pied:[60,171],bras:[56,80],
}
const centres:Record<string,Point>={
  tête:[80,40],cou:[80,57],gorge:[80,58],dos:[80,81],ventre:[80,100],poitrine:[80,76],
}
function Fleche({de:[x,y],vers:[a,b],numero}:{de:Point,vers:Point,numero?:number}){
  const angle=Math.atan2(b-y,a-x)*180/Math.PI
  return <g stroke={marque} strokeWidth="2.1" strokeLinecap="round" fill={marque}>
    <path d={`M${x} ${y} L${a} ${b}`}/>
    <path d="M-8 -3L0 0L-8 3" transform={`translate(${a} ${b}) rotate(${angle})`}/>
    {numero&&<><circle cx={x} cy={y} r="10" fill="#fff"/>
      <text x={x} y={y+5} fontSize="15" fontWeight="bold" textAnchor="middle" stroke="none">{numero}</text></>}
  </g>
}
function Repere({partie,numero,douleur}:{partie:string,numero:number,douleur:boolean}){
  const pluriel=partie.startsWith('les ')
  const mot=partie.replace(/^(les |le |la |l’)/,'').replace(/(?<!bra|do)s$/,'').replace(/^genoux$/,'genou')
  const [x,y]=paires[mot]??centres[mot]
  const cible=(a:number)=><g key={a}>
    {douleur?<circle cx={a} cy={y} r="6" stroke="#fff" strokeWidth="2" fill={marque}/>:
      <Fleche de={[a>80||x===80&&numero===2?147:13,y+(numero===1?-18:14)]} vers={[a+(a>80?6:-6),y]} numero={numero}/>}
  </g>
  return <>{cible(x)}{pluriel&&cible(160-x)}</>
}
export function Silhouette({geste='',points=[],douleur=false}:{geste?:string,points?:string[],douleur?:boolean}){
  const bras=geste.endsWith('bras'),coude=geste.includes('coude'),jambe=geste.includes('jambe')
  const poing=geste.includes('poing'),main=geste.includes('main'),pied=geste.includes('pied')
  const brasHaut=bras&&geste.startsWith('Levez')
  const plie=jambe||pied
  function cote(gauche:boolean){
    const bouge=gauche||geste.includes(' les ')
    const [cx,cy,px,py]=!bouge?[52,91,48,113]:brasHaut?[48,44,42,20]:bras?geste.startsWith('Tendez')?[39,67,18,67]:[43,82,22,92]:
      main?[39,64,36,35]:coude||poing?[46,88,53,63]:[52,91,48,113]
    const [gx,gy,ax,ay]=bouge&&plie?[50,125,pied?31:41,pied?140:150]:[68,137,67,165]
    const rotation=Math.atan2(py-cy,px-cx)*180/Math.PI-90
    const [mx,my]=[px+6*(px-cx)/Math.hypot(py-cy,px-cx),py+6*(py-cy)/Math.hypot(py-cy,px-cx)]
    const cible=bras?[cx,cy]:main||poing?[mx,my]:coude?[cx,cy]:jambe?[gx,gy]:[ax-5,ay+5]
    return <g transform={gauche?'':'translate(160 0) scale(-1 1)'}>
      <path d={`M71 109L${gx} ${gy}L${ax} ${ay}`} fill="none" stroke="#405877" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={`M${ax+5} ${ay}h-10l-8 5v4h18z`} fill="#293950" stroke={trait}/>
      <path d={`M62 69L${cx} ${cy}L${px} ${py}`} fill="none" stroke="#25766f" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      <g transform={`translate(${px} ${py}) rotate(${rotation})`} fill={peau} stroke={trait} strokeWidth="1.4">
        {poing&&bouge?<rect x="-6" y="0" width="12" height="12" rx="3"/>:<path d="M-4 0L-6 4L-6 12Q-4 18 3 14L5 8Q10 3 6 3L4 4L4 0Z"/>}
      </g>
      {bouge&&geste&&<circle cx={cible[0]} cy={cible[1]} r="10" fill="none" stroke={marque} strokeWidth="2.4"/>}
    </g>
  }
  return <svg className={'fgc-schema'+(points.length?' fgc-haut':'')} viewBox="0 0 160 184" role="img" aria-label={geste?'Mouvement à observer':'Silhouette avec repères'}>
    {pied&&<path d="M55 168V110H105V168" stroke={trait} strokeWidth="4" fill="none"/>}
    <path d="M74 49v14h12V49" fill={peau}/>
    <ellipse cx="80" cy="40" rx="15" ry="17" fill={peau} stroke={trait} strokeWidth="1.5"/>
    <path d="M65 40Q60 18 81 21Q100 20 95 40L91 31Q78 37 68 32Z" fill={trait}/>
    <g fill={trait}><circle cx="75" cy="40" r="1.7"/><circle cx="85" cy="40" r="1.7"/></g>
    <path d="M76 48Q80 51 84 48" stroke={trait} strokeWidth="1.3" fill="none"/>
    {cote(true)}{cote(false)}
    <path d="M59 67L73 60Q80 68 87 60L101 67L96 112H64Z" fill="#34887c"/>
    {points.map((p,i)=><Repere key={i} partie={p} numero={i+1} douleur={douleur}/>)}
  </svg>
}

const cibles:Record<string,[Point,Point]>={
  œil:[[75,57],[57,58]],oreille:[[37,65],[34,65]],sourcil:[[72,45],[56,47]],joue:[[69,78],[56,76]],
}
export function Visage({profil=false,absent='',fleche}:{profil?:boolean,absent?:string,fleche?:string}){
  const present=(nom:string)=>absent!==nom
  const profilNez=present('un nez')?'L97 72Q99 76 89 76':'L89 76'
  const oeil=(x:number)=><g key={x}>
    {present('un sourcil')&&<path d={`M${x-8} 48q8 -6 16 0`} strokeWidth="3" fill="none"/>}
    {present('un œil')&&<><ellipse cx={x} cy="58" rx="8" ry="5" fill="#fff"/><circle cx={x+1} cy="58" r="3" fill={trait}/></>}
    {present('une joue')&&<ellipse cx={x-4} cy="77" rx="8" ry="6" fill="#df8377" stroke="none"/>}
  </g>
  return <svg className="fgc-schema" viewBox="0 0 160 130" role="img" aria-label={profil?'Portrait de profil':'Portrait de face'}>
    <g stroke={trait} strokeWidth="1.6" fill={peau} strokeLinejoin="round">
      <path d="M39 128Q39 113 66 110L66 91H91V110Q119 113 119 128" fill="#34887c"/>
      {profil?<g transform="translate(12)">
        <path d={'M41 94Q22 89 26 44C28 0 89 3 89 59'+profilNez+'L87 95Q80 116 46 97Z'}/>
        <path d="M24 71Q5 10 48 8Q91 4 96 31Q65 24 48 41L40 54H33L28 81Z" fill="#5f3a2a"/>
        {present('une oreille')&&<path d="M43 61C25 43 26 81 42 73M34 61Q41 58 38 69" fill={peau}/>}
        {oeil(75)}
        {present('un nez')&&<circle cx="88" cy="73" r="1.5" fill={trait}/>}
        {present('une bouche')&&<path d="M72 85Q80 89 88 84" fill="none" stroke="#952b29" strokeWidth="3"/>}
      </g>:<>
        <ellipse cx="35" cy="65" rx="8" ry="12"/><ellipse cx="125" cy="65" rx="8" ry="12"/>
        <path d="M36 47Q36 8 80 10Q124 8 124 47V69C124 128 36 128 36 69Z"/>
        <path d="M35 52Q24 8 80 7Q135 7 124 56L113 32Q80 46 44 32Z" fill="#5f3a2a"/>
        {oeil(60)}{oeil(100)}
        <path d="M80 60L74 73Q80 77 86 73" fill="none"/>
        <circle cx="77" cy="74" r="1.5" fill={trait}/><circle cx="83" cy="74" r="1.5" fill={trait}/>
        <path d="M69 87Q80 96 91 87" strokeWidth="3" stroke="#952b29" fill="none"/>
      </>}
    </g>
    {fleche&&cibles[fleche].map(([x,y],i)=>profil&&i?null:<Fleche key={i} de={[i?151:9, y+(y>57?24:-24)]} vers={[profil?x+5:i?165-x:x-5,y]}/>)}
  </svg>
}
