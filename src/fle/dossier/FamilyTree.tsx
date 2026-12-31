import type { ReactNode } from 'react'
import { portrait, portraits, type Person } from '../vocabulaire/famille'
import { entourage, guestImage } from '../vocabulaire/famille-cartes'
import './family-tree.css'

const imageFolder = '/lib/images/grammaire/fle/vocabulaire/'
const guests = {
  emma: [entourage.emma[0], guestImage('emma')], paul: [entourage.paul[0], guestImage('paul')],
  ali: ['Ali', imageFolder+'cousin.webp'], eva: ['Eva', imageFolder+'cousine.webp'],
} as const

type Member = [id: Person | keyof typeof guests, x: number, relation: string]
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
      const [name,src] = id==='emma' || id==='paul' || id==='ali' || id==='eva' ? guests[id] : [portraits[id],portrait(id)]
      return <figure key={id} style={{left:x+'%'}} data-person={id}>
        <img src={src} alt=""/><figcaption><b>{name}</b>{!exercise && <span>{relation}</span>}</figcaption>
      </figure>
    })}</div>
    {lines && <svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none">
      <path d={lines} stroke="currentColor" strokeWidth="1.7" fill="none" vectorEffect="non-scaling-stroke"/>
    </svg>}
  </div>
}

export function FamilyDiagram({extended,exercise=false}:{extended:boolean,exercise?:boolean}) {
  return <div className="ft-diagram" role="group" aria-label="Les liens de famille de Mila">
      {(extended ? extendedFamily : close).map(branch=><Generation exercise={exercise} key={branch.row[0][0]} {...branch}/>)}
    </div>
}

export function FamilyTree({extended,heading,baby}:{extended:boolean,heading?:ReactNode,baby?:string}) {
  return <div className="fd-family-tree" data-extended={extended}>
    {heading}
    <h2>{extended ? 'La famille élargie de Mila' : 'La famille de Mila'}</h2>
    <p>« Je m’appelle <b>Mila</b>. Voici mon arbre généalogique. »</p>
    <FamilyDiagram extended={extended}/>
    {extended ? <>
      <section><h3>Mila et sa tante Emma</h3>
        <p>Nina et Emma sont sœurs. Emma est la <b>tante</b> de Mila. Paul est son <b>oncle</b>.</p>
        <p>Pour Emma, Mila est sa <b>nièce</b> et Léo est son <b>neveu</b>.</p>
        <p>Ali et Eva sont les enfants d’Emma et de Paul. Ce sont les <b>cousins</b> de Mila.</p>
      </section>
      <section><h3>La belle-famille de Paul</h3>
        <p>Paul est marié à Emma. Il est le <b>beau-frère</b> de Nina. Nina est sa <b>belle-sœur</b>.</p>
        <p>Jean est le <b>beau-père</b> de Paul. Rosa est sa <b>belle-mère</b>.</p>
        <p>Paul est le <b>gendre</b> de Jean et Rosa. Pour les parents de Paul, Emma est leur <b>belle-fille</b>.</p>
      </section>
      <section><h3>Mila présente son parrain et sa marraine</h3>
        <p>« À ma naissance, mes parents ont choisi Paul comme <b>parrain</b> et Emma comme <b>marraine</b>. Ils m’aident à grandir. »</p>
      </section>
    </> : <>
      <section><h3>Les parents et les enfants</h3>
        <p>Nina et Marc sont les <b>parents</b> de Léo, de Mila et d’Inès.</p>
        <p>Léo est le <b>fils</b> de Nina et de Marc. Mila et Inès sont les <b>filles</b> de Nina et de Marc.</p>
        <p>Mila est la <b>sœur</b> de Léo. Léo est le <b>frère</b> de Mila.</p>
        {baby && <p className="ft-baby"><img src={baby} alt=""/><b>un bébé</b> · Ici, Mila a trois mois.</p>}
      </section>
      <section><h3>Les grands-parents et les petits-enfants</h3>
        <p>Jean et Rosa sont les parents de Nina. Ils sont les <b>grands-parents</b> de Mila.</p>
        <p>Léo est le <b>petit-fils</b> de Rosa. Mila est la <b>petite-fille</b> de Jean.</p>
        <p>Léo, Mila et Inès sont les <b>petits-enfants</b> de Jean et de Rosa.</p>
      </section>
    </>}
  </div>
}
