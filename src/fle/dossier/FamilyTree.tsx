import { extendedFamilies, treePortrait, treeIndex } from './tree-families'
import type { ReactNode } from 'react'
import { member, type FamilyMember } from './FamilyPictures'
import './family-tree.css'

type Member = [id: FamilyMember, x: number, relation?: string]
type Branch = { row: Member[], lines?: string }
const close: Branch[] = [
  { row:[['jean',25,'mon grand-père'],['rosa',50,'ma grand-mère']], lines:'M25 0 V4 H50 V0 M37.5 4 V12' },
  { row:[['nina',37.5,'ma mère'],['marc',62.5,'mon père']], lines:'M37.5 0 V4 H62.5 V0 M50 4 V12 M18 12 V8 H82 V12' },
  { row:[['leo',18,'mon frère'],['mila',50,'Moi'],['ines',82,'ma sœur']] },
]
const extendedFamily: Branch[] = [
  { row:[['jean',36,'mon grand-père'],['rosa',64,'ma grand-mère']],
    lines:'M36 0 V4 H64 V0 M50 4 V8 M37 12 V8 H63 V12' },
  { row:[['marc',11,'mon père'],['nina',37,'ma mère'],['paul',63,'mon oncle'],['emma',85,'ma tante']],
    lines:'M11 0 V4 H37 V0 M24 4 V12 M8 12 V8 H40 V12 M63 0 V4 H85 V0 M74 4 V8 M65 12 V8 H83 V12' },
  { row:[['leo',8,'mon frère'],['mila',24,'Moi'],['ines',40,'ma sœur'],['ali',65,'mon cousin'],['eva',83,'ma cousine']] },
]

type DiagramProps={familyIndex?:number,speaker:FamilyMember,mode:'overview'|'exercise'|'card'}

function Generation({row,lines,speaker,mode,familyIndex=0}:Branch & DiagramProps) {
  return <div>
    <div className="ft-generation">{row.map(([id,x,relation])=>{
      const position=['jean','rosa','nina','marc','leo','mila','ines','paul','emma','ali','eva'].indexOf(id)
      const [name,src]=familyIndex ? [extendedFamilies[familyIndex][position],treePortrait(familyIndex,position)] : member(id)
      const me=mode!=='exercise' && id===speaker
      return <figure key={id} style={{left:x+'%'}} data-person={id} data-me={me || undefined}>
        <img src={src} alt=""/>
        <figcaption>
          <b>{mode==='card' && me ? 'Moi' : name}</b>
          {mode==='overview' && <span>{relation}</span>}
        </figcaption>
      </figure>
    })}</div>
    {lines && <svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none">
      <path d={lines} stroke="currentColor" strokeWidth="1.7" fill="none" vectorEffect="non-scaling-stroke"/>
    </svg>}
  </div>
}

// Claire ne fait pas partie de l’arbre muet utilisé dans les exercices.
const withClaire: Branch[] = [
  { row:[...extendedFamily[0].row,['claire',85,'mère d’Emma']], lines:extendedFamily[0].lines+' M85 0 V12' },
  ...extendedFamily.slice(1),
]

function Diagram({branches,speaker,mode,familyIndex}:DiagramProps & {branches:Branch[]}) {
  return <div className="ft-diagram" role="group" aria-label={mode==='exercise'?'Arbre généalogique':'Les liens de famille de '+member(speaker)[0]}>
    {branches.map(branch=><Generation key={branch.row[0][0]} {...branch} familyIndex={familyIndex} speaker={speaker} mode={mode}/>)}
  </div>
}

export function FamilyDiagram({extended,exercise=false,index}:{extended:boolean,exercise?:boolean,index?:number}) {
  const family=exercise ? treeIndex(index) : 0
  const source=extended ? (exercise ? extendedFamily : withClaire) : close
  const branches=family===0 ? source : source.map(({row,lines},tier)=>{
    // Seuls les deux adultes du centre sont reliés aux grands-parents.
    // Garder les couples et les enfants de chaque foyer sur la même branche.
    if (extended && tier>0) {
      const positions=tier===1
        ? (family%2 ? [1,0,3,2] : [0,1,2,3])
        : [family%3,(family+1)%3,(family+2)%3,3+family%2,4-family%2]
      return {row:row.map(([,x],i):Member=>[row[positions[i]][0],x]),lines}
    }
    const shift=tier===2 ? family%3 : tier===1 ? family%2 : Math.floor(family/2)%2
    const members=row.map(([,x],i):Member=>{
      const [id,,relation]=row[(i+shift)%row.length]
      return [id,x,relation]
    })
    return {row:members,lines}
  })
  return <Diagram branches={branches} familyIndex={family} speaker="mila" mode={exercise?'exercise':'overview'}/>
}

export function FamilyTree({extended,heading}:{extended:boolean,heading?:ReactNode}) {
  return <div className="fd-family-tree ft-overview" data-extended={extended}>
    {heading}
    <h2>{extended ? 'La famille élargie de Mila' : 'La famille de Mila'}</h2>
    <p>« Je m’appelle <b>Mila</b>. J’ai six ans. Sur l’arbre, le portrait entouré, c’est <b>moi</b>. »</p>
    <FamilyDiagram extended={extended}/>
  </div>
}

// Chaque carte reprend uniquement les branches nécessaires au récit.
const paulAndEmma:Branch={row:[['paul',32],['emma',68]],lines:'M32 0 V4 H68 V0'}
const paulParents:Branch[]=[
  {row:[['jean',14],['rosa',50]],lines:'M14 0 V4 H50 V0 M32 4 V12'},
  paulAndEmma,
]
const emmaMother:Branch[]=[
  {row:[['claire',68]],lines:'M68 0 V12'},
  paulAndEmma,
]
const siblings:Branch[]=[
  extendedFamily[0],
  {row:extendedFamily[1].row,lines:'M11 0 V4 H37 V0 M63 0 V4 H85 V0'},
]
const niecesAndNephew:Branch[]=[
  {row:extendedFamily[1].row,lines:'M11 0 V4 H37 V0 M24 4 V8 M15 12 V8 H75 V12 M45 8 V12 M63 0 V4 H85 V0'},
  {row:[['leo',15],['mila',45],['ines',75]]},
]

function Voice({id,role,branches,children}:{
  id:FamilyMember,role:string,branches:Branch[],children:ReactNode
}) {
  return <section className="ft-voice" data-speaker={id}>
    <h3>{member(id)[0]}<small>{role}</small></h3>
    <Diagram branches={branches} speaker={id} mode="card"/>
    <div className="ft-story">{children}</div>
  </section>
}

export function FamilyRoles({extended,heading,baby}:{extended:boolean,heading?:ReactNode,baby?:string}) {
  return <div className="fd-family-tree ft-roles" data-extended={extended}>
    {heading}
    <p>Sur chaque carte, <b>« Moi »</b> indique la personne qui parle.</p>
    <div className="ft-voices">
      {extended ? <>
        <Voice id="jean" role="Père de Paul" branches={paulParents}>
          <p>Paul est mon <b>fils</b>. Rosa est sa <b>mère</b>.</p>
          <p>Emma est la femme de Paul.</p>
          <p>Emma est ma <b>belle-fille</b>.</p>
        </Voice>
        <Voice id="claire" role="Mère d’Emma" branches={emmaMother}>
          <p>Emma est ma <b>fille</b>.</p>
          <p>Paul est le mari d’Emma.</p>
          <p>Paul est mon <b>gendre</b>.</p>
        </Voice>
        <Voice id="emma" role="Femme de Paul" branches={siblings}>
          <p>La famille de Paul est ma <b>belle-famille</b>.</p>
          <p>Jean est mon <b>beau-père</b>.</p>
          <p>Rosa est ma <b>belle-mère</b>.</p>
          <p>Nina est ma <b>belle-sœur</b>.</p>
          <p>Je suis la <b>marraine</b> de Mila.</p>
        </Voice>
        <Voice id="paul" role="Frère de Nina" branches={niecesAndNephew}>
          <p>Marc est mon <b>beau-frère</b>.</p>
          <p>Léo est mon <b>neveu</b>.</p>
          <p>Mila et Inès sont mes <b>nièces</b>.</p>
          <p>Je suis le <b>parrain</b> de Mila.</p>
        </Voice>
      </> : <>
        <Voice id="nina" role="Mère de Mila" branches={close.slice(1)}>
          <p>Léo est mon <b>fils</b>.</p>
          <p>Inès est ma <b>fille</b>. Mila aussi.</p>
          <p>Léo, Mila et Inès sont mes <b>enfants</b>.</p>
        </Voice>
        <Voice id="leo" role="Frère de Mila" branches={close.slice(1)}>
          <p>Mila est ma <b>sœur</b>.</p>
          <p>Inès est aussi ma <b>sœur</b>.</p>
          <p>Je suis le <b>frère</b> de Mila et d’Inès.</p>
        </Voice>
        <Voice id="mila" role="Fille de Nina" branches={close}>
          <p>Nina et Marc sont mes <b>parents</b>.</p>
          <p>Jean et Rosa sont les parents de ma mère.</p>
          <p>Ce sont mes <b>grands-parents</b>.</p>
          {baby && <p className="ft-baby"><img src={baby} alt=""/><span>À trois mois, je suis <b>un bébé</b>.</span></p>}
        </Voice>
        <Voice id="jean" role="Grand-père de Mila" branches={close}>
          <p>Léo est mon <b>petit-fils</b>.</p>
          <p>Mila est ma <b>petite-fille</b>.</p>
          <p>Léo, Mila et Inès sont mes <b>petits-enfants</b>.</p>
        </Voice>
      </>}
    </div>
  </div>
}
