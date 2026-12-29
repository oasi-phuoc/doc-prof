import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { jobPicture } from '../vocabulaire/identite'
import type { ReactNode } from 'react'
import { fleSkills } from '../catalog'
import { FleQuestions } from '../comprehension/QuestionList'
import { bankOf, type Draw } from './bank'
import { nextPerson, registration, spell, spellingScript, type Person, type PilotPage } from './inscription'
import { Dialogue } from './Dialogue'
import './registration.css'

type Props = { person: Person; correction: boolean }
type Content = { children: ReactNode }
const images = '/lib/images/grammaire/fle/a1-l01-'
function Sheet({ part, title, correction, children }: Content & { part: string; title: string; correction?: boolean }) {
  return <article className="fle-activity fle-registration" lang="fr">
    <header><b>{part}</b><b>{correction && 'Corrigé'}</b></header>
    <h2>{title}</h2>
    {children}
  </article>
}

function Step({ title, children }: Content & { title: string }) {
  return <section><h3>{title}</h3>{children}</section>
}

function Line({ value, label }: { value: string | false; label?: string }) {
  return <div className="reg-line">{label && <span>{label}</span>}<strong>{value}</strong></div>
}

function Card({ children }: Content) {
  return <div className="reg-card">{children}</div>
}

function Scene({ src, alt, children }: Content & { src: string; alt: string }) {
  return <figure className="reg-scene"><img src={src} alt={alt}/><figcaption>{children}</figcaption></figure>
}

function Identity({ p }: { p: Person }) {
  return <Card>
    <b>{p.first} {p.last}　·　{p.age} ans　·　{p.job}</b>
    <p>Pays d’origine　{p.country}　　Langue parlée　{p.language}</p>
  </Card>
}

function Choices({ options, answer }: { options: string[]; answer: false | string }) {
  return <div className="reg-options">{options.map(option =>
    <span key={option} className={answer === option ? 'reg-right' : ''}>{answer === option ? '✓ ' : ''}{option}</span>)}</div>
}

export function PilotPageView({ page, person, correction: key }: Props & { page: PilotPage }) {
  // Réserver le dossier d’inscription à la tâche finale.
  const p = nextPerson(person)
  const q = nextPerson(p)
  const r = nextPerson(q)
  switch (page) {
    case 'spelling':
      return <Sheet part="Vocabulaire" title="Je retrouve mon badge" correction={key}>
        <Scene src={images + '2-decouverte.webp'} alt="Une personne donne un badge à une autre.">
          <b>Épeler</b>, c’est dire les lettres une par une.<br/>Léa épelle son prénom.<br/><b>L　É　A</b>
        </Scene>
        <Step title="1. Montrez les lettres de votre prénom.">
          <Card><div className="reg-alphabet">A B C D E F G H I J K L M<br/>N O P Q R S T U V W X Y Z</div>
            <p>É se dit « E accent aigu ».</p></Card>
        </Step>
        <Step title="2. Écoutez. Entourez le bon badge.">
          <Choices options={p.names} answer={key && p.first.toUpperCase()}/>
          {key && <p>{spellingScript(p)}</p>}
        </Step>
        <Step title="3. Recopiez le prénom du badge."><Line value={key && p.first}/></Step>
        <Step title="4. À deux, changez de rôle.">
          <p>Épelez un prénom. Votre partenaire l’écrit.</p>
          <p>Vérifiez les lettres ensemble.</p>
          <Line value={key && 'Par exemple, L É A → Léa.'}/>
        </Step>
      </Sheet>
    case 'ages':
      return <Sheet part="Vocabulaire" title="Je dis mon âge" correction={key}>
        <Card><b>Quel âge avez-vous ?</b><p>J’ai 23 ans.　23 = vingt-trois</p></Card>
        <Step title="1. Lisez les nombres à voix haute.">
          <div className="reg-numbers">{['1　un','2　deux','3　trois','4　quatre','5　cinq','6　six','7　sept','8　huit','9　neuf','10　dix','20　vingt','30　trente','40　quarante','19　dix-neuf','41　quarante et un'].map(n => <span key={n}>{n}</span>)}</div>
        </Step>
        <Step title="2. Écrivez le bon nombre à droite.">
          <Choices options={[r, p, q].map(a => String(a.age))} answer={false}/>
          {[p, q, r].map(a => <Line label={a.words} value={key && String(a.age)} key={a.id}/>)}
        </Step>
        <Step title="3. Vous jouez le rôle de votre choix.">
          <p>{p.first} a {p.age} ans. {q.first} a {q.age} ans.</p>
          <p>Présentez-vous. Dites votre âge. Puis écrivez votre réponse.</p>
          <Line value={key && 'Je m’appelle ' + p.first + '. J’ai ' + p.age + ' ans.'}/>
        </Step>
      </Sheet>
    case 'neighbours':
      return <Sheet part="Vocabulaire" title="Je parle de mon pays" correction={key}>
        <Step title="1. Montrez la Suisse et ses cinq voisins.">
          <CarteSuisse className="reg-map"/>
          {key && <p>France, Allemagne, Italie, Autriche et Liechtenstein.</p>}
        </Step>
        <Step title="2. Regardez la carte. Écrivez le pays.">
          <Line label="À gauche de la Suisse" value={key && 'la France'}/>
          <Line label="En haut, au nord de la Suisse" value={key && 'l’Allemagne'}/>
          <Line label="En bas, au sud de la Suisse" value={key && 'l’Italie'}/>
        </Step>
        <Step title="3. Lisez le message. Complétez la fiche.">
          <Card>« Je m’appelle {p.first}. Je viens {p.from}.<br/>Je suis {p.nationality}. Je parle {p.language}. »</Card>
          <Line label="Nationalité" value={key && p.nationality}/>
          <Line label="Langue parlée" value={key && p.language}/>
          <p>Dans le même pays, on peut parler plusieurs langues.</p>
        </Step>
      </Sheet>
    case 'trades':
      return <Sheet part="Vocabulaire" title="Je reconnais des métiers" correction={key}>
        <Step title="1. Observez les images. Que font ces personnes ?">
          <div className="reg-trades">{[p, q, r].map(a => <figure key={a.id}><img src={jobPicture(a)} alt={'Au travail · ' + a.first}/><figcaption>{a.first}</figcaption></figure>)}</div>
        </Step>
        <Step title="2. Écrivez le métier de chaque personne.">
          <Choices options={[q.job, r.job, p.job]} answer={false}/>
          {[p,q,r].map(a => <Line key={a.id} label={a.first + ' est'} value={key && a.job}/>)}
        </Step>
        <Step title="3. Jouez le rôle de l’une de ces personnes.">
          <Card>« Quel est votre métier ? »　 « Je suis … »</Card>
          <p>Répondez à la question. Votre partenaire montre la bonne image.</p>
          <Line label="Je suis" value={key && p.job + '.'}/>
        </Step>
        <Step title="4. Présentez votre partenaire au groupe.">
          <p>Dites son prénom et son métier.</p>
          <Line value={key && q.first + ' est ' + q.job + '.'}/>
        </Step>
      </Sheet>
    case 'verbs':
      return <Sheet part="Grammaire" title="Je choisis entre être et avoir" correction={key}>
        <div className="reg-columns">
          <Card><b>Être · le métier</b><p>Je <b>suis</b> médecin.</p><p>Tu <b>es</b> médecin.</p><p>Il / Elle <b>est</b> médecin.</p></Card>
          <Card><b>Avoir · l’âge</b><p>J’<b>ai</b> 30 ans.</p><p>Tu <b>as</b> 30 ans.</p><p>Il / Elle <b>a</b> 30 ans.</p></Card>
        </div>
        <Step title="1. Écrivez le verbe qui manque.">
          {[
            ['Je', 'suis', p.job], ['Tu', 'as', q.age + ' ans'], [p.first, 'a', p.age + ' ans'],
            ['Tu', 'es', q.job], [q.first, 'est', q.job], ['J’', 'ai', r.age + ' ans'],
          ].map(([s,v,end], i) => <p key={i} className="reg-cloze">{s}<strong>{key && v}</strong>{end}.</p>)}
        </Step>
        <Step title="2. Corrigez les deux phrases.">
          <p>Je suis {p.age} ans.</p><Line value={key && 'J’ai ' + p.age + ' ans.'}/>
          <p>{q.first} a {q.job}.</p><Line value={key && q.first + ' est ' + q.job + '.'}/>
        </Step>
        <Step title={'3. Présentez ' + r.first + ' en deux phrases.'}>
          <p>{r.job}　·　{r.age} ans</p>
          <Line value={key && r.first + ' est ' + r.job + '. ' + r.first + ' a ' + r.age + ' ans.'}/>
        </Step>
      </Sheet>
    case 'greetings':
      return <Sheet part="Communication" title="Je salue et je réponds" correction={key}>
        <Scene src={images + '1-decouverte.webp'} alt="Deux personnes font connaissance.">
          À l’accueil du cours, je dis <b>vous</b>.<br/>Avec un ami, je peux dire <b>tu</b>.
        </Scene>
        <Step title="1. Entourez la réponse adaptée.">
          <p>À l’accueil　« Bonjour, comment allez-vous ? »</p>
          <Choices options={['Au revoir !', 'Très bien, merci. Et vous ?']} answer={key && 'Très bien, merci. Et vous ?'}/>
          <p>Un ami　« Salut ! Ça va ? »</p>
          <Choices options={['Oui, et toi ?', 'Bonne nuit !']} answer={key && 'Oui, et toi ?'}/>
        </Step>
        <Step title="2. Numérotez les phrases de 1 à 4.">
          {[
            [3, 'Merci. Voici votre badge.'], [1, 'Bonjour. Quel est votre prénom ?'],
            [4, 'Merci pour le badge. Au revoir !'], [2, 'Bonjour, je m’appelle ' + p.first + '.'],
          ].map(([n, text]) => <p key={n} className="reg-order"><strong>{key && n}</strong>{text}</p>)}
        </Step>
        <Step title="3. Jouez la scène à deux.">
          <p>Changez le prénom. Inversez les rôles.</p>
        </Step>
      </Sheet>
    case 'interview':
      return <Sheet part="Communication" title="Je demande des informations" correction={key}>
        <Step title="1. Écrivez la question qui manque.">
          <Card>Quel est votre prénom ?　→　Je m’appelle {p.first}.</Card>
          {[
            ['Je viens ' + p.from + '.', 'De quel pays venez-vous ?'],
            ['Je parle ' + p.language + '.', 'Quelle langue parlez-vous ?'],
            ['J’ai ' + p.age + ' ans.', 'Quel âge avez-vous ?'],
          ].map(([answer, request]) => <div key={answer}><Line value={key && request!}/><p>→　{answer}</p></div>)}
        </Step>
        <Step title="2. Chacun choisit une carte et la cache.">
          <Identity p={q}/><Identity p={r}/>
        </Step>
        <Step title="3. Posez les questions à votre partenaire.">
          <p>Écoutez ses réponses. Écrivez les deux informations.</p>
          {key ? <Card>{q.first}　{q.country} · {q.language}<br/>{r.first}　{r.country} · {r.language}</Card> :
            <><Line label="Pays d’origine" value={false}/><Line label="Langue parlée" value={false}/></>}
          <p>Inversez les rôles. Comparez vos réponses avec les cartes.</p>
        </Step>
      </Sheet>
    case 'library':
      return <Sheet part="Communication" title="Je demande une carte de bibliothèque" correction={key}>
        <Scene src="/lib/images/tcf/co/bg/bibliotheque.webp" alt="Les rayons et les tables de la bibliothèque.">
          Vous voulez emprunter un livre.<br/>Il vous faut une carte.<br/>Le prénom sur votre carte est faux.
        </Scene>
        <Step title="1. Comparez les deux documents. Entourez l’erreur.">
          <div className="reg-columns"><Card><b>Mon identité</b><p>{q.first} {q.last}</p></Card>
            <Card><b>Ma carte de lecteur</b><p>{q.names.find(n => n !== q.first.toUpperCase())} {q.last}</p></Card></div>
        </Step>
        <Step title="2. Demandez une nouvelle carte à l’accueil.">
          <p>Salue la personne. Expliquez le problème. Épelez votre prénom.</p>
          <p>Votre partenaire vérifie et vous donne la carte. Remerciez-le.</p>
          {key && <Card>Bonjour. Mon prénom est faux. C’est {q.first}. {spell(q)}. Je peux avoir une nouvelle carte ? Merci !</Card>}
        </Step>
        <Step title="3. Écrivez votre prénom et votre nom sur la nouvelle carte.">
          <Line label="Bibliothèque" value={key && q.first + ' ' + q.last}/>
        </Step>
        <Step title="4. Cochez ce que vous savez faire sans aide.">
          <p>□　Je peux saluer et demander ma carte.</p><p>□　Je peux épeler un prénom.</p><p>□　Je peux vérifier mon nom sur une carte.</p>
        </Step>
      </Sheet>
  }
}

export function RegistrationPage({ draw, person: p, correction: key }: Props & { draw: Draw }) {
  const { message, reading, situation } = registration(p)
  const skill = draw.skill!
  const part = fleSkills[skill]
  const linked = draw.exercise === 'task'
  if (skill === 'CO' || skill === 'CE') {
    const listen = skill === 'CO'
    const source = listen ? message : reading
    const picked = draw.selection[skill] ?? source.questions.map((_, i) => i)
    return <Sheet part={part} title={source.title} correction={key}>
      {listen ? <>
        <figure className="fle-opening">
          <img src={situation.image} alt={situation.alt}/><figcaption>{situation.intro}</figcaption>
        </figure>
        {key ? <Card><b>Message à lire deux fois</b><p>{message.text}</p></Card> :
          <p className="fle-instruction"><b>Écoutez</b> deux fois. <b>Cochez</b> ou <b>écrivez</b> la bonne réponse.</p>}
      </> : <>
        <p className="fle-instruction"><b>Lisez</b> la fiche du cours. <b>Répondez</b> aux questions.</p>
        <Card><b>{reading.genre}</b>
          {reading.text.split('\n').map(line => <p key={line}>{line}</p>)}
        </Card>
      </>}
      <FleQuestions pool={{key:source.text,questions:bankOf(draw).comprehension(skill,p.id)}}
        selection={{key:source.text,ids:picked,edits:draw.selection.edits?.[skill]}} correction={key}/>
    </Sheet>
  }
  if (skill === 'PO') {
    const badge = <Card><b>Français　·　{p.town}</b>
      <Line label="Prénom" value={key && p.first}/><Line label="Nom de famille" value={key && p.last}/>
    </Card>
    if (key) return <Sheet part={part} title={p.title} correction>
      {badge}
      <Step title="Exemple de dialogue">
        <p>A　Élève du cours de français　　B　Accueil</p>
        <Dialogue text={situation.oralModel}/>
      </Step>
    </Sheet>
    return <Sheet part={part} title={p.title}>
      <p>À deux, jouez la scène du cours de {p.town}. Chacun lit son rôle.</p>
      <Step title="A　Vous arrivez au cours.">
        <Identity p={p}/>
        <p>{situation.roleA}</p>
        <p>Le prénom manque. Épelle-le. Vérifie le badge avant de partir.</p>
      </Step>
      <section className="reg-cut">
        <h3>B　Tu travailles à l’accueil.</h3>
        <p>{situation.roleB}</p>
        <p>Demandez d’épeler le prénom. Complétez le badge.</p>
        {badge}
      </section>
      <Step title="Changez de rôle.">
        <p>Choisissez un autre prénom.</p>
        <p>Si vous ne comprenez pas, dites « Vous pouvez répéter ? »</p>
      </Step>
    </Sheet>
  }
  return <Sheet part={part} title="Je complète mon inscription" correction={key}>
    {linked ? <p>Reprenez la carte du rôle A. Vérifiez vos réponses avec le message et la fiche du cours.</p> : <Identity p={p}/>}
    <Step title="1. Remplissez le formulaire.">
      <Card>
        <b>Cours de français　·　{p.town}</b>
        {[['Nom de famille', p.last], ['Prénom', p.first], ['Âge', p.age + ' ans'], ['Pays d’origine', p.country],
          ['Langue parlée', p.language], ['Métier', p.job]].map(([label, value]) =>
            <Line key={label} label={label} value={key && value!}/>)}
      </Card>
    </Step>
    <Step title="2. Complétez votre badge pour le cours.">
      <p>Écrivez votre prénom en grandes lettres.</p>
      <div className="reg-badge">{key && p.first.toUpperCase()}</div>
    </Step>
    <Step title="3. Présentez-vous au groupe par écrit.">
      <p>Écrivez votre prénom, votre nom, votre âge et votre métier.</p>
      {key ? <Card><b>Exemple possible</b><p>{situation.writtenModel}</p></Card> :
        <><Line value={false}/><Line value={false}/><Line value={false}/></>}
    </Step>
  </Sheet>
}

const stages = [
  ['0 – 5 min', 'Découvrir', 'Montrez un badge sans prénom. Demandez « Où sommes-nous ? Que manque-t-il ? » Acceptez un geste.'],
  ['5 – 13 min', 'Épeler', 'Page 1. Montrez la lettre initiale de Léa. Lisez le prénom mystère. Faites épeler un autre prénom à deux.'],
  ['13 – 23 min', 'Dire son métier et son âge', 'Page 2. Mimez un métier. Dites « Je suis… ». Montrez un âge et dites « J’ai… ». Faites corriger les phrases à deux.'],
  ['23 – 30 min', 'Saluer', 'Page 3. Jouez le premier échange. Faites remettre le dialogue dans l’ordre et changer le prénom.'],
  ['30 – 38 min', 'Comprendre un message', 'Page 4. Faites observer la scène. Lisez le message deux fois. Laissez le temps de noter les réponses.'],
  ['38 – 45 min', 'Lire un document', 'Page 5. Montrez le titre. Demandez de pointer chaque information avant de l’écrire.'],
  ['45 – 56 min', 'Obtenir un badge', 'Page 6. Séparez les rôles. A se présente. B vérifie les lettres. Inversez les rôles avec un autre prénom.'],
  ['56 – 66 min', 'S’inscrire', 'Page 7. Redonnez la carte A de départ. Chacun remplit sa fiche. À deux, comparez le badge et le formulaire.'],
  ['66 – 75 min', 'Agir ailleurs', 'Page 8. À la bibliothèque, faites corriger une erreur. Observez sans intervenir. Terminez par le bilan individuel.'],
]

export function RegistrationGuide({ person: p }: { person: Person }) {
  const { message } = registration(p)
  return <>
    <Sheet part="Guide pédagogique" title="Faire connaissance">
      <Card><b>75 minutes　·　Obtenir son badge au cours de {p.town}</b>
        <p>À la fin, chaque élève peut se présenter, faire vérifier un prénom et remplir une fiche avec les bonnes informations.</p></Card>
      <div className="reg-timeline">{stages.map(([time, action, detail]) => <div key={time}>
        <b>{time}</b><p><b>{action}</b>　{detail}</p>
      </div>)}</div>
      <Step title="Organiser la séance">
        <p>Les numéros renvoient au parcours élève de 8 pages. Distribuez les feuilles au fil de la séance. Les élèves écoutent avant de recevoir la fiche du cours et les rôles.</p>
        <p>Le dossier complet propose des activités à choisir pour une autre séance. Pour un groupe qui débute à l’écrit, répartissez ce parcours sur deux cours.</p>
      </Step>
    </Sheet>
    <Sheet part="Guide pédagogique" title="Préparer, écouter et observer">
      <Step title="Avant le cours">
        <p>Préparez un badge vierge, des stylos et les huit pages par personne. Prévoyez une carte de rôle par élève. Pliez la page 6 sur le trait.</p>
        <p>Utilisez les identités fictives. Gardez le corrigé à part.</p>
      </Step>
      <Step title="Page 1　·　Lire en détachant les lettres">
        <Card>{spellingScript(nextPerson(p))}</Card>
      </Step>
      <Step title="Page 4　·　Message à lire deux fois">
        <Card>{message.text}</Card>
        <p>Première écoute sans écrire. À la deuxième, marquez une pause après chaque information. Acceptez les réponses en chiffres.</p>
      </Step>
      <Step title="Adapter le travail au groupe">
        <p><b>Pour aider</b>　Donnez des lettres mobiles. L’élève peut montrer un mot ou le dicter avant de le copier. Ne corrigez qu’un point à la fois.</p>
        <p><b>Pour aller plus loin</b>　Changez de ville. Demandez la langue parlée sans la déduire du pays. Utilisez la carte des pays voisins du dossier.</p>
      </Step>
      <Step title="Bilan　·　Notez ce que fait chaque élève.">
        <Line label="Prénom" value={false}/>
        <div className="reg-rubric">{['Repérez le prénom à l’écoute.', 'Trouvez le nom sur la fiche.', 'Salue et fait vérifier le badge.', 'Remplit la fiche et le badge.'].map(row =>
          <p key={row}><span>{row}</span>□ Seul　□ Avec aide　□ À revoir</p>)}</div>
      </Step>
      <p><b>Après le cours</b>　Reprenez un seul besoin. Si le nom et le prénom sont inversés, utilisez deux étiquettes et faites refaire le badge.</p>
    </Sheet>
  </>
}
