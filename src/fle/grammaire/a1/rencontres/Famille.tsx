import { Scene, Change, Forms, Remember } from '../../../dossier/TheorySections'
import { scenes, guestImage } from '../../../vocabulaire/famille-cartes'
import { leconsFamille } from './menu'

export function FicheFamille({unit}:{unit:string}){
  return <div className="fg-lesson" data-notion={unit==='etatCivil'?'situation':'prepositions'}>
    <h2>{leconsFamille[unit]}</h2>
    {unit==='etatCivil'?<>
      <Scene src={scenes.couple} alt="Léo et Ana sourient.">
        <p>– Léo, tu es marié ?</p>
        <p>– Non, je suis <b>en couple avec</b> Ana.</p>
        <p>– Vous êtes fiancés ?</p><p>– Oui, nous sommes <b>fiancés</b>.</p>
      </Scene>
      <Forms head={['Une personne','Les deux personnes']} rows={[
        [<>Paul est fiancé <b>à</b> Nina.</>, 'Ils sont fiancés.'],
        [<>Nina est mariée <b>à</b> Paul.</>,'Ils sont mariés.'],
        [<>Léa est séparée <b>de</b> Jean.</>,'Ils sont séparés.'],
        [<>Mia est en couple <b>avec</b> Luc.</>,'Ils sont en couple.'],
      ]}/>
      <Change title="Je change de personne" rule="Je garde le verbe être. J’accorde le mot avec le sujet." rows={[
        ['Il est divorcé.',<>Elle est divorcé<b>e</b>.</>],
        ['Elle est séparée.',<>Elles sont séparée<b>s</b>.</>],
        ['Je suis célibataire.',<>Nous sommes célibataire<b>s</b>.</>],
      ]}/>
      <Remember>Je dis « marié à » ou « marié avec ». Le groupe « en couple » ne change pas.<br/>
        Je demande la situation de la personne. Je ne peux pas la deviner sur une photo.</Remember>
    </>:<>
      <Scene src={guestImage('emma')} alt="Emma, la tante de Mila.">
        <p>Emma est la tante <b>de</b> Mila.</p>
        <p>Mila est la nièce <b>d’</b>Emma.</p>
        <p>Paul est l’oncle <b>de</b> Mila.</p>
      </Scene>
      <Forms head={['Un sens','L’autre sens']} rows={[
        ['Nina est la mère de Léo.','Léo est le fils de Nina.'],
        ['Léo est le frère de Mila.','Mila est la sœur de Léo.'],
        ['Jean est le grand-père de Mila.','Mila est la petite-fille de Jean.'],
        ['Paul est l’oncle de Léo.','Léo est le neveu de Paul.'],
      ]}/>
      <Change title="Dans la belle-famille" rule="Lina est mariée à Jo. Eva est la mère de Jo." rows={[
        ['Lina est la femme de Jo.','Lina est la belle-fille d’Eva.'],
        ['Eva est la mère de Jo.','Eva est la belle-mère de Lina.'],
      ]}/>
      <Remember>J’écris <b>de</b> devant une consonne et <b>d’</b> devant une voyelle.<br/>
        Le lien change quand je change de point de vue.</Remember>
    </>}
  </div>
}
