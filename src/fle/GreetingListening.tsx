import { listeningSet, type SceneRow } from './listening-set'

export function GreetingListening({seed,unit,correction,revision,rows}:{rows?:SceneRow[],seed?:number,unit?:string,correction:boolean,revision?:1|2}) {
  const {clips,pictures}=listeningSet(seed,unit,revision,rows)
  return <>
    <p className="fle-instruction gs-audio-instruction"><b>Écoutez</b> les 4 dialogues. <b>Écrivez</b> chaque numéro sous la bonne image. Laissez 2 images sans numéro.</p>
    <div className="gs-scenes">{pictures.map((art,i)=>{
      const index=clips.findIndex(c=>c.image===art)
      return <figure key={art}>
        <img src={art} alt={'Scène '+'ABCDEF'[i]}/>
        <figcaption><b className="fle-num">{'ABCDEF'[i]}.</b> {correction ?
          <b className="fd-key">{index<0?'Sans numéro':'Dialogue '+(index+1)}</b>:<span className="gs-number">N° <span/></span>}</figcaption>
      </figure>
    })}</div>
  </>
}
