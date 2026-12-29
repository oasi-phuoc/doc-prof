import { listeningSet } from './salutations-bank'
import { TCF_CO_CONSIGNE_SCENARIO } from '@/tcf/consignes'
import { renderSheetCopy } from '@/components/sheet-copy'

export function GreetingListening({seed,correction}:{seed?:number,correction:boolean}) {
  const {clips,pictures}=listeningSet(seed)
  return <>
    <p className="fle-instruction gs-audio-instruction">{renderSheetCopy(TCF_CO_CONSIGNE_SCENARIO)}</p>
    <div className="gs-scenes">{pictures.map((art,i)=>{
      const index=clips.findIndex(c=>c.art===art)
      return <figure key={art}>
        <img src={'/lib/images/tcf/co/scenes/ecoutes-a1/'+art+'.webp'} alt={'Scène '+'ABCDEF'[i]}/>
        <figcaption><b className="fle-num">{'ABCDEF'[i]}.</b> {correction ?
          <b className="fd-key">{index<0?'Sans numéro':'Dialogue '+(index+1)}</b>:'N° ………'}</figcaption>
      </figure>
    })}</div>
  </>
}
