import { listeningSet } from './salutations-bank'

export function GreetingListening({seed,unit,correction,revision}:{seed?:number,unit?:string,correction:boolean,revision?:1|2}) {
  const {clips,pictures}=listeningSet(seed,unit,revision)
  return <>
    <p className="fle-instruction gs-audio-instruction"><b>Écoutez</b> et notez le numéro sous la bonne image.</p>
    <div className="gs-scenes">{pictures.map((art,i)=>{
      const index=clips.findIndex(c=>c.image===art)
      return <figure key={art}>
        <img src={art} alt={'Scène '+'ABCDEF'[i]}/>
        <figcaption><b className="fle-num">{'ABCDEF'[i]}.</b> {correction ?
          <b className="fd-key">{index<0?'Sans numéro':'Dialogue '+(index+1)}</b>:'N° ………'}</figcaption>
      </figure>
    })}</div>
  </>
}
