import { scenes } from '../vocabulaire/famille-cartes'
import { Change, Forms, Remember, Scene } from './TheorySections'
import type { Notion } from './notions'

function Mon() {
  return <>
    <Scene src={scenes.siblings} alt="Mila entre sa sœur Inès et son frère Léo.">
      <p>Je m’appelle Mila.</p>
      <p>Voici <b>ma</b> sœur Inès et <b>mon</b> frère Léo.</p>
      <p>C’est <b>ma</b> famille.</p>
    </Scene>
    <Forms head={['Le nom', 'Je parle de ma famille']} rows={[
      ['un frère (masculin)', <>C’est <b>mon</b> frère.</>],
      ['une sœur (féminin)', <>C’est <b>ma</b> sœur.</>],
      ['des parents (pluriel)', <>Ce sont <b>mes</b> parents.</>],
    ]}/>
    <Change title="Une personne ou plusieurs ?" rule="Au pluriel, je dis « mes » au masculin et au féminin." rows={[
      [<><b>mon</b> grand-père</>, <><b>mes</b> grands-pères</>],
      [<><b>ma</b> grand-mère</>, <><b>mes</b> grands-mères</>],
    ]}/>
    <Remember>Je regarde le nom qui suit. Je dis <b>mon</b> père et <b>ma</b> mère.<br/>
      « Amie » commence par une voyelle. Je dis <b>mon</b> amie.</Remember>
  </>
}

const lessons = { mon: Mon }

export function FamilyGrammar({notion,title}:{notion:Notion,title:string}) {
  const Lesson = lessons[notion]
  return <div className="fg-lesson" data-page="1" data-notion={notion}>
    <h2>{title}</h2>
    <Lesson/>
  </div>
}
