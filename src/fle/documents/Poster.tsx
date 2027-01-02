import type { Layout } from './index'
import { noticeArt } from './notice-art'
import './poster.css'

// Garder les prix, les conditions et les exceptions dans la phrase d’origine.
const facts=/(\b(?:\d+(?:[.,]\d+)?|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|quinze|vingt|trente|cinquante|cent)\s*(?:francs?\b|CHF\b|euros?\b|%|€)|\b\d{1,2}\s?h(?:\s?\d{2})?(?!\p{L})|\b(?:gratuit(?:e?s?)|offert(?:e?s?)|interdit(?:e?s?)|obligatoire[s]?|attention)\b)/giu
function keywords(text:string) {
  return text.split(facts).map((part,i)=>i%2 ? <strong key={i}>{part}</strong> : part)
}

export function isPoster(genre:Layout['genre']) {
  return genre==='advert' || genre==='notice' || genre==='announcement'
}

export function Poster({layout,title,text}:{layout:Layout,title:string,text:string}) {
  const {genre}=layout
  const lines=text.split('\n').map(line=>line.trim()).filter(Boolean)
  const caption=title.replace(/^Annonce · /u,'')
  const large=text.length>370 || lines.length>7
  if (genre==='announcement') {
    return <div className="fd-document fd-board" data-format={genre} data-long={large || undefined} lang="fr">
      <div className="fd-paper">
        <h2>{caption}</h2>
        <div>{keywords(text)}</div>
      </div>
    </div>
  }
  const advert=genre==='advert'
  const art=layout.image ?? noticeArt(title,text)
  // Une accroche très courte ou le nom de l’établissement peut occuper le bandeau.
  const headline=lines.length>1 && lines[0].length<57 && !/[.!?]$/u.test(lines[0])
    ? lines.shift()! : caption
  const points=large ? lines : lines.flatMap(line=>line.split(/(?<=[?!]|(?<!\bM)\.)\s+(?=\p{Lu})/u))
  return <div className="fd-document fd-poster" data-format={genre} data-long={large || undefined} lang="fr">
    <div className="fd-visual">
      {art && <img src={art[0]} alt={art[1]}/>}
      {!advert && <span aria-hidden="true">!</span>}
    </div>
    <div className="fd-details">
      <h2>{headline}</h2>
      <ul>{points.map((line,i)=>{
        const price=advert && !large && line.length<=32 && /^(?:prix[ :]+)?[0-9]+(?:[.,][0-9]+)? *(?:francs?|CHF|euros?|€|%)/iu.test(line)
        return <li key={i} className={price?'fd-offer':undefined}>{keywords(line)}</li>
      })}</ul>
    </div>
  </div>
}
