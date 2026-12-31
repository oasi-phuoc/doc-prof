import type { ReactNode } from 'react'
import { member, type FamilyMember } from './FamilyPictures'
import './family-tree.css'

type Member = [id: FamilyMember, x: number, relation: string]
type Branch = { row: Member[], lines?: string }
const close: Branch[] = [
  { row:[['jean',25,'mon grand-père'],['rosa',50,'ma grand-mère']], lines:'M25 0 V4 H50 V0 M37.5 4 V12' },
  { row:[['nina',37.5,'ma mère'],['marc',62.5,'mon père']], lines:'M37.5 0 V4 H62.5 V0 M50 4 V12 M18 12 V8 H82 V12' },
  { row:[['leo',18,'mon frère'],['mila',50,'moi'],['ines',82,'ma sœur']] },
]
const extendedFamily: Branch[] = [
  { row:[['jean',36,'mon grand-père'],['rosa',64,'ma grand-mère']],
    lines:'M36 0 V4 H64 V0 M50 4 V8 M37 12 V8 H63 V12' },
  { row:[['marc',11,'mon père'],['nina',37,'ma mère'],['emma',63,'ma tante'],['paul',85,'mon oncle']],
    lines:'M11 0 V4 H37 V0 M24 4 V12 M8 12 V8 H40 V12 M63 0 V4 H85 V0 M74 4 V8 M65 12 V8 H83 V12' },
  { row:[['leo',8,'mon frère'],['mila',24,'moi'],['ines',40,'ma sœur'],['ali',65,'mon cousin'],['eva',83,'ma cousine']] },
]

function Generation({ row,lines,exercise }: Branch & {exercise:boolean}) {
  return <div>
    <div className="ft-generation">{row.map(([id,x,relation]) => {
      const [name,src] = member(id)
      return <figure key={id} style={{left:x+'%'}} data-person={id}>
        <img src={src} alt=""/><figcaption><b>{name}</b>{!exercise && <span>{relation}</span>}</figcaption>
      </figure>
    })}</div>
    {lines && <svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none">
      <path d={lines} stroke="currentColor" strokeWidth="1.7" fill="none" vectorEffect="non-scaling-stroke"/>
    </svg>}
  </div>
}

// Claire ne fait pas partie de l’arbre muet utilisé dans les exercices.
const withClaire: Branch[] = [
  { row:[...extendedFamily[0].row,['claire',85,'mère de Paul']], lines:extendedFamily[0].lines+' M85 0 V12' },
  ...extendedFamily.slice(1),
]

export function FamilyDiagram({extended,exercise=false}:{extended:boolean,exercise?:boolean}) {
  return <div className="ft-diagram" role="group" aria-label="Les liens de famille de Mila">
      {(extended ? (exercise ? extendedFamily : withClaire) : close).map(branch=><Generation exercise={exercise} key={branch.row[0][0]} {...branch}/>)}
    </div>
}

function Voice({id,role,children}:{id:FamilyMember,role:string,children:ReactNode}) {
  const [name,src] = member(id)
  return <section className="ft-voice">
    <h3><img src={src} alt=""/><span>{name}<small>{role}</small></span></h3>
    {children}
  </section>
}

export function FamilyTree({extended,heading,baby}:{extended:boolean,heading?:ReactNode,baby?:string}) {
  return <div className="fd-family-tree" data-extended={extended}>
    {heading}
    <h2>{extended ? 'La famille élargie de Mila' : 'La famille de Mila'}</h2>
    <p>« Je m’appelle <b>Mila</b>. Voici mon arbre généalogique. »</p>
    <FamilyDiagram extended={extended}/>
    {extended ? <>
      <div className="ft-voices">
        <Voice id="jean" role="Père d’Emma">
          <p>Emma est ma <b>fille</b>.</p>
          <p>Paul est son mari.</p>
          <p>Paul est mon <b>gendre</b>.</p>
        </Voice>
        <Voice id="claire" role="Mère de Paul">
          <p>Paul est mon <b>fils</b>.</p>
          <p>Emma est sa femme.</p>
          <p>Emma est ma <b>belle-fille</b>.</p>
        </Voice>
      </div>
      <section><h3>Paul présente sa belle-famille</h3>
        <p>Jean est mon <b>beau-père</b>. Rosa est ma <b>belle-mère</b>.</p>
        <p>Nina est la sœur d’Emma. C’est ma <b>belle-sœur</b>. Je suis son <b>beau-frère</b>.</p>
      </section>
      <section><h3>Emma parle de la famille de Nina</h3>
        <p>Léo est mon <b>neveu</b>. Mila et Inès sont mes <b>nièces</b>.</p>
        <p>Je suis aussi la <b>marraine</b> de Mila. Paul est son <b>parrain</b>.</p>
      </section>
    </> : <>
      <div className="ft-voices">
        <Voice id="nina" role="Mère de Mila">
          <p>Léo est mon <b>fils</b>.</p>
          <p>Mila est ma <b>fille</b>.</p>
          <p>Léo, Mila et Inès<br/>sont mes <b>enfants</b>.</p>
        </Voice>
        <Voice id="jean" role="Grand-père de Mila">
          <p>Léo est mon <b>petit-fils</b>.</p>
          <p>Mila est ma <b>petite-fille</b>.</p>
          <p>Léo, Mila et Inès<br/>sont mes <b>petits-enfants</b>.</p>
        </Voice>
      </div>
      <section><h3>Mila présente sa famille</h3>
        <p>Nina et Marc sont mes <b>parents</b>.</p>
        <p>Jean et Rosa sont les parents de ma mère. Ce sont mes <b>grands-parents</b>.</p>
        {baby && <p className="ft-baby"><img src={baby} alt=""/><span>Ici, j’ai 3 mois. Je suis <b>un bébé</b>.</span></p>}
      </section>
    </>}
  </div>
}
