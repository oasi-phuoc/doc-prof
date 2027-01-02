import type { ReactNode } from 'react'
import { labels, type Layout } from './index'
import './documents.css'
import { isPoster, Poster } from './Poster'

// Fac-similés imprimables. Le texte reste sélectionnable et les icônes sont décoratives.
export function Document({layout,title,text,children,attachment}:{
  layout:Layout, title:string, text:string, children:ReactNode, attachment?:ReactNode
}) {
  const {genre,from,to}=layout
  if (isPoster(genre)) return <Poster layout={layout} title={title} text={text}/>
  if ((genre==='situation' || genre==='dialogue') && layout.image) {
    return <p className="fd-note fd-text" data-format={genre}>
      <img className="fd-reading-scene" src={layout.image[0]} alt={layout.image[1]}/>
      {genre==='situation' ? text : <span className="gs-speakers">{text.split('\n').map((line,i)=>{
        const [speaker,words]=line.split(' — ')
        return <span key={i}><b>{speaker}</b><span>–</span><span>{words}</span></span>
      })}</span>}
    </p>
  }
  if (genre==='situation' || genre==='dialogue') return <p className="fd-note fd-text">{children}</p>
  const subject=title.replace(/^[^·]+ · /,'')
  const body=(text.startsWith('De '+from+'\n') || text.startsWith('À '+to+'\n')
    ? text.slice(text.indexOf('\n')+1) : text).replace(/\n{2,}/g,'\n')
  return <div className="fd-document" data-format={genre} lang="fr">
    {genre==='mail' || genre==='sent' ? <>
      <div className="fd-bar"><b>{genre==='mail'?'Boîte de réception':'Messages envoyés'}</b>
        <span aria-hidden="true">↶　Répondre　　 ↗　Transférer</span></div>
      <div className="fd-mail-fields">
        {from && <span><b>De</b> {from}</span>}{to && <span><b>À</b> {to}</span>}
        <span><b>Objet</b> {subject}</span>
      </div>
      <div className="fd-body">{attachment}{body}</div>
    </> : genre==='sms' ? <>
      <div className="fd-bar"><span aria-hidden="true">‹</span><b>{from || 'Messages'}</b><span aria-hidden="true">⋮</span></div>
      {layout.thread ? body.split('\n').map((message,i)=>
        <div key={i} className="fd-bubble" data-outgoing={i%2===1}>
          <b>{i%2 ? 'Moi' : from}</b>　{message}
        </div>
      ) : <div className="fd-bubble">{attachment}{body}</div>}
      <div className="fd-reply" aria-hidden="true">＋　 Message <span>➤</span></div>
    </> : <>
      <div className="fd-masthead">{labels[genre]}</div>
      <div className="fd-body">{layout.image && <img src={layout.image[0]} alt={layout.image[1]}/>}{attachment}{body}</div>
    </>}
  </div>
}
