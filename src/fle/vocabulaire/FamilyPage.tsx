import { libelleMot } from './articles'
import { Photo } from './FamilyPicture'
import * as Album from './Album'
import * as Tenues from './Tenues'
import {
  familyPages, familySection, features, generations, isLexicon, landmarks, portraits, relatives, statuses,
  type FamilyPage, type Person, type Relative,
} from './famille'
import { Blank, type Answers } from './Blank'
import './famille.css'

function FamilyWords() {
  return <>
    <div className="fv-speaker"><Photo id="mila" /><p>Je m’appelle <b>Mila</b>. Voici ma famille. <b>Une famille</b> peut être petite ou grande.</p></div>
    {generations.map(([label, , a, b]) => <section className="fv-generation" key={label}>
      <h3>{label === "la sœur et le frère" ? "une sœur et un frère" : libelleMot(label)}</h3>
      {[a, b].map(id => <figure key={id}>
        <Photo id={id} />
        <figcaption><b>{libelleMot(relatives[id][0])}</b><br/>{portraits[id]}</figcaption>
      </figure>)}
    </section>)}
  </>
}

function Face({ numbered = false }: { numbered?: boolean }) {
  return <div className="fv-face">
    <Photo id="mila" />
    <svg aria-hidden="true" viewBox="0 0 180 100">
      {landmarks.map(({ label, x, y, line, left }) => <g key={label}>
        <path d={`M${left ? 39 : 141} ${line} H${left ? 58 : 122} L${40 + x} ${y}`} />
        <circle cx={40 + x} cy={y} r="1.35" />
      </g>)}
    </svg>
    {landmarks.map(({ label, line, left }, i) =>
      <b key={label} className={left ? 'fv-left' : 'fv-right'} style={{ top: line + '%' }}>{numbered ? i + 1 : libelleMot(label)}</b>)}
  </div>
}

function FaceWords() {
  return <>
    <Face />
    <div className="fv-features">
      {features.map(([id, label]) => <figure key={id}>
        <Photo id={id} /><figcaption><b>{libelleMot(label)}</b></figcaption>
      </figure>)}
    </div>
  </>
}

function StatusWords() {
  return <div className="fv-status">
    {statuses.map(([id, label, , sentence]) => <figure key={id}>
      <Photo id={id} />
      <figcaption><b>{libelleMot(label)}</b><p>{portraits[id]} · « {sentence} »</p></figcaption>
    </figure>)}
  </div>
}

function Tree({ practice, correction }: Answers & { practice: boolean }) {
  function member(id: Relative | 'mila') {
    return <figure>
      <Photo id={id} /><figcaption><b>{portraits[id]}</b>
        {id === 'mila' ? <span>moi</span> : practice
          ? <Blank answer={libelleMot(relatives[id][0])} correction={correction} />
          : <span>{libelleMot(relatives[id][0])}</span>}
      </figcaption>
    </figure>
  }
  return <div className="fv-tree">
    <div>{member('rosa')}{member('jean')}</div>
    <div>{member('nina')}{member('marc')}</div>
    <div>{member('ines')}{member('mila')}{member('leo')}</div>
  </div>
}

function FamilySheet({ correction }: Answers) {
  return <>
    <p>« Je m’appelle Mila. Ma mère, Nina, est la fille de Rosa et de Jean. Mon père s’appelle Marc. Nous sommes trois enfants. »</p>
    <Tree practice={false} correction={correction} />
    <section>
      <h3>Les mots de Mila</h3>
      <p>Mon père et ma mère, ce sont mes parents.</p>
      <p>Ma grand-mère et mon grand-père, ce sont mes grands-parents.</p>
    </section>
    <section className="fv-list">
      <h3>Complète avec les prénoms.</h3>
      <p>Ma sœur s’appelle <Blank correction={correction} answer="Inès" />.</p>
      <p>Mon frère s’appelle <Blank correction={correction} answer="Léo" />.</p>
    </section>
  </>
}

function FamilyTree({ correction }: Answers) {
  return <>
    <p>Mila présente sa famille. Écris le lien de parenté sous chaque prénom. Utilise chaque mot une fois.</p>
    <div className="fv-help">un père · une sœur · un grand-père · un frère · une mère · une grand-mère</div>
    <Tree practice correction={correction} />
    <section className="fv-list">
      <h3>Qui parle ? Écris le prénom.</h3>
      <p>« Je suis la mère de Nina. » <Blank answer="Rosa" correction={correction}/></p>
      <p>« Je suis le frère de Mila. » <Blank answer="Léo" correction={correction}/></p>
    </section>
  </>
}

function FaceSheet({ correction }: Answers) {
  return <>
    <div className="fv-example">
      <Photo id="mila" />
      <div><h3>Voici Mila.</h3>
        <p>Elle a les cheveux bouclés.</p><p>Elle porte un chignon.</p><p>Elle a les cheveux bruns.</p>
      </div>
    </div>
    <section className="fv-list">
      <h3>Pour décrire une personne</h3>
      <p><b>Il a</b> une barbe.　<b>Elle a</b> les cheveux longs.</p>
      <p><b>Il est</b> grand.　<b>Elle est</b> petite.</p>
    </section>
    <section>
      <h3>Complète avec « barbe » ou « yeux ».</h3>
      <div className="fv-example"><Photo id="marc" />
        <p>Marc a une <Blank correction={correction} answer="barbe" />.</p></div>
      <div className="fv-example"><Photo id="nina" />
        <p>Nina a les <Blank correction={correction} answer="yeux" /> marron.</p></div>
    </section>
    <section><h3>À deux</h3>
      <p>Choisis une personne sur la fiche. Décris-la sans dire son prénom. Ton partenaire montre son portrait.</p>
    </section>
  </>
}

const descriptions = [
  ['marc', 'Il a une barbe grise.'],
  ['ines', 'Elle a les cheveux longs et bouclés.'],
  ['jean', 'Il a une moustache blanche et pas de barbe.'],
  ['mila', 'Elle porte un chignon.'],
  ['leo', 'Il a les cheveux courts et bouclés. Il n’a pas de barbe.'],
  ['rosa', 'Elle a les cheveux gris.'],
] as const
const lineup: Person[] = ['leo', 'jean', 'mila', 'rosa', 'marc', 'ines']

function MatchPortraits({ correction }: Answers) {
  return <>
    <p>Lis les descriptions. Écris la lettre du portrait qui convient.</p>
    <div className="fv-lineup">
      {lineup.map((id, i) => <figure key={id}><Photo id={id}/><figcaption>{'ABCDEF'[i]}</figcaption></figure>)}
    </div>
    <div className="fv-list">{descriptions.map(([id, clue], i) =>
      <p className="fv-match" key={id}><b>{i + 1}.</b><span>{clue}</span>
        <Blank answer={'ABCDEF'[lineup.indexOf(id)]} correction={correction}/></p>)}</div>
  </>
}

function LabelFace({ correction }: Answers) {
  return <>
    <p>Regarde le portrait de Mila. Écris chaque mot à côté du bon numéro.</p>
    <div className="fv-help">une bouche · un nez · des cheveux · un menton · une oreille · un œil</div>
    <Face numbered />
    <div className="fv-lines">{landmarks.map(({ label }, i) =>
      <p key={label}><b>{i + 1}.</b> <Blank answer={libelleMot(label)} correction={correction} /></p>)}</div>
  </>
}

function FamilyLinks({ correction }: Answers) {
  return <>
    <h3>Un dimanche à Sion</h3>
    <p>Lis le message de Mila.</p>
    <div className="fv-example">
      <Photo id="mila"/>
      <p>« Dimanche, on va chez Rosa et Jean, les parents de ma mère Nina. Mon père Marc vient aussi. Ma sœur Inès apporte un gâteau. Mon frère Léo prépare le café. »</p>
    </div>
    <section className="fv-list">
      <h3>Complète avec un mot de la liste.</h3>
      <div className="fv-help">frère · mère · grand-père · sœur · père · grand-mère</div>
      {(['leo', 'rosa', 'nina', 'ines', 'jean', 'marc'] as const).map((id, i) => {
        const [article, word] = relatives[id][0].split(' ')
        return <p key={id}>{i + 1}. {portraits[id]} est {article} <Blank answer={word} correction={correction} /> de Mila.</p>
      })}
    </section>
    <section className="fv-list">
      <h3>Écris les deux prénoms.</h3>
      <p>Les parents de Mila <Blank answer="Nina et Marc" correction={correction} /></p>
      <p>Les grands-parents de Mila à Sion <Blank answer="Rosa et Jean" correction={correction} /></p>
    </section>
  </>
}

function PresentFamily({ correction }: Answers) {
  return <>
    <p>Mila présente sa famille à son cours de français. Lis les informations.</p>
    <div className="fv-notes">
      {([
        ['mila', 'Mon mariage est prévu en juin.'],
        ['leo', 'Ana et moi, nous sommes ensemble depuis deux ans.'],
        ['ines', 'Je ne suis pas en couple.'],
        ['jean', 'Rosa et moi, on a fêté nos 50 ans de mariage.'],
        ['marc', 'Nina et moi, nous ne sommes plus mariés.'],
      ] as const).map(([id, message]) => <p key={id}><Photo id={id}/><b>{portraits[id]}</b> « {message} »</p>)}
    </div>
    <section className="fv-list">
      <h3>Complète le texte avec les mots suivants.</h3>
      <div className="fv-help">marié · en couple · divorcé · fiancée · célibataire</div>
      <p>Je m’appelle Mila. Je suis <Blank correction={correction} answer="fiancée" />.</p>
      <p>Mon frère Léo est <Blank correction={correction} answer="en couple" /> avec Ana.</p>
      <p>Ma sœur Inès est <Blank correction={correction} answer="célibataire" />.</p>
      <p>Mon grand-père Jean est <Blank correction={correction} answer="marié" /> avec Rosa.</p>
      <p>Mon père Marc est <Blank correction={correction} answer="divorcé" />.</p>
    </section>
    <section><h3>À toi de parler</h3><p>Présente deux proches de Mila. Précise leur lien avec elle et leur situation.</p>
      {correction && <p className="fv-help">Exemple possible · Inès est la sœur de Mila. Elle est célibataire. Léo est son frère. Il est en couple avec Ana.</p>}</section>
  </>
}

const contents = {
  kinWords: Album.KinWords, circleWords: Album.CircleWords, looksWords: Album.LooksWords, lifeWords: Album.LifeWords,
  kinSheet: Album.KinSheet, askSheet: Album.AskSheet, kinLinks: Album.KinLinks, circleClues: Album.CircleClues, lifeClues: Album.LifeClues,
  clothingWords: () => <Tenues.Grid group="clothing"/>,
  outsideWords: () => <Tenues.Grid group="outside"/>,
  detailsWords: () => <Tenues.Grid group="details"/>,
  outfitSheet: Tenues.OutfitSheet,
  clothingQuiz: (props: Answers) => <Tenues.OutfitQuiz group="clothing" {...props}/>,
  outsideQuiz: (props: Answers) => <Tenues.OutfitQuiz group="outside" {...props}/>,
  detailsQuiz: (props: Answers) => <Tenues.OutfitQuiz group="details" {...props}/>,
  findOutfit: Tenues.FindOutfit, describeGuest: Tenues.DescribeGuest,
  familyWords: FamilyWords, faceWords: FaceWords, statusWords: StatusWords,
  familySheet: FamilySheet, faceSheet: FaceSheet, familyTree: FamilyTree, matchPortraits: MatchPortraits,
  labelFace: LabelFace, familyLinks: FamilyLinks, presentFamily: PresentFamily,
}

export function FamilyPageView({ page, correction, lesson }: Answers & { page: FamilyPage, lesson: { n: number, title: string } }) {
  const Content = contents[page]
  return <article className="fle-activity fle-family" data-family={page} lang="fr">
    <header><b>FLE A1 · {lesson.n}. {lesson.title}　/　{familySection(page)}</b>
      <b>{correction && !isLexicon(page) && 'Corrigé'}</b></header>
    <h2>{familyPages[page]}</h2>
    <Content correction={correction} />
  </article>
}
