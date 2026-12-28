import { listeningSet } from './salutations-bank'
import { Ecoute } from './dossier/Ecoute'

export function GreetingListening({seed,correction}:{seed?:number,correction:boolean}) {
  const {clips,pictures}=listeningSet(seed)
  return <>
    <p><b>Écoutez</b> les quatre dialogues deux fois.</p>
    <p><b>Écrivez</b> le numéro du dialogue sous chaque image.<br/>Deux images restent sans numéro.</p>
    <div className="gs-listen">{clips.map((clip,i)=><figure key={clip.src}>
      <Ecoute src={clip.src} label={'Dialogue '+(i+1)}/>
      <figcaption>Dialogue {i+1}</figcaption>
    </figure>)}</div>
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
