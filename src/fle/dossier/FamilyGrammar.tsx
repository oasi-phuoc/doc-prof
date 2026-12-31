import { portrait } from '../vocabulaire/famille'
import { guestImage, scenes } from '../vocabulaire/famille-cartes'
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

function Ton() {
  return <>
    <Scene src={scenes.grandparents} alt="Rosa et Jean, les grands-parents de Mila.">
      <p>– Mila, ce sont <b>tes</b> grands-parents ?</p>
      <p>– Oui, ce sont Rosa et Jean.</p>
      <p>Ils sont mariés depuis 50 ans.</p>
    </Scene>
    <Forms head={['Je parle à Mila', 'Mila répond']} rows={[
      [<><b>Ton</b> frère est en couple ?</>, 'Oui, avec Ana.'],
      [<><b>Ta</b> sœur est mariée ?</>, 'Non, elle est célibataire.'],
      [<><b>Tes</b> parents sont mariés ?</>, 'Non, ils sont divorcés.'],
    ]}/>
    <Change title="Je parle de ta famille" rule="Je dis « tu » à un ami. Je lui pose des questions sur sa famille." rows={[
      ['un mari', <>Comment va <b>ton</b> mari ?</>],
      ['une femme', <>Comment va <b>ta</b> femme ?</>],
      ['des enfants', <>Comment vont <b>tes</b> enfants ?</>],
    ]}/>
    <Remember>Je demande « C’est <b>ton</b> frère ? » Tu réponds « C’est mon frère. »<br/>
      Je dis <b>ton</b> au masculin, <b>ta</b> au féminin et <b>tes</b> au pluriel.</Remember>
  </>
}

function Son() {
  return <>
    <Scene src={scenes.parents} alt="Nina et Marc, les parents de Mila.">
      <p>Voici Nina et Marc, les parents de Mila.</p>
      <p>Ils sont divorcés.</p>
      <p>Mila voit souvent <b>ses</b> parents.</p>
    </Scene>
    <Forms head={['Le lien de famille', 'Je présente la personne']} rows={[
      ['le mari de Rosa', <>C’est <b>son</b> mari.</>],
      ['la femme de Jean', <>C’est <b>sa</b> femme.</>],
      ['les enfants de Nina', <>Ce sont <b>ses</b> enfants.</>],
    ]}/>
    <Change title="Je parle de lui ou d’elle" rule="Mila et Léo ont la même mère. Le mot « mère » est féminin." rows={[
      ['la mère de Mila', <>Mila appelle <b>sa</b> mère.</>],
      ['la mère de Léo', <>Léo appelle <b>sa</b> mère.</>],
    ]}/>
    <Remember>Pour choisir <b>son</b>, <b>sa</b> ou <b>ses</b>, je regarde le nom qui suit.<br/>
      Mila présente <b>son</b> père. Léo présente aussi <b>son</b> père.</Remember>
  </>
}

function Situation() {
  return <>
    <Scene src={scenes.couple} alt="Léo et Ana sourient.">
      <p>– Léo, tu <b>es</b> marié ?</p>
      <p>– Non, je ne <b>suis</b> pas marié.</p>
      <p>Je <b>suis</b> en couple avec Ana.</p>
    </Scene>
    <Forms head={['La personne', 'Sa situation']} rows={[
      ['Moi', <>Je <b>suis</b> célibataire.</>],
      ['Toi', <>Tu <b>es</b> en couple ?</>],
      ['Mila', <>Elle <b>est</b> fiancée.</>],
      ['Marc', <>Il <b>est</b> divorcé.</>],
      ['Ana et moi', <>Nous <b>sommes</b> en couple.</>],
      ['Je parle à Rosa et Jean', <>Vous <b>êtes</b> mariés ?</>],
      ['Je parle de Rosa et Jean', <>Ils <b>sont</b> mariés.</>],
    ]}/>
    <Remember>Je dis ma situation après le verbe <b>être</b>.<br/>
      Je peux être en couple sans être marié.<br/>
      Sur un formulaire, je demande à la personne quelle case cocher.</Remember>
  </>
}

function Feminin() {
  return <>
    <Scene src={scenes.engagement} alt="Mila montre sa bague de fiançailles.">
      <p>– Mila, tu vas te marier ?</p>
      <p>– Oui, je suis fiancé<b>e</b> !</p>
      <p>On se marie en juin.</p>
    </Scene>
    <Forms head={['Au masculin', 'Au féminin']} rows={[
      ['Il est fiancé.', <>Elle est fiancé<b>e</b>.</>],
      ['Il est marié.', <>Elle est marié<b>e</b>.</>],
      ['Il est séparé.', <>Elle est séparé<b>e</b>.</>],
      ['Il est divorcé.', <>Elle est divorcé<b>e</b>.</>],
    ]}/>
    <Change title="Quand le mot reste le même" rule="« Célibataire » finit déjà par e. « En couple » reste aussi identique." rows={[
      ['Il est célibataire.', <>Elle est <b>célibataire</b>.</>],
      ['Il est en couple.', <>Elle est <b>en couple</b>.</>],
    ]}/>
    <Remember>Pour ces mots en <b>é</b>, j’ajoute un <b>e</b> au féminin.<br/>
      J’écris « mari<b>é</b> » ou « mari<b>ée</b> ». J’entends le même son.</Remember>
  </>
}

function Pluriel() {
  return <>
    <Scene src={scenes.grandparents} alt="Rosa et Jean sourient sur la photo.">
      <p>Jean est marié. Rosa est mariée.</p>
      <p>Ils <b>sont</b> marié<b>s</b> depuis 50 ans.</p>
    </Scene>
    <Forms head={['Une personne', 'Plusieurs personnes']} rows={[
      ['Il est marié.', <>Ils <b>sont</b> marié<b>s</b>.</>],
      ['Elle est mariée.', <>Elles <b>sont</b> mariée<b>s</b>.</>],
      ['Elle est célibataire.', <>Elles <b>sont</b> célibataire<b>s</b>.</>],
      ['Il est en couple.', <>Ils <b>sont</b> en couple.</>],
    ]}/>
    <Change title="Ils ou elles ?" rule="Pour deux femmes, je dis « elles ». Pour un homme et une femme, je dis « ils »." rows={[
      ['Nina et Léa', <>Elles sont divorcé<b>es</b>.</>],
      ['Nina et Marc', <>Ils sont divorcé<b>s</b>.</>],
    ]}/>
    <Remember>Avec « ils » et « elles », j’écris <b>sont</b> et j’ajoute un <b>s</b> à l’adjectif.<br/>
      « En couple » ne change pas. Ils <b>sont</b> en couple.</Remember>
  </>
}

function Notre() {
  return <>
    <Scene src={guestImage('twins')} alt="Les frères jumeaux Adam et Sami.">
      <p>Nous sommes Adam et Sami.</p>
      <p>Dimanche, nous allons chez <b>notre</b> tante.</p>
      <p><b>Nos</b> cousins viennent aussi.</p>
    </Scene>
    <Forms head={['Adam parle seul', 'Adam et Sami parlent']} rows={[
      ['mon oncle', <><b>notre</b> oncle</>],
      ['ma tante', <><b>notre</b> tante</>],
      ['mes cousins', <><b>nos</b> cousins</>],
    ]}/>
    <Change title="Nous parlons de notre famille" rule="Nous sommes deux à parler. Combien de personnes présentons-nous ?" rows={[
      ['une cousine', <>Voici <b>notre</b> cousine.</>],
      ['deux cousines', <>Voici <b>nos</b> cousines.</>],
    ]}/>
    <Remember>Au singulier, je dis <b>notre</b> grand-père et <b>notre</b> grand-mère.<br/>
      Au pluriel, je dis <b>nos</b> grands-parents.</Remember>
  </>
}

function Votre() {
  return <>
    <Scene src={portrait('mila')} alt="Une photo de Mila, la petite-fille de Rosa.">
      <p>– Madame, c’est <b>votre</b> petite-fille ?</p>
      <p>– Oui, c’est Mila.</p>
      <p>– <b>Vos</b> petits-enfants habitent ici ?</p>
    </Scene>
    <Forms head={['Je dis « tu »', 'Je dis « vous »']} rows={[
      ['ton oncle', <><b>votre</b> oncle</>],
      ['ta tante', <><b>votre</b> tante</>],
      ['tes cousins', <><b>vos</b> cousins</>],
    ]}/>
    <Change title="À qui est-ce que je parle ?" rule="Je peux dire « vous » à une personne ou à plusieurs." rows={[
      ['Je parle à Rosa', <>Comment va <b>votre</b> nièce ?</>],
      ['Je parle à Rosa et Jean', <>Comment va <b>votre</b> nièce ?</>],
    ]}/>
    <Remember>Au singulier, je dis <b>votre</b> neveu ou <b>votre</b> nièce.<br/>
      Au pluriel, je dis <b>vos</b> neveux ou <b>vos</b> nièces.</Remember>
  </>
}

function Leur() {
  return <>
    <Scene src={guestImage('cousins')} alt="Eva et Ali, les enfants d’Emma et de Paul.">
      <p>Voici Eva et Ali.</p>
      <p>Nina est <b>leur</b> tante.</p>
      <p>Mila et Inès sont <b>leurs</b> cousines.</p>
    </Scene>
    <Forms head={['Je parle d’Eva', 'Je parle d’Eva et d’Ali']} rows={[
      ['son grand-père', <><b>leur</b> grand-père</>],
      ['sa tante', <><b>leur</b> tante</>],
      ['ses cousins', <><b>leurs</b> cousins</>],
    ]}/>
    <Change title="Quand écrire un s ?" rule="Je regarde le nom après « leur »." rows={[
      ['une cousine', <>Ils voient <b>leur</b> cousine.</>],
      ['deux cousines', <>Ils voient <b>leurs</b> cousines.</>],
    ]}/>
    <Remember>« Leur » et « leurs » ont le même son.<br/>
      J’écris <b>leur</b> au singulier et <b>leurs</b> au pluriel.</Remember>
  </>
}

function Lien() {
  return <>
    <Scene src={guestImage('emma')} alt="Emma, la tante de Mila.">
      <p>– Qui est Emma pour Mila ?</p>
      <p>– C’est la tante <b>de</b> Mila.</p>
      <p>Mila est la nièce <b>d’</b>Emma.</p>
    </Scene>
    <Forms head={['La question', 'Le lien de famille']} rows={[
      ['La sœur de qui ?', <>Emma est la sœur <b>de</b> Nina.</>],
      ['La mère de qui ?', <>Emma est la mère <b>d’</b>Eva.</>],
      ['Le fils de qui ?', <>Ali est le fils <b>d’</b>Emma.</>],
      ['La cousine de qui ?', <>Eva est la cousine <b>de</b> Mila.</>],
    ]}/>
    <Change title="Devant un prénom" rule="Devant une voyelle, « de » devient « d’ »." rows={[
      ['le père de Mila', <>le père <b>d’</b>Ali</>],
      ['la mère de Léo', <>la mère <b>d’</b>Inès</>],
    ]}/>
    <Remember>Je dis le lien, puis <b>de</b> ou <b>d’</b>, puis le prénom.<br/>
      Nina est la tante <b>d’</b>Ali. Ali est le neveu <b>de</b> Nina.</Remember>
  </>
}

function Voyelle() {
  return <>
    <Scene src={guestImage('ana')} alt="Ana, une amie de Mila.">
      <p>– Mila, qui est Ana ?</p>
      <p>– C’est <b>mon</b> amie.</p>
      <p>« Amie » est un mot féminin.</p>
    </Scene>
    <Forms head={['Devant une consonne', 'Devant une voyelle']} rows={[
      [<><b>ma</b> cousine</>, <><b>mon</b> amie</>],
      [<><b>ta</b> cousine</>, <><b>ton</b> amie</>],
      [<><b>sa</b> cousine</>, <><b>son</b> amie</>],
    ]}/>
    <Change title="Je regarde le mot juste après" rule="« Amie » commence par a. « Meilleure » commence par m." rows={[
      ['une amie', <><b>mon</b> amie</>],
      ['une meilleure amie', <><b>ma</b> meilleure amie</>],
    ]}/>
    <Remember>Devant une voyelle ou un h muet, je dis <b>mon</b>, <b>ton</b> ou <b>son</b>.<br/>
      Je raconte <b>mon</b> histoire. Au pluriel, je raconte <b>mes</b> histoires.</Remember>
  </>
}

function Presentation() {
  return <>
    <Scene src="/lib/images/grammaire/fle/a1-l02-1-decouverte" alt="Noé montre la photo de sa sœur Lina et de son frère Luc.">
      <p>– Noé, qui sont ces deux jeunes ?</p>
      <p>– <b>Ce sont</b> Lina et Luc.</p>
      <p>Lina, <b>c’est</b> ma sœur. Luc, <b>c’est</b> mon frère.</p>
    </Scene>
    <Forms head={['Une personne', 'Plusieurs personnes']} rows={[
      [<><b>C’est</b> mon oncle.</>, <><b>Ce sont</b> mes oncles.</>],
      [<><b>C’est</b> ma tante.</>, <><b>Ce sont</b> mes tantes.</>],
      [<><b>C’est</b> ma cousine.</>, <><b>Ce sont</b> mes cousines.</>],
    ]}/>
    <Change title="Je présente les personnes par leur prénom" rule="Avec deux prénoms, je dis « ce sont »." rows={[
      ['Qui est ce garçon ?', <><b>C’est</b> Ali.</>],
      ['Qui sont ces jeunes ?', <><b>Ce sont</b> Eva et Ali.</>],
    ]}/>
    <Remember>Je dis <b>c’est</b> pour une personne et <b>ce sont</b> pour plusieurs.<br/>
      <b>C’est</b> mon cousin. <b>Ce sont</b> mes cousins.</Remember>
  </>
}

const lessons = {
  mon: Mon, ton: Ton, son: Son,
  situation: Situation, feminin: Feminin, pluriel: Pluriel,
  notre: Notre, votre: Votre, leur: Leur,
  lien: Lien, voyelle: Voyelle, presentation: Presentation,
}

export function FamilyGrammar({notion,title}:{notion:Notion,title:string}) {
  const Lesson = lessons[notion]
  return <div className="fg-lesson" data-page="1" data-notion={notion}>
    <h2>{title}</h2>
    <Lesson/>
  </div>
}
