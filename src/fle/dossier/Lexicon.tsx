import { definition, describe } from '../entrainement/lexique'
import { libelleMot } from '../vocabulaire/articles'
import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { GroupQr } from '../vocabulaire/AudioGroupe'
import { definitionsPerPage, lexiconSize, type Face, type Word } from './parcours'
import { lexiconOrder, ordered } from './worksheet'
import { babyPortrait, familyPicture, FamilyPicture } from './FamilyPictures'
import { FamilyTree, FamilyRoles } from './FamilyTree'
import { WordCards } from './WordCards'

export function Lexicon({face,words,lexiconHeading}:{face:Face; words:Word[]; lexiconHeading?:React.ReactNode}) {
  const {unit,index,options} = face
  if (face.tree) return <FamilyTree extended={unit==='parente'} heading={lexiconHeading}/>
  if (face.familyRoles) return <FamilyRoles extended={unit==='parente'} heading={lexiconHeading} baby={babyPortrait(words)}/>
  const recorded = words.filter(w => w.audio).length
  const {draw} = options
  const size = options.view==='explanation' && !options.step ? definitionsPerPage : lexiconSize(unit)
  const list = words.slice(index * size, (index + 1) * size)
  if(unit==='heureInvitation' && options.view!=='explanation' && list.every(c=>c.definition)) return <>
    <div className="fd-lexicon-title">{lexiconHeading}</div>
    <p className="fd-note"><b>Lisez d’abord la petite aiguille</b> pour les heures, puis la grande pour les minutes. Un tour complet de la grande aiguille dure 60 minutes.</p>
    <div className="fd-clock-guide">{list.map(c=><section key={c.word}>
      <img src={c.image} alt=""/><div><b>{c.word}</b><p>{c.definition}</p></div>
    </section>)}</div>
  </>
  return options.view === 'explanation' ? <>
    <p><b>Apprenez</b> la définition des mots.</p>
    <div className="fd-definitions">{ordered(list,draw).map(describe).map(card=>{
      const picture = familyPicture(unit,card)
      return <section key={card.word}>
        {picture ? <FamilyPicture picture={picture}/> : card.image ? <img src={card.image} alt=""/> : <span/>}
        <h3>{card.literal ? card.word : libelleMot(card.word)}{card.feminine && <><br/>{card.feminine}</>}</h3>
        <p>{definition(card)}</p>
      </section>
    })}</div>
  </> : face.map || (!list.length && unit === 'nationalites') ? <>
    <CarteSuisse className="fd-map"/>
    <div className="fd-table">{[['la Suisse','Je viens de Suisse.'],['la France','Je viens de France.'],['l’Allemagne','Je viens d’Allemagne.'],
      ['l’Italie','Je viens d’Italie.'],['l’Autriche','Je viens d’Autriche.'],['le Liechtenstein','Je viens du Liechtenstein.']].map(([country,ex]) =>
      <p key={country}><b>{country}</b><span>{ex}</span></p>)}</div>
    <p className="fd-note">On peut venir du même pays et parler des langues différentes.</p>
  </> : <>
    <div className="fd-lexicon-title">
      {lexiconHeading}
      <p><b>Apprenez</b> les mots.{index === 0 && recorded > 0 && recorded < words.length &&
        <small> · Audio pour {recorded} mots sur {words.length}</small>}</p>
      {index === 0 && <GroupQr unit={unit} words={lexiconOrder(words,options,unit)}/>}
    </div>
    <WordCards unit={unit} list={list} words={words} draw={draw}/>
  </>
}
