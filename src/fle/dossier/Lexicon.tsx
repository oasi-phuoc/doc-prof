import { definition, describe } from '../entrainement/lexique'
import { libelleMot } from '../vocabulaire/articles'
import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { GroupQr } from '../vocabulaire/AudioGroupe'
import { definitionsPerPage, wordsPerPage, type Face, type Word } from './parcours'
import { lexiconOrder, ordered } from './worksheet'
import { FamilyTree } from './FamilyTree'
import { WordCards } from './WordCards'

export function Lexicon({face,words,lexiconHeading}:{face:Face; words:Word[]; lexiconHeading?:React.ReactNode}) {
  const {unit,index,options} = face
  if (face.tree) return <FamilyTree extended={unit==='parente'} heading={lexiconHeading}
    baby={words.find(w=>w.word==='le bébé')?.image}/>
  const recorded = words.filter(w => w.audio).length
  const {draw} = options
  const size = options.view==='explanation' && !options.step ? definitionsPerPage : wordsPerPage
  const list = words.slice(index * size, (index + 1) * size)
  return options.view === 'explanation' ? <>
    <p><b>Apprends</b> la définition des mots.</p>
    <div className="fd-definitions">{ordered(list,draw).map(describe).map(card=><section key={card.word}>
      {card.image ? <img src={card.image} alt=""/> : <span/>}
      <h3>{card.literal ? card.word : libelleMot(card.word)}</h3>
      <p>{definition(card)}</p>
    </section>)}</div>
  </> : face.map || (!list.length && unit === 'nationalites') ? <>
    <CarteSuisse className="fd-map"/>
    <div className="fd-table">{[['la Suisse','Je viens de Suisse.'],['la France','Je viens de France.'],['l’Allemagne','Je viens d’Allemagne.'],
      ['l’Italie','Je viens d’Italie.'],['l’Autriche','Je viens d’Autriche.'],['le Liechtenstein','Je viens du Liechtenstein.']].map(([country,ex]) =>
      <p key={country}><b>{country}</b><span>{ex}</span></p>)}</div>
    <p className="fd-note">On peut venir du même pays et parler des langues différentes.</p>
  </> : <>
    <div className="fd-lexicon-title">
      {lexiconHeading}
      <p><b>Apprends</b> les mots.{index === 0 && recorded > 0 && recorded < words.length &&
        <small> · Audio pour {recorded} mots sur {words.length}</small>}</p>
      {index === 0 && <GroupQr unit={unit} words={lexiconOrder(words,options)}/>}
    </div>
    <WordCards list={list} words={words} draw={draw}/>
  </>
}
