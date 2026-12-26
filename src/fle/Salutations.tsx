import type { GreetingPage } from './salutations'

const greetings = [
  ['salut-devant-le-centre', 'Quand j’arrive', 'Bonjour !', 'Je dis bonjour dans la journée.', 'Salut !', 'Je salue un ami.'],
  ['saluer-le-soir', 'Le soir', 'Bonsoir !', 'Je dis bonsoir quand j’arrive.', 'Bonne soirée !', 'Je pars et je souhaite une bonne soirée.'],
  ['au-revoir-en-quittant-le-centre', 'Quand je pars', 'Au revoir !', 'Je peux le dire à tout le monde.', 'Ciao !', 'Je dis ciao à un ami.'],
]
const politeness = [
  ['tu-parler-a-une-amie', 'Je parle à une amie', 'Salut, Léa !', 'Tu vas bien ?', 'Tu', 'Je dis tu à une amie.'],
  ['vous-demander-a-l-accueil', 'Je parle à une personne inconnue', 'Bonjour, Madame !', 'Vous pouvez m’aider ?', 'Vous', 'Pour être poli, je dis vous.'],
  ['entrer-a-deux-en-classe', 'Je parle à plusieurs personnes', 'Bonjour à vous deux !', 'Vous allez bien ?', 'Vous', 'Je dis vous, même à mes amis.'],
]
export function Salutations({ page }: { page: GreetingPage }) {
  const words = page === 'lexique'
  return <article className="fle-activity fle-salutations">
    <h2>{words ? 'Les salutations' : 'La politesse · Tu ou vous ?'}</h2>
    <div className="fle-document"><b>Objectif</b>
      <p>{words ? 'Je salue une personne. Je lui dis au revoir.' : 'Je choisis tu ou vous selon la personne.'}</p>
    </div>
    {(words ? greetings : politeness).map(([image, title, first, example, second, rule]) =>
      <section className="fle-dossier-scene" key={image}>
        <img src={'/lib/images/grammaire/theorie/' + image + '.webp'} alt={title}/>
        <div><h3>{title}</h3><p><b>{first}</b></p><p>{words ? example : <><b>{second}</b>{example.slice(second.length)}</>}</p>
          {words && <p><b>{second}</b></p>}<p>{rule}</p></div>
      </section>)}
    <section className="fle-document"><h3>Je retiens</h3>
      {words ? <><p>Je peux aussi dire <b>salut</b> en partant.</p><p><b>À demain !</b> On se voit demain.</p></>
        : <><p>En cas de doute, je dis <b>vous</b>.</p><p>Je demande « On peut se tutoyer ? »</p><p>Si la personne accepte, je dis <b>tu</b>.</p></>}
    </section>
  </article>
}
