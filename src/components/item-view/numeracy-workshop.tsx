import { Fragment, type CSSProperties } from 'react'
import { beamConnections, classifyNumbers, extremeWorkshopNumber, FROG_COLORS, numberBounds, sortedWorkshopNumbers, type NumberWorkshop } from '@/math/numeracy-workshop'
import { COUNT_PICTURES } from '@/math/counting-collections'
import { COMPARISON_ASSETS } from '@/math/comparison'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng, pick } from '@/math/rng'
import { fmt } from '@/math/column-arith'
import type { PreviewMode } from '@/math/types'
import hundredFrancs from '@/math/media/swiss-currency/chf-100.jpg'
import tenFrancs from '@/math/media/swiss-currency/chf-10.jpg'
import oneFranc from '@/math/media/swiss-currency/chf-1.png'
import outlinedFly2 from '@/math/media/fly-coloring/mouche-2.webp'
import outlinedFly3 from '@/math/media/fly-coloring/mouche-3.webp'
import outlinedFly4 from '@/math/media/fly-coloring/mouche-4.webp'
import outlinedFly5 from '@/math/media/fly-coloring/mouche-5.webp'
import { BaseTenCollection } from './base-ten'
import { EncadrementRow, NumberIntervalRow } from './compare'
import './numeracy-workshop.css'

const colors = ['#e9ad20','#d7635b','#329cba','#7aa843','#8877ac']
const objects = {
  moutons: '/lib/images/vocabulaire/animaux-ferme-compagnie/mouton.webp',
  feuilles: '/lib/images/vocabulaire/plantes/feuille.webp',
  billes: '/lib/images/vocabulaire/loisirs/bille.webp',
  carres: '',
}
const labels = { moutons:'Les moutons', feuilles:'Les feuilles', billes:'Les billes', carres:'Les petits carrés' }
const total = ([a,b,c]:readonly number[]) => a!*100+b!*10+c!
const blank = (value:string|number, solved:boolean) => <span className="numeracy-blank">{solved?value:' '}</span>
const flyPictures = [COUNT_PICTURES.fly, outlinedFly2, outlinedFly3, outlinedFly4, outlinedFly5]

const swissMoney = [
  { src: hundredFrancs, label: 'Billets de 100 CHF', coin: false },
  { src: tenFrancs, label: 'Billets de 10 CHF', coin: false },
  { src: oneFranc, label: 'Pièces de 1 CHF', coin: true },
] as const

function MoneyPieces({ counts }: { counts: readonly number[] }) {
  return <div className="numeracy-pieces">{swissMoney.map(({ src, label, coin }, index) => <div key={label}>
    <strong>{label}</strong>
    <div className="numeracy-pieces-group" role="img" aria-label={`${label} : ${counts[index]}`}>
      {Array.from({ length: counts[index]! }, (_, i) => <span className={coin ? 'is-coin' : 'is-note'} key={i}>
        <img src={src} alt="" />
      </span>)}
    </div>
  </div>)}</div>
}

function Axis({ data, solved }: { data:Extract<NumberWorkshop,{kind:'axis'}>; solved:boolean }) {
  const {start,step,divisions,major,marks,variant}=data
  const percent=(value:number)=>2+(value-start)/(step*divisions)*96
  return <div className="numeracy-axis" data-axis={variant}>
    {variant!=='fleches'&&<div className="numeracy-chips">{marks.map((value,i)=><b key={value} style={{background:colors[i]}}>{value}</b>)}</div>}
    <div className="numeracy-axis-line">
      <div className="numeracy-axis-rail" />
      {Array.from({length:divisions+1},(_,i)=>{
        const number=start+i*step
        const mark=marks.indexOf(number)
        return <div className="numeracy-axis-tick" data-major={i%major===0||undefined} data-edge={i===0?'first':i===divisions?'last':undefined} key={i} style={{left:percent(number)+'%',
          ...(solved&&variant==='traits'&&mark>=0?{borderColor:colors[mark],borderWidth:3}:{})}}>
          {i%major===0&&<span>{number}</span>}
        </div>
      })}
      {variant==='fleches'&&marks.map(value=><b className="numeracy-axis-arrow" key={value} style={{left:percent(value)+'%'}}>
        <span>{solved?value:' '}</span>↓
      </b>)}
      {variant==='intervalles'&&solved&&marks.map((value,i)=>{
        const low=start+Math.floor((value-start)/step)*step
        return <span className="numeracy-axis-band" key={value} style={{left:percent(low)+'%',width:(96/divisions)+'%',background:colors[i]}} />
      })}
    </div>
  </div>
}

export function NumberBoundsExample({ step }: { step: 10 | 100 }) {
  return <NumberIntervalExample {...numberBounds(step === 10 ? 47 : 243, step)} />
}

export function NumberBetweenExample() {
  return <NumberIntervalExample lower={124} upper={131} number={128} chooseMiddle />
}

function NumberIntervalExample({ number, lower, upper, chooseMiddle = false }: {
  number: number
  lower: number
  upper: number
  chooseMiddle?: boolean
}) {
  const step = upper - lower
  const left = 36
  const right = 64
  const position = left + (right - left) * (number - lower) / step
  return (
    <figure className="numeracy-bounds-example">
      <figcaption>Exemple</figcaption>
      <div className="numeracy-axis-line" role="img" aria-label={chooseMiddle
        ? `${number} est un nombre possible entre ${lower} et ${upper}.`
        : `Sur la droite graduée de ${step} en ${step}, ${number} se trouve entre ${lower} et ${upper}.`}>
        <div className="numeracy-axis-rail" />
        <span className="numeracy-axis-band" style={{ left: `${left}%`, width: `${right - left}%` }} />
        {[lower - step, lower, upper, upper + step].map((value, i) =>
          <span className="numeracy-axis-tick" data-major
            data-bound={value === lower || value === upper || undefined} style={{ left: `${8 + i * 28}%` }} key={value}>
            <span>{value}</span>
          </span>)}
        <strong className="numeracy-bounds-marker" style={{ left: `${position}%` }}>{number}</strong>
      </div>
      <div className="numeracy-bounds-key">
        <span>Borne inférieure <strong>{lower}</strong></span>
        <span>{chooseMiddle ? 'Nombre choisi' : 'Nombre'} <strong>{number}</strong></span>
        <span>Borne supérieure <strong>{upper}</strong></span>
      </div>
      <strong className="numeracy-bounds-inequality">{lower} &lt; {number} &lt; {upper}</strong>
    </figure>
  )
}

function NumberBetween({ data, mode }: { data: Extract<NumberWorkshop, { kind: 'between' }>; mode: PreviewMode }) {
  const { lower, upper, ascending, answer } = data
  return <NumberIntervalRow values={[ascending ? lower : upper, answer, ascending ? upper : lower]}
    mode={mode} missingMiddle sign={ascending ? '<' : '>'} />
}

const classificationOutlines = [
  '57% 43% 51% 49% / 54% 40% 60% 46%',
  '45% 55% 43% 57% / 46% 53% 47% 54%',
  '52% 48% 56% 44% / 37% 58% 42% 63%',
  '60% 40% 44% 56% / 42% 56% 44% 58%',
]

function NumberClassification({ data, solved }: { data: Extract<NumberWorkshop, { kind: 'classification' }>; solved: boolean }) {
  const { groups, outside } = classifyNumbers(data)
  return (
    <div className="numeracy-classification">
      <div className="numeracy-chips" role="group" aria-label="Nombres à classer">
        {data.numbers.map(number => <b key={number}>{number}</b>)}
      </div>
      <div className="numeracy-classification-bubbles">
        {data.ranges.map(({ min, max }, index) => {
          const rng = createRng(min * 4099 + max * 7351)
          const side = rng() < .5 ? 'left' : 'right'
          return <section key={min} data-bounds-side={side} aria-label={`De ${min} à ${max}`}>
            <p className="numeracy-classification-bounds">
              <span>Minimum <strong>{min}</strong></span>
              <span>Maximum <strong>{max}</strong></span>
            </p>
            <div className="numeracy-classification-bubble" style={{ borderRadius: pick(rng, classificationOutlines) }}>
              {solved && <p>{groups[index]?.join(', ')}</p>}
            </div>
          </section>
        })}
      </div>
      {solved && <p className="numeracy-classification-outside">Hors des bulles · {outside.join(', ')}</p>}
    </div>
  )
}

function NumberSort({ data, solved }: { data: Extract<NumberWorkshop, { kind: 'sort' }>; solved: boolean }) {
  return (
    <div className="numeracy-sort">
      {data.plainNumbers ? <p className="numeracy-sort-plain" aria-label="Nombres à ranger">
        <strong>{data.numbers.join(' – ')}</strong>
      </p> : <div className="numeracy-chips" role="group" aria-label="Nombres à ranger">
        {data.numbers.map(number => <b key={number}>{number}</b>)}
      </div>}
      <div className="numeracy-sort-chain" role="group" aria-label="Réponse">
        {sortedWorkshopNumbers(data).map((number, index) => (
          <span key={number}>
            {index > 0 && <strong>{data.ascending ? '<' : '>'}</strong>}
            {blank(number, solved)}
          </span>
        ))}
      </div>
    </div>
  )
}

function NumberExtreme({ data, solved }: { data: Extract<NumberWorkshop, { kind: 'extreme' }>; solved: boolean }) {
  const answer = extremeWorkshopNumber(data)
  return (
    <div className="numeracy-extreme" role="group" aria-label="Nombres à comparer">
      {data.numbers.map(number => (
        <b key={number} style={solved && number === answer ? { backgroundColor: data.color } : undefined}>{number}</b>
      ))}
    </div>
  )
}

export function NumberCombinationExample() {
  return (
    <figure className="numeracy-combination-example">
      <figcaption>Exemple</figcaption>
      <DigitCards digits={[...'061041501']} />
      <strong><span aria-hidden="true">→ </span>104 &lt; 105 &lt; 106</strong>
    </figure>
  )
}

function DigitCards({ digits }: { digits: string[] }) {
  return <div className="numeracy-digit-cards" role="group" aria-label="Cartes de chiffres">
    {digits.map((digit, index) => <span className="numeracy-digit-card" key={index}>
      <img src={COMPARISON_ASSETS + 'mini-carte-chiffre.webp'} alt="" />
      <b>{digit}</b>
    </span>)}
  </div>
}

function Group({ data, solved }: { data: Extract<NumberWorkshop,{kind:'group'}>; solved:boolean }) {
  if (data.frogs) return (
    <div className="numeracy-frog-scene">
      <div className="numeracy-frogs">
        {FROG_COLORS.map(({ name }, index) => <figure key={name}>
          <img data-frog={name} src={COUNT_PICTURES.frog} alt={`Grenouille ${name}`} />
          <figcaption>{data.clues?.[index]?.split(' · ').at(-1)}</figcaption>
        </figure>)}
      </div>
      <div className="numeracy-fly-frame" role="group" aria-label="Mouches à colorier">
        {data.options.map(({ text, color }, index) => <div key={text} className="numeracy-fly"
          data-frog-color={solved ? FROG_COLORS.find(frog => frog.color === color)?.name : undefined}>
          <img src={flyPictures[index % flyPictures.length]} alt="" />
          <b>{text}</b>
        </div>)}
      </div>
    </div>
  )
  if (data.consecutiveNumbers) return (
    <div className="numeracy-group">
      <DigitCards digits={data.options.map(({ text }) => text)} />
      <div className="numeracy-digit-assembly" aria-label="Trois nombres qui se suivent">
        {data.consecutiveNumbers.map((number, index) => <Fragment key={number}>
          {index > 0 && <strong>&lt;</strong>}
          {[...number].map((digit, place) => <span className="numeracy-digit-square" key={place}>{solved ? digit : '\u00a0'}</span>)}
        </Fragment>)}
      </div>
    </div>
  )
  if (data.riddle) {
    const seed = data.options.reduce((value, { text }) => (value * 1009 + Number(text)) % 2147483647, 1)
    const { columns, rows, positions } = scatterCountingObjects(data.options.length, 1.4, createRng(seed))
    return (
      <div className="numeracy-riddle">
        <ol aria-label="Indices">
          {data.clues?.map(clue => <li key={clue}>{clue}</li>)}
        </ol>
        <div className="numeracy-riddle-numbers" role="group" aria-label="Nombres proposés">
          {data.options.map(({ text, match }, index) => {
            const { x, y } = positions[index]!
            return <b key={text} data-match={solved && match || undefined}
              style={{ left: `${100 * x / columns}%`, top: `${100 * y / rows}%` }}>{text}</b>
          })}
        </div>
      </div>
    )
  }
  const positions=data.options.map((_,i)=>{
    const angle=i*2*Math.PI/data.options.length
    return [50+41*Math.cos(angle),50+41*Math.sin(angle)] as const
  })
  return <div className="numeracy-group">
    {data.title&&<h3>{data.title}</h3>}
    {data.prompt&&!data.circle&&<p>{data.prompt}</p>}
    {data.clues&&<ul>{data.clues.map(clue=><li key={clue}>{clue}</li>)}</ul>}
    {data.circle ? <div className="number-beams">
      {solved&&beamConnections(data).map(({ from, to, color })=>{
        const start=positions[from]!,end=positions[to]!
        return <i key={`${from}-${to}`} aria-hidden style={{left:start[0]+'%',top:start[1]+'%',width:Math.hypot(end[0]-start[0],end[1]-start[1])+'%',
          transform:`rotate(${Math.atan2(end[1]-start[1],end[0]-start[0])}rad)`,background:color}} />
      })}
      {data.options.map(({text},i)=><b key={i} style={{left:positions[i]![0]+'%',top:positions[i]![1]+'%'}}>{text}</b>)}
    </div> : <div className="numeracy-chips">{data.options.map(({text,color,match},i)=><b key={i} data-match={solved&&match||undefined}
      style={solved&&color?{background:color}:undefined}>{text}</b>)}</div>}
    {data.rows?.map(({text,answer},i)=><div className="numeracy-prompt-row" key={i}><span>{text}</span>{blank(answer,solved)}</div>)}
  </div>
}

export function NumberWorkshopView({ data, mode }: { data:NumberWorkshop; mode:PreviewMode }) {
  const solved=mode==='answers'
  switch(data.kind){
    case 'between': return <NumberBetween data={data} mode={mode} />
    case 'classification': return <NumberClassification data={data} solved={solved} />
    case 'sort': return <NumberSort data={data} solved={solved} />
    case 'extreme': return <NumberExtreme data={data} solved={solved} />
    case 'sequence': {
      const display = data.stepDisplay ?? 'texte'
      const magnitude = fmt(Math.abs(data.step))
      return <div className="numeracy-sequence" data-step-display={display}>
        {display !== 'aucun' && <strong>{display === 'signe'
          ? `${data.step < 0 ? '−' : '+'}${magnitude}` : `De ${magnitude} en ${magnitude}`}</strong>}
        <div className="numeracy-sequence-cells">
          {data.values.map((value, index) => {
            const given = data.clues.includes(index)
            return <span data-solution={solved && !given || undefined} key={index}>{solved || given ? fmt(value) : ' '}</span>
          })}
        </div>
      </div>
    }
    case 'axis':return <Axis data={data} solved={solved}/>
    case 'bounds':return <EncadrementRow item={{ layout: 'encadrement', prompt: String(data.number),
      a: data.lower, b: data.upper, answer: `${data.lower} < ${data.number} < ${data.upper}` }} mode={mode} />
    case 'tags': return <div className="numeracy-tags">
      <p>Cochez la ou les bonnes réponses.</p>
      <table className="numeracy-tag-table" aria-label="Écritures du nombre">
        <colgroup><col /><col className="numeracy-tag-checkbox-col" /><col /></colgroup>
        <tbody>{data.options.map(({ text, match }, index) => <tr key={text}>
          {index === 0 && <th scope="rowgroup" rowSpan={data.options.length}>{data.number}</th>}
          <td className="numeracy-tag-checkbox" data-solution={solved && match || undefined}>
            <span aria-hidden data-worksheet-checked={solved && match || undefined} />
          </td>
          <td data-solution={solved && match || undefined}>{text}</td>
        </tr>)}</tbody>
      </table>
    </div>
    case 'base-ten': {
      const value=total(data.amount)
      const [hundreds, tens, ones] = data.amount
      if (!data.money && !data.exchange) return <div className="numeracy-base-ten">
        <p>Compter les pièces.</p>
        <BaseTenCollection collection={{ hundreds, tens, ones }} />
        <div className="numeracy-block-answers">
          <dl className="numeracy-block-counts">
            {['Plaques', 'Barres', 'Cubes'].map((label, index) => <Fragment key={label}>
              <dt>{label}</dt><dd>{blank(data.amount[index]!, solved)}</dd>
            </Fragment>)}
          </dl>
          <dl className="numeracy-block-total">
            <dt>Nombre total</dt><dd>{blank(value, solved)}</dd>
          </dl>
        </div>
      </div>
      return <div className="numeracy-base-ten">
        <p>{data.exchange?'Fais des échanges. Utilise le moins de pièces possible.':data.money?'Quelle somme est représentée ?':'Quel nombre est représenté ?'}</p>
        {data.money ? <MoneyPieces counts={data.amount} />
          : <BaseTenCollection collection={{ hundreds, tens, ones }} showValues />}
        {data.exchange&&<div className="numeracy-chips">
          {[Math.floor(value/100),Math.floor(value/10)%10,value%10].map((part,i)=><Fragment key={i}>{blank(part,solved)} {data.money?['billets de 100','billets de 10','pièces de 1'][i]:['plaques','barres','cubes'][i]}</Fragment>)}
        </div>}
        <p>{data.money?'Somme totale':'Nombre total'} {blank(value,solved)} {data.money?'CHF':''}</p>
      </div>
    }
    case 'collection': {
      const source=objects[data.subject]
      const subject=data.subject
      const count=data.number+(solved&&data.goal?data.goal-data.number:0)
      return <div className="large-number-collection" data-subject={subject}>
        <h3>{labels[subject]}</h3>
        <p>{subject==='billes'?'Dessine les billes qui manquent pour en avoir 203. Organise-les pour les compter vite.':
          subject==='carres'?'Compte les petits carrés. Fais des groupes de 100 et de 10. Utilise le moins de pièces possible.':
          subject==='moutons'?'Combien de moutons vois-tu dans le pré ?':'Combien de feuilles vois-tu sur l’arbre ?'}</p>
        <div className="large-number-objects">
          {subject === 'feuilles' && <span className="number-tree" aria-hidden="true">
            <b/><b/><b/><b/><b/><b/><b/>
          </span>}
          {Array.from({length:count},(_,i)=><i key={i} data-added={i>=data.number||undefined}
            style={{'--jitter':(((i*37)%9)-4)+'deg'} as CSSProperties}>{source&&<img src={source} alt="" />}</i>)}
        </div>
        <p>{subject==='carres'?<>{blank(Math.floor(data.number/100),solved)} centaines · {blank(Math.floor(data.number/10)%10,solved)} dizaines · {blank(data.number%10,solved)} unités</>:
          <>Nombre {subject==='billes'?'de billes ajoutées':subject==='moutons'?'de moutons':'de feuilles'} {blank(data.goal?data.goal-data.number:data.number,solved)}</>}</p>
      </div>
    }
    case 'throws': {
      const best = Math.max(...data.players.map(player => total(player.tokens)))
      const winners = data.players.filter(player => total(player.tokens) === best).map(player => player.name)
      return <div className="numeracy-throws">
        <p>Chaque jeton rapporte les points écrits dans sa case. Calcule le total de chaque enfant.</p>
        <div className="numeracy-throw-boards">{data.players.map(({name,tokens})=><section key={name}>
          <strong>{name}</strong>
          {tokens.map((count,i)=><div className="numeracy-throw-zone" key={i}>
            <b>{[100,10,1][i]}</b><span>{Array.from({length:count},(_,i)=><i key={i}/>)}</span>
          </div>)}
          {blank(total(tokens),solved)}
        </section>)}</div>
        <p>Qui a gagné ? {blank(winners.join(' et '),solved)}</p>
      </div>
    }
    case 'group':return <Group data={data} solved={solved}/>
  }
}
