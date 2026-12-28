import { Choices } from '../grammaire/Choices'
import { Turn } from '../enchante/Dialogue'
import { libelleMot } from './articles'
import { classList, objectPath } from './identite'
import { Blank, type Answers } from './Blank'

function Lines({ rows, correction }: Answers & { rows: string[][] }) {
  return <div className="iv-practice">{rows.map(([label,answer],i) => <p key={i}>
    <span>{label}</span><Blank correction={correction} answer={answer}/>
  </p>)}</div>
}

function Profile({ index }: { index: number }) {
  const person = classList[index]
  return <div className="iv-intro"><img src={person.picture} alt={person.first}/>
    <div><h3>{person.first} {person.last}</h3><p>{person.age} ans　·　{libelleMot(person.job)}</p>
      <p>{person.country}　·　{person.nationality}</p><p>Langue parlée　{person.language}</p>
    </div>
  </div>
}

export function SpellSheet({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={objectPath('badge')} alt=""/>
      <div><h3>À l’accueil du cours</h3>
        <Turn>Votre prénom, s’il vous plaît ?</Turn><Turn>Noé.</Turn><Turn>Vous pouvez épeler ?</Turn><Turn>N, O, E accent aigu.</Turn></div></div>
    <section className="iv-list"><h3>Du prénom aux lettres</h3>
      <p><b>Sara</b>　S · A · R · A　　Sans H à la fin.</p>
      <p><b>Lina</b>　L · I · N · A　　Avec un N.</p>
      <p><b>Alex</b>　A · L · E · X　　Avec un X à la fin.</p></section>
    <h3>Écrivez les lettres une par une.</h3>
    <Lines correction={correction} rows={classList.slice(3).map(p=>[p.first,[...p.first.toUpperCase()].join(' · ')])}/>
    <section><h3>À deux</h3><p>Épelez un prénom de votre choix. Votre partenaire l’écrit. Comparez les deux prénoms.</p></section>
  </>
}

export function PhoneSheet({ correction }: Answers) {
  return <>
    <Profile index={2}/>
    <section><h3>Quel âge avez-vous ?</h3><p>« J’ai vingt-huit ans. »　28 = 20 + 8</p></section>
    <div className="iv-intro"><img src={objectPath('telephone')} alt=""/>
      <div><h3>Quel est votre numéro ?</h3><p>« 079 000 12 34. »</p>
        <p>Je lis les premiers chiffres un à un. Je dis les deux derniers groupes par deux.</p></div></div>
    <h3>Écrivez les nombres en chiffres.</h3>
    <Lines correction={correction} rows={[['vingt-huit','28'],['quarante et un','41'],['zéro sept neuf','079'],['douze · trente-quatre','12 34']]}/>
    <p className="iv-note">Un numéro peut commencer par zéro. Il faut l’écrire aussi.</p>
  </>
}

export function RegisterSheet({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={objectPath('formulaire')} alt=""/>
      <div><h3>Prénom ou nom de famille ?</h3><p>« Je m’appelle Sara Ali. Mon prénom est Sara. Mon nom de famille est Ali. »</p></div></div>
    <div className="iv-lines">
      <p><b>NOM</b><span>ALI</span></p><p><b>Prénom</b><span>Sara</span></p>
      <p><b>Profession</b><span>couturière</span></p><p><b>Ville du cours</b><span>Sion</span></p>
    </div>
    <h3>À vous de remplir le formulaire de Sami.</h3>
    <p>« Bonjour, je m’appelle Sami Mansour. Je suis boulanger. Je suis le cours de français à Lausanne. »</p>
    <Lines correction={correction} rows={[['NOM','MANSOUR'],['Prénom','Sami'],['Profession','boulanger'],['Ville du cours','Lausanne']]}/>
  </>
}

export function OriginSheet({ correction }: Answers) {
  return <>
    <Profile index={3}/>
    <section className="iv-list"><h3>Trois questions différentes</h3>
      <p><b>D’où venez-vous ?</b>　Je viens de Tunisie.</p>
      <p><b>Quelle est votre nationalité ?</b>　Je suis tunisien.</p>
      <p><b>Quelle langue parlez-vous ?</b>　Je parle arabe.</p></section>
    <h3>Maintenant, répondez à la place de Mila.</h3>
    <Profile index={4}/>
    <Lines correction={correction} rows={[['Je viens','d’Autriche.'],['Je suis','autrichienne.'],['Je parle','allemand.']]}/>
  </>
}

export function JobSheet({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={classList[5].picture} alt="Alex au jardin"/>
      <div><h3>Quel est votre métier ?</h3><p>« Je suis jardinier. Je plante des fleurs. »</p></div></div>
    <section><h3>Deux façons de nommer le métier</h3>
      <div className="iv-table">
        <p><b>L’activité</b><b>Il est…</b><b>Elle est…</b></p>
        {classList.map(p => <p key={p.id}>
          <span>{p.verb}</span><span>{p.masculine}</span><span>{p.feminine}</span>
        </p>)}
      </div></section>
    <h3>Complétez avec le métier.</h3>
    <Lines correction={correction} rows={[['Sara coud. Elle est','couturière.'],['Sami fait du pain. Il est','boulanger.'],['Mila soigne. Elle est','infirmière.']]}/>
  </>
}

export function BadgeQuiz({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={objectPath('badge')} alt=""/>
      <div><h3>Les badges sont prêts.</h3>
        <p>Il y a une erreur sur chaque badge. Lisez les lettres, puis écrivez le prénom correct.</p></div></div>
    <div className="iv-table">
      <p><b>Badge</b><b>Lettres</b><b>Correction</b></p>
      {['Sarah','Noel','Lila','Samy','Mia','Axel'].map((error,i) => <p key={error}><span>{error}</span>
        <span>{[...classList[i].first.toUpperCase()].join(' · ')}</span>
        <Blank correction={correction} answer={classList[i].first}/></p>)}
    </div>
    <h3>Écrivez le nom de famille en majuscules.</h3>
    <Lines correction={correction} rows={[['Sara Ali','ALI'],['Lina Dias','DIAS'],['Noé Rey','REY']]}/>
  </>
}

export function DigitQuiz({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={objectPath('telephone')} alt=""/>
      <div><h3>Le secrétariat du cours</h3><p>Trois personnes donnent un numéro fictif. Écrivez chaque numéro en chiffres.</p></div></div>
    {[
      ['Sara','zéro sept neuf · zéro zéro zéro · vingt et un · quarante-six','079 000 21 46'],
      ['Sami','zéro sept huit · zéro zéro zéro · septante-deux · quinze','078 000 72 15'],
      ['Alex','zéro sept six · zéro zéro zéro · huitante-quatre · nonante-trois','076 000 84 93'],
    ].map(([name, spoken, digits]) => <section key={name}><h3>{name}</h3><p>« {spoken} »</p>
      <Lines correction={correction} rows={[['Numéro', digits]]}/></section>)}
    <h3>Écrivez ces deux nombres en lettres.</h3>
    <Lines correction={correction} rows={[['21','vingt et un'],['93','nonante-trois']]}/>
  </>
}

export function RegistrationQuiz({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={classList[2].picture} alt="Lina au travail"/>
      <p>« Je suis Lina Dias. J’ai 28 ans. Je suis vendeuse. Je viens du Portugal. Je parle portugais. J’habite rue des Lilas 8, à Martigny. Le code postal est 1920. »</p></div>
    <h3>Inscrivez Lina au cours de français. Utilisez le message.</h3>
    <Lines correction={correction} rows={[
      ['Nom de famille','Dias'],['Prénom','Lina'],['Âge','28 ans'],['Profession','vendeuse'],['Pays d’origine','Portugal'],
      ['Langue parlée','portugais'],['Rue et numéro','Rue des Lilas 8'],['Code postal','1920'],['Localité','Martigny'],
    ]}/>
  </>
}

export function DocumentQuiz({ correction }: Answers) {
  const cards = [
    ['enveloppe','l’enveloppe'], ['dossier','le dossier'], ['badge','le badge'],
    ['stylo','le stylo'], ['passeport','le passeport'], ['formulaire','le formulaire'],
  ]
  return <>
    <p>Nommez les six objets. Utilisez chaque mot une fois et gardez son article.</p>
    <p className="iv-note">un badge · un formulaire · un dossier · un passeport · une enveloppe · un stylo</p>
    <div className="iv-quiz">{cards.map(([file,label]) => <figure key={file}>
      <img src={objectPath(file)} alt=""/><figcaption><Blank correction={correction} answer={libelleMot(label)}/></figcaption></figure>)}</div>
    <h3>Qu’est-ce que tu utilises ?</h3>
    <Lines correction={correction} rows={[['Pour écrire à la main','un stylo'],['Pour envoyer une lettre','une enveloppe']]}/>
  </>
}

export function CalendarQuiz({ correction }: Answers) {
  return <>
    <div className="iv-intro"><img src={objectPath('calendrier')} alt=""/>
      <div><h3>Les cours de mars 2026</h3><p>Lisez les trois rendez-vous et note les dates en chiffres. Exemple　5 mars 2026 → 05.03.2026</p></div></div>
    <div className="iv-table"><p><b>Ville</b><b>Date</b><b>Heure</b></p>
      <p><span>Sion</span><span>lundi 9 mars</span><span>9 h</span></p>
      <p><span>Sierre</span><span>mardi 10 mars</span><span>14 h</span></p>
      <p><span>Martigny</span><span>jeudi 12 mars</span><span>10 h</span></p>
    </div>
    <Lines correction={correction} rows={[['Martigny','12.03.2026'],['Sion','09.03.2026'],['Sierre','10.03.2026']]}/>
    <h3>Quel jour et à quelle heure ?</h3>
    <Lines correction={correction} rows={[['Sara va à Sion.','lundi à 9 h'],['Noé va à Sierre.','mardi à 14 h'],['Lina va à Martigny.','jeudi à 10 h']]}/>
  </>
}

export function LanguageQuiz({ correction }: Answers) {
  return <>
    <p>Lisez les messages. Pour chaque personne, écrivez les trois informations demandées.</p>
    {[1,3,5].map(i => {
      const p = classList[i]
      return <section key={p.id}>
        <p className="iv-note"><b>{p.first}</b>　« Je parle {p.language}. Je viens {p.from}. Je suis {p.nationality}. »</p>
        <Lines correction={correction} rows={[['Pays',p.country],['Nationalité',p.nationality],['Langue parlée',p.language]]}/>
      </section>
    })}
    <p>Deux personnes d’un même pays peuvent parler des langues différentes.</p>
  </>
}

export function JobQuiz({ correction }: Answers) {
  const order = [4,3,2,5,0,1]
  return <>
    <p>Écrivez la lettre de la scène qui correspond à la phrase. Complétez avec le métier.</p>
    <div className="iv-quiz">{order.map((n,i) => <figure key={n}>
      <img src={classList[n].picture} alt=""/><figcaption><b>{'ABCDEF'[i]}</b></figcaption></figure>)}</div>
    <Choices words={order.map(n => libelleMot(classList[n].job))}/>
    <div className="iv-list">{classList.map((p,i) => <p className="iv-matching" key={p.id}>
      <Blank correction={correction} answer={'ABCDEF'[order.indexOf(i)]}/><span>{p.action}</span>
      <Blank correction={correction} answer={libelleMot(p.job)}/></p>)}</div>
  </>
}

export function IntroduceQuiz({ correction }: Answers) {
  return <>
    <p>Vous présentez un camarade au groupe. Lisez sa fiche.</p>
    <Profile index={5}/>
    <h3>1. Complétez sa présentation.</h3>
    <Lines correction={correction} rows={[
      ['Il s’appelle','Alex Ruiz.'], ['Il a','19 ans.'], ['Il vient','d’Espagne.'],
      ['Il est de nationalité','espagnole.'], ['Il parle','espagnol.'], ['Il travaille comme','jardinier.'],
    ]}/>
    <section><h3>2. À deux, jouez la rencontre.</h3>
      <p>Une personne joue Alex. L’autre demande son prénom, son âge et son métier. Inversez les rôles.</p></section>
    {correction && <p className="iv-note">Exemple possible　– Comment tu t’appelles ? – Alex. – Tu as quel âge ? – J’ai 19 ans. – Quel est ton métier ? – Je suis jardinier.</p>}
  </>
}
