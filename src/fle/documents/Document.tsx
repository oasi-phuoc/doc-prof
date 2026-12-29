import type { ReactNode } from 'react'
import { labels, type Layout } from './index'
import './documents.css'

// Fac-similés imprimables. Le texte reste sélectionnable et les icônes sont décoratives.
export function Document({layout,title,text,children,attachment}:{
  layout:Layout, title:string, text:string, children:ReactNode, attachment?:ReactNode
}) {
  const {genre,from,to}=layout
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
      <div className="fd-bubble">{attachment}{body}</div>
      <div className="fd-reply" aria-hidden="true">＋　 Message <span>➤</span></div>
    </> : <>
      <div className="fd-masthead">{labels[genre]}</div>
      <div className="fd-body">{layout.image && <img src={layout.image[0]} alt={layout.image[1]}/>}{attachment}{body}</div>
    </>}
  </div>
}
