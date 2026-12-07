import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { COUNT_PICTURES } from '@/math/counting-collections'
import type { MathTheoryLesson } from '@/math/theory-lessons'
import { BaseTenPieces } from './base-ten'
import { MathStudyWords } from './math-study-words'
import { MathTheoryPanel } from './math-theory-panel'
import './number-study.css'

const denominations = [
  { kind: 'plate', name: 'Centaines', piece: ['plaque', 'plaques'], unit: ['centaine', 'centaines'], value: 100 },
  { kind: 'rod', name: 'Dizaines', piece: ['barre', 'barres'], unit: ['dizaine', 'dizaines'], value: 10 },
  { kind: 'cube', name: 'Unités', piece: ['cube', 'cubes'], unit: ['unité', 'unités'], value: 1 },
] as const

function PiecesByPlace({ digits, discovery = false }: { digits: readonly number[]; discovery?: boolean }) {
  return <div className="number-study-cards">
    {denominations.map(({ kind, name, piece, unit, value }, index) => {
      const digit = digits[index]!
      const pieceLabel = `${digit} ${piece[digit === 1 ? 0 : 1]}`
      return <figure className="number-study-card" key={kind}>
        <h4 className="theory-mark-theme">{discovery ? `Un${index === 2 ? '' : 'e'} ${piece[0]}` : name}</h4>
        <BaseTenPieces kind={kind} count={digit} label={pieceLabel} showEmpty verticalRods />
        <figcaption>{discovery ? `${value} ${value === 1 ? 'unité' : 'unités'}` : <>
          <strong className="theory-mark-theme">{digit}</strong> {unit[digit === 1 ? 0 : 1]}
        </>}</figcaption>
      </figure>
    })}
  </div>
}

function PlaceValueSections({ page }: { page: 1 | 2 }) {
  if (page === 1) return <>
    <MathTheoryPanel title="Je découvre">
      <PiecesByPlace digits={[1, 1, 1]} discovery />
      <p className="number-study-note">Une barre regroupe 10 cubes. Une plaque regroupe 10 barres.</p>
    </MathTheoryPanel>
    <MathTheoryPanel title="Je comprends">
      <p>Dans <strong className="theory-mark-theme">243</strong>, chaque chiffre a sa place.</p>
      <PiecesByPlace digits={[2, 4, 3]} />
    </MathTheoryPanel>
  </>

  return <>
    <MathTheoryPanel title="Je forme">
      <p>J’additionne les valeurs des trois chiffres.</p>
      <div className="number-study-equation" aria-label="243 égale 200 plus 40 plus 3">
        <strong>243</strong><span>=</span><strong>200</strong><span>+</span><strong>40</strong><span>+</span><strong>3</strong>
      </div>
    </MathTheoryPanel>
    <MathTheoryPanel title="J’utilise">
      <p>J’ai 3 plaques, 1 barre et 5 cubes.</p>
      <p>Je forme <strong className="theory-mark-theme">315</strong>. Cela fait 300 + 10 + 5.</p>
    </MathTheoryPanel>
    <MathTheoryPanel title="Attention !" accent="attention">
      <p>Le <strong className="theory-mark-theme">0</strong> garde la place d’un groupe vide.</p>
      <div className="number-study-cards number-study-cards-pair">
        <div className="number-study-card"><h4>2<span className="theory-mark-theme">0</span>3</h4><p>2 centaines, aucune dizaine et 3 unités.</p></div>
        <div className="number-study-card"><h4>23<span className="theory-mark-theme">0</span></h4><p>2 centaines, 3 dizaines et aucune unité.</p></div>
      </div>
    </MathTheoryPanel>
    <MathTheoryPanel title="Je retiens" accent="summary">
      <div className="number-study-cards">
        {denominations.map(({ kind, unit, value }) => <div className="number-study-card" key={kind}>
          <h4>1 {unit[0]}</h4><p><strong className="theory-mark-theme">{value}</strong> {value === 1 ? 'unité' : 'unités'}</p>
        </div>)}
      </div>
      <p className="number-study-note">Je lis les centaines, les dizaines et les unités de gauche à droite.</p>
    </MathTheoryPanel>
  </>
}

function ApplePairs({ total }: { total: 6 | 7 }) {
  return <figure className="number-study-card">
    <h4>{total} pommes</h4>
    <div className="number-study-pairs" role="img" aria-label={`3 paires de pommes${total === 7 ? ' et une pomme seule' : ''}`}>
      {[0, 1, 2].map(pair => <span className="number-study-pair" key={pair}>
        <img src={COUNT_PICTURES.orchardApple} alt="" /><img src={COUNT_PICTURES.orchardApple} alt="" />
      </span>)}
      {total === 7 && <span className="number-study-single"><img src={COUNT_PICTURES.orchardApple} alt="" /></span>}
    </div>
    <figcaption>{total === 6 ? 'Aucune pomme seule.' : 'Une pomme reste seule.'} {total} est <strong className="theory-mark-theme">{total === 6 ? 'pair' : 'impair'}</strong>.</figcaption>
  </figure>
}

function ParityCards() {
  return <div className="number-study-cards number-study-cards-pair">
    <div className="number-study-card"><h4>Pair</h4><p className="theory-mark-theme">0, 2, 4, 6, 8</p></div>
    <div className="number-study-card"><h4>Impair</h4><p className="theory-mark-theme">1, 3, 5, 7, 9</p></div>
  </div>
}

function ParitySections({ page }: { page: 1 | 2 }) {
  if (page === 1) return <>
    <MathTheoryPanel title="Je découvre">
      <p>Je mets les pommes par deux. Je regarde s’il reste une pomme seule.</p>
      <div className="number-study-cards number-study-cards-pair"><ApplePairs total={6} /><ApplePairs total={7} /></div>
    </MathTheoryPanel>
    <MathTheoryPanel title="Je comprends">
      <p>Dans chaque dizaine, on peut faire 5 paires. Je regarde le chiffre des unités pour savoir s’il reste un objet seul.</p>
      <ParityCards />
    </MathTheoryPanel>
  </>

  return <>
    <MathTheoryPanel title="Je forme">
      <p>Avec 12 jetons, je fais 6 paires. <strong className="theory-mark-theme">12 est pair</strong>.</p>
      <p>Avec 13 jetons, je fais 6 paires et il reste un jeton. <strong className="theory-mark-theme">13 est impair</strong>.</p>
    </MathTheoryPanel>
    <MathTheoryPanel title="J’utilise">
      <div className="number-study-cards number-study-cards-pair">
        <div className="number-study-card">
          <strong className="number-study-digits">2<span className="theory-mark-theme">6</span></strong>
          <p>Il finit par 6. Il est pair.</p>
        </div>
        <div className="number-study-card">
          <strong className="number-study-digits">4<span className="theory-mark-theme">3</span></strong>
          <p>Il finit par 3. Il est impair.</p>
        </div>
      </div>
    </MathTheoryPanel>
    <MathTheoryPanel title="Attention !" accent="attention">
      <p><strong className="theory-mark-theme">0 est pair.</strong> Si je n’ai aucun objet, aucun objet ne reste seul.</p>
      <p>3<strong className="theory-mark-theme">4</strong> est pair. C’est le chiffre <strong>4</strong> qui compte.</p>
    </MathTheoryPanel>
    <MathTheoryPanel title="Je retiens" accent="summary">
      <p>Je regarde le dernier chiffre du nombre.</p>
      <ParityCards />
      <p className="number-study-note">Un nombre pair se partage en deux groupes égaux. Avec un nombre impair, il reste un objet.</p>
    </MathTheoryPanel>
  </>
}

export function NumberStudy({ lesson, kind, page }: { lesson: MathTheoryLesson } & NonNullable<MathTheoryLesson['numberStudy']>) {
  return <StudyTheorySheet className="number-study" data-math-model>
    {page === 1 && <>
      <h2>{lesson.title}</h2>
      <div className="addition-theory-header math-study-pair">
        <MathTheoryPanel title="Objectif" accent="goal">
          {lesson.goal.split('\n').map(line => <p key={line}>{line}</p>)}
        </MathTheoryPanel>
        <MathTheoryPanel title="Mots" accent="words"><MathStudyWords lesson={lesson} /></MathTheoryPanel>
      </div>
    </>}
    {kind === 'place-value' ? <PlaceValueSections page={page} /> : <ParitySections page={page} />}
  </StudyTheorySheet>
}
