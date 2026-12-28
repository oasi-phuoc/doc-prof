import { Turn } from '../enchante/Dialogue'
import { libelleMot } from './articles'
import { Photo } from './FamilyPicture'
import { Blank, type Answers } from './Blank'

export function KinWords() {
  return <>
    <div className="fv-speaker"><Photo id="mila"/><p>Je suis <b>Mila</b>, la fille de Nina et de Marc.</p></div>
    <div className="fv-duo">
      <figure><Photo id="emma"/><figcaption><b>{libelleMot('la tante')}</b><p>Emma est la sœur de Nina.</p></figcaption></figure>
      <figure><Photo id="paul"/><figcaption><b>{libelleMot('l’oncle')}</b><p>Paul est le mari d’Emma.</p></figcaption></figure>
    </div>
    <div className="fv-example">
      <Photo id="cousins"/>
      <div><h3>{libelleMot('les cousins')}</h3>
        <p>Eva et Ali sont les enfants d’Emma et de Paul.</p>
        <p>Eva est ma <b>cousine</b>.</p>
        <p>Ali est mon <b>cousin</b>.</p>
      </div>
    </div>
    <div className="fv-voice">
      <Photo id="emma"/>
      <div><h3>Emma parle de sa famille.</h3>
        <p>Eva est ma <b>fille</b>. Ali est mon <b>fils</b>.</p>
        <p>Mila est ma <b>nièce</b>. Léo est mon <b>neveu</b>.</p>
        <p>Ce sont les enfants de ma sœur Nina.</p>
      </div>
    </div>
    <p className="fv-help"><b>une fille · un fils</b>　Eva est la fille d’Emma. Ali est le fils d’Emma.</p>
  </>
}

export function CircleWords() {
  return <div className="fv-status">
    <figure><Photo id="ana"/><figcaption><b>{libelleMot('l’amie')}</b><p>Ana est une amie de Mila.</p></figcaption></figure>
    <figure><Photo id="voisins"/><figcaption><b>{libelleMot('les voisins')}</b><p>Ils habitent dans le même immeuble.</p></figcaption></figure>
    <figure><Photo id="twins"/><figcaption><b>{libelleMot('les jumeaux')}</b><p>Adam et Sami sont deux frères nés le même jour.</p></figcaption></figure>
    <figure><Photo id="enfant"/><figcaption><b>{libelleMot('l’enfant')}</b><p>Tom a sept ans.</p></figcaption></figure>
    <figure><Photo id="maries"/><figcaption><b>{libelleMot('les mariés')}</b><p>Le jour de leur mariage, ils font une photo.</p></figcaption></figure>
    <figure><div className="fv-portrait"><Photo id="mila"/></div><figcaption><b>{libelleMot('le portrait')}</b><p>Sur cette image, on voit le visage de Mila.</p></figcaption></figure>
  </div>
}

export function LooksWords() {
  return <>
    <div className="fv-voice">
      <Photo id="nina"/>
      <div><h3>un visage · des yeux</h3>
        <p>Nina a le visage ovale.</p><p>Elle a les yeux marron.</p><p>Elle a les cheveux lisses.</p>
      </div>
    </div>
    <div className="fv-status">
      <figure><Photo id="ines"/><figcaption><b>{libelleMot('les cheveux longs')}</b><p>Inès a les cheveux longs et bouclés.</p></figcaption></figure>
      <figure><Photo id="leo"/><figcaption><b>{libelleMot('les cheveux courts')}</b><p>Léo a les cheveux courts et bouclés.</p></figcaption></figure>
      <figure><Photo id="ana"/><figcaption><b>{libelleMot('les cheveux raides')}</b><p>Ana a les cheveux noirs et raides.</p></figcaption></figure>
      <figure><Photo id="rosa"/><figcaption><b>{libelleMot('les cheveux gris')}</b><p>Rosa a les cheveux gris et ondulés.</p></figcaption></figure>
    </div>
    <section className="fv-help"><b>un œil · deux yeux</b><p>Nina a les yeux marron. Paul aussi.</p></section>
  </>
}

export function LifeWords() {
  return <>
    <div className="fv-duo">
      <figure><Photo id="paul"/><figcaption><b>{libelleMot('le mari')}</b><p>Paul est le mari d’Emma.</p></figcaption></figure>
      <figure><Photo id="emma"/><figcaption><b>{libelleMot('la femme')}</b><p>Emma est la femme de Paul.</p></figcaption></figure>
    </div>
    <div className="fv-voice"><Photo id="ana"/>
      <div><h3>un compagnon · une compagne</h3><p>« Léo est mon compagnon. Je suis sa compagne. Nous vivons ensemble. »</p></div>
    </div>
    <section className="fv-list"><h3>Les enfants</h3>
      <p>Emma et Paul <b>ont deux enfants</b>, une fille et un fils.</p>
      <p>Ana et Léo <b>n’ont pas d’enfants</b>.</p>
    </section>
    <section className="fv-list">
      <h3>D’autres situations</h3>
      <p><b>séparé · séparée</b><br/>« Nous ne sommes plus ensemble. Je suis séparée. »</p>
      <p><b>veuf · veuve</b><br/>« Ma femme est décédée. Je suis veuf. »<br/>« Mon mari est décédé. Je suis veuve. »</p>
    </section>
  </>
}

export function KinSheet({ correction }: Answers) {
  return <>
    <div className="fv-example"><Photo id="cousins"/>
      <div><h3>Eva et Ali</h3><p>Leur mère s’appelle Emma. Leur père s’appelle Paul. Emma est la sœur de Nina, la mère de Mila.</p></div>
    </div>
    <div className="fv-voice"><Photo id="mila"/>
      <div><h3>Mila présente Eva et Ali.</h3><p>« Voici ma <b>cousine</b> Eva et mon <b>cousin</b> Ali. »</p></div>
    </div>
    <div className="fv-voice"><Photo id="emma"/>
      <div><h3>Emma présente Eva et Ali.</h3><p>« Voici ma <b>fille</b> Eva et mon <b>fils</b> Ali. »</p></div>
    </div>
    <section className="fv-list">
      <h3>Maintenant, c’est Nina qui parle.</h3>
      <p>Complétez avec « nièce », « neveu » et « sœur ».</p>
      <p>Emma est ma <Blank answer="sœur" correction={correction}/>.</p>
      <p>Eva est ma <Blank answer="nièce" correction={correction}/>.</p>
      <p>Ali est mon <Blank answer="neveu" correction={correction}/>.</p>
    </section>
  </>
}

export function AskSheet({ correction }: Answers) {
  return <>
    <div className="fv-example">
      <Photo id="leo"/><div><h3>À la fête de quartier</h3>
        <Turn>Mila, qui est ce jeune homme ?</Turn>
        <Turn>C’est mon frère. Il s’appelle Léo.</Turn>
        <Turn>Il est marié ?</Turn><Turn>Non, il est en couple avec Ana.</Turn>
      </div>
    </div>
    <section className="fv-list">
      <h3>Pour poser une question</h3>
      <p><b>C’est qui ?</b>　C’est mon oncle.</p>
      <p><b>Comment il s’appelle ?</b>　Il s’appelle Paul.</p>
      <p><b>Il a des enfants ?</b>　Oui, il a une fille et un fils.</p>
    </section>
    <section className="fv-list">
      <h3>Complétez les questions avec « qui », « comment » ou « combien ».</h3>
      <p>C’est <Blank answer="qui" correction={correction}/> ?　C’est ma tante.</p>
      <p>Elle s’appelle <Blank answer="comment" correction={correction}/> ?　Emma.</p>
      <p>Elle a <Blank answer="combien" correction={correction}/> d’enfants ?　Deux.</p>
    </section>
    <section><h3>À deux</h3><p>Jouez la scène avec un autre personnage. Vous pouvez inventer une famille.</p></section>
  </>
}

export function KinLinks({ correction }: Answers) {
  const lines = [
    ['Mila', 'Emma est ma', 'tante'], ['Emma', 'Mila est ma', 'nièce'],
    ['Eva', 'Mila est ma', 'cousine'], ['Nina', 'Ali est mon', 'neveu'],
    ['Emma', 'Ali est mon', 'fils'], ['Mila', 'Paul est mon', 'oncle'],
    ['Paul', 'Eva est ma', 'fille'], ['Ali', 'Léo est mon', 'cousin'],
  ]
  return <>
    <p>Lisez le message de Mila. Ensuite, regardez qui parle à chaque ligne.</p>
    <div className="fv-voice"><Photo id="mila"/>
      <p>« Léo est mon frère. Notre mère Nina a une sœur, Emma. Emma et son mari Paul ont deux enfants, Eva et Ali. »</p>
    </div>
    <h3>Complétez chaque phrase. Utilisez chaque mot une fois.</h3>
    <div className="fv-help">fille · neveu · cousin · tante · fils · nièce · oncle · cousine</div>
    <div className="fv-list">{lines.map(([name, text, answer], i) =>
      <p key={i} className="fv-quote"><b>{i+1}. {name}</b><span>« {text} <Blank answer={answer} correction={correction}/>. »</span></p>)}</div>
  </>
}

export function CircleClues({ correction }: Answers) {
  const guests = ['voisins', 'ana', 'twins', 'maries', 'enfant', 'cousins'] as const
  const clues = [
    ['Ce sont les enfants d’Emma et de Paul.', 'F'],
    ['Tom joue avec un ballon. C’est le seul enfant du groupe.', 'E'],
    ['Les mariés posent le jour de leur mariage.', 'D'],
    ['Ana, une amie de Mila, a les cheveux raides.', 'B'],
    ['Les voisins discutent devant leurs portes.', 'A'],
    ['Les deux frères sont nés le même jour.', 'C'],
  ]
  return <>
    <p>Lisez les phrases. Écrivez la lettre de chaque portrait.</p>
    <div className="fv-lineup">{guests.map((id, i) =>
      <figure key={id}><Photo id={id}/><figcaption>{'ABCDEF'[i]}</figcaption></figure>)}</div>
    <div className="fv-list">{clues.map(([text, answer], i) =>
      <p key={i} className="fv-match"><b>{i+1}.</b><span>{text}</span><Blank answer={answer} correction={correction}/></p>)}</div>
  </>
}

export function LifeClues({ correction }: Answers) {
  const cases = [
    ['Ana', 'Je vis avec Léo. Nous ne sommes pas mariés.', 'compagne', 'la', 'de Léo'],
    ['Emma', 'Paul et moi, nous sommes mariés.', 'femme', 'la', 'de Paul'],
    ['Paul', 'Avec Emma, nous avons une fille et un fils.', 'père', 'le', 'de deux enfants'],
  ] as const
  return <>
    <p>Lisez les trois messages. Complétez avec « femme », « compagne » ou « père ».</p>
    {cases.map(([name, text, answer, article, end], i) =>
      <div className="fv-voice" key={name}>
        <Photo id={(['ana', 'emma', 'paul'] as const)[i]}/>
        <div><p><b>{name}</b>　« {text} »</p><p>{name} est {article} <Blank answer={answer} correction={correction}/> {end}.</p></div>
      </div>)}
    <section className="fv-list"><h3>Quel mot correspond à chaque message ?</h3>
      <p>Choisissez entre « veuve », « séparé », « veuf » et « divorcée ».</p>
      {[
        ['Noëlle', 'Mon mari est décédé.', 'veuve'],
        ['Luis', 'Nous ne sommes plus ensemble. Le divorce est prévu en juin.', 'séparé'],
        ['Mona', 'Nous avons divorcé hier.', 'divorcée'],
        ['Yves', 'Ma femme est décédée.', 'veuf'],
      ].map(([name, text, answer]) => <p key={name}><b>{name}</b>　« {text} »<br/>Je suis <Blank answer={answer} correction={correction}/>.</p>)}
    </section>
  </>
}
