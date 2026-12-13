import { useEffect, useState } from 'react'
import { currentGrammarImageSupport } from '@/grammaire/curriculum/image-support'
import type { GrammarImageSupport } from '@/grammaire/curriculum/types'
import { acquireGrammarImageUrl } from './verified-image-url'
import { SafeImage } from '@/interactive/components/Media'
import { usePreparedMedia } from '@/interactive/media/prepared-context'

function VerifiedImage({support,zoom,alt=support.alt}:{support:GrammarImageSupport;zoom:boolean;alt?:string}) {
  const resolve=usePreparedMedia()
  const resolvedSource=resolve(support.src)
  const key=JSON.stringify([support.src,support.sha256,resolvedSource])
  const [state,setState]=useState<{key:string;url?:string;error?:string}>({key:''})
  useEffect(()=>{
    let active=true
    const image=acquireGrammarImageUrl(support,resolvedSource)
    void image.ready.then(url=>{
      if(!active)return
      setState({key,url})
    }).catch((error:unknown)=>{if(active)setState({key,error:error instanceof Error?error.message:'Image indisponible.'})})
    return ()=>{active=false;image.release()}
  },[key,resolvedSource])
  if(state.key!==key||!state.url&&!state.error)return <span className="grammar-media-status" role="status">Chargement de l’image…</span>
  if(state.error)return <span className="grammar-media-error" role="alert">{state.error} {alt}</span>
  return <SafeImage src={state.url!} alt={alt} zoom={zoom} retryable={false}/>
}

export function GrammarImageSupports({supports,zoom=false}:{supports?:GrammarImageSupport[];zoom?:boolean}) {
  if(!supports?.length)return null
  const sequence = supports.length === 4
  return <div className="grammar-support-images" style={{gridTemplateColumns:`repeat(${sequence ? 'var(--grammar-sequence-columns, 2)' : supports.length}, minmax(0, 1fr))`}}>
    {supports.map((support, index) => {
      const image = currentGrammarImageSupport(support)
      return <figure className="grammar-support-image" data-support-id={image.id} key={image.id + ':' + image.sha256}>
        {sequence && <figcaption className="grammar-support-step" aria-hidden="true">{index + 1}</figcaption>}
        <VerifiedImage support={image} zoom={zoom} alt={sequence ? `Étape ${index + 1} sur 4. ${image.alt}` : image.alt}/>
      </figure>
    })}
  </div>
}
