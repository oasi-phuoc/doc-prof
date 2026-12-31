import { familyPicture, FamilyPicture } from './FamilyPictures'
import { AnswerBox } from '@/fle/AnswerBox'
import { libelleMot } from '../vocabulaire/articles'
import type { Word } from './parcours'
import { ordered } from './worksheet'

type Props = { unit?:string, range?:import('../grammaire/questions').GrammarBatch, list: Word[], words: Word[], exercise?: boolean, draw?: number, correction?: boolean }

function prompt(word: string) {
  return word.replace(/\p{L}+/gu, value => value[0] + '•'.repeat(value.length - 1))
}

// La situation familiale ne se devine pas à partir d’un visage.
export function IllustratedClue({ card, alt = '' }: { card: Word, alt?: string }) {
  return <span className="fd-illustrated-clue">
    {card.image && <img src={card.image} alt={alt}/>}
    {card.question ?? card.clue}
  </span>
}

export function WordCards({ unit, range, list, words, exercise, draw, correction }: Props) {
  // Sur la dernière page, les choix supplémentaires viennent exclusivement des
  // pages déjà apprises. La clé utilise exactement la même permutation.
  const offset=range?.offset??0
  const cards = ordered(list, draw).slice(offset,range && offset+range.length)
  const extra = ordered(words.filter(w => !list.includes(w)), draw).slice(0, Math.max(0, 4 - list.length))
  const choices = ordered([...list, ...extra], draw ? draw + 173 : 9137)
  const compact = list.length > 6
  return <>
    {exercise && <>
      <p className="fle-instruction"><b>Écrivez</b> le numéro du mot sous chaque image ou indice.</p>
      <div className="fd-note fd-choices-list">{choices.map((w, i) =>
        <span key={i}><b className="fle-num">{i+1}.</b> {libelleMot(w.word)}</span>)}</div>
    </>}
    <div className={'fd-cards' + (compact ? ' fd-compact' : '')}>{cards.map((w,i) => {
      const label = w.literal ? w.word : libelleMot(w.word)
      const picture = familyPicture(unit,w)
      const ambiguous = choices.some(c => c !== w && c.image === w.image)
      return <figure key={i}>
        {exercise && (w.question || w.clue) ? <IllustratedClue card={w}/> : picture ? <FamilyPicture picture={picture} hint={exercise}/> : w.image ?
          <img src={w.image} alt={exercise ? '' : label}/> : <p className="fd-clue">{exercise ? prompt(libelleMot(w.word)) : label}</p>}
        {exercise && ambiguous && w.image && <small>{prompt(libelleMot(w.word))}</small>}
        {exercise ? <figcaption>{String.fromCharCode(65+offset+i)}　{correction ?
          <b className="fd-key">{choices.indexOf(w)+1}. {libelleMot(w.word)}</b> : <span className="fle-blank"/>}</figcaption>
          : <figcaption><div><b>{label}</b>{picture && <small className="ft-example">{picture.example}</small>}{w.feminine && <><br/>{w.feminine}</>}</div></figcaption>}
      </figure>
    })}</div>
    {exercise && !compact && offset+cards.length===list.length && <section><h3>À deux</h3><p><b>Montrez</b> une image ou un indice. Votre partenaire dit le mot et l’emploie dans une phrase. <b>Changez</b> de rôle.</p></section>}
  </>
}

// En cas de remplacement d’un prérequis, les documents fixes ne correspondent
// plus à la classe. Produire les indices et toutes les réponses à partir du lexique.
export function SelectedPractice({ unit, range, words, draw, correction, quiz }: Pick<Props, 'unit' | 'range' | 'words' | 'draw' | 'correction'> & { quiz: boolean }) {
  const offset=range?.offset??0
  const cards = ordered(words, draw ?? (quiz ? 220 : 730)).slice(offset,range ? offset+range.length : 5)
  const choose = quiz && words.length > 1
  return <>
    <p>{choose ? <><b>Cochez</b> le mot qui correspond à chaque image ou indice.</> :
      <><b>Retrouvez</b> les lettres manquantes et <b>écrivez</b> le mot en entier.</>}</p>
    {cards.map((w,i) => {
      const seed = (draw ?? 71) + 2131*(offset+i)
      const others = ordered(words.filter(other => other !== w), seed).slice(0, 2)
      const picture = familyPicture(unit,w)
      const sameImage = others.some(other => w.image && other.image === w.image)
      return <section className="fd-practice" key={i}>
        {w.question || w.clue ? <IllustratedClue card={w}/> : picture ? <FamilyPicture picture={picture} hint/> : w.image ? <img src={w.image} alt=""/> : <p className="fle-num">{offset+i+1}.</p>}
        <div>
          {choose && (!w.image || sameImage) && !w.question && !w.clue && <p>{prompt(libelleMot(w.word))}</p>}
          {choose ? ordered([w,...others],seed+57).map(option =>
            <p className={correction && w === option ? 'fd-key' : undefined} key={option.word}>
              {libelleMot(option.word)}<AnswerBox checked={correction && w===option}/></p>)
            : <><p>{prompt(libelleMot(w.word))}</p>{correction ? <p className="fd-key">{libelleMot(w.word)}</p> : <div className="fle-line"/>}</>}
        </div>
      </section>
    })}
  </>
}
