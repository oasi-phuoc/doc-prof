import { persons, pronouns } from '../grammaire/pronoms-possessifs'
import { forms } from '../grammaire/possessifs'
import { guestImage, scenes } from '../vocabulaire/famille-cartes'
import { Change, Forms, Remember, Scene } from './TheorySections'
import type { Notion } from './notions'

function Mon() {
  return <>
    <Scene src={scenes.siblings} alt="Mila entre Inès et Léo.">
      <p>Je m’appelle Mila.</p>
      <p>Voici <b>ma</b> sœur Inès et <b>mon</b> frère Léo.</p>
      <p>C’est <b>ma</b> famille.</p>
    </Scene>
    <Forms head={['Le nom', 'Je parle de ma famille']} rows={[
      ['un frère (masculin)', <>C’est <b>mon</b> frère.</>],
      ['une sœur (féminin)', <>C’est <b>ma</b> sœur.</>],
      ['des parents (pluriel)', <>Ce sont <b>mes</b> parents.</>],
    ]}/>
    <Change title="Mon, ma ou mes ?" rule="Je regarde le nom qui suit." rows={[
      ['Un seul, au masculin', <>Je présente <b>mon</b> père.</>],
      ['Une seule, au féminin', <>Je présente <b>ma</b> mère.</>],
      ['Plusieurs, au pluriel', <>Je présente <b>mes</b> parents.</>],
    ]}/>
    <Remember>Au pluriel, je dis <b>mes</b> frères et <b>mes</b> sœurs.<br/>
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

function Possessifs() {
  return <>
    <Scene src={guestImage('cousins')} alt="Eva et Ali parlent de leur cousin Léo.">
      <p>– Comment s’appelle ton cousin ?</p>
      <p>– <b>Le mien</b> s’appelle Léo. Et <b>le tien</b> ?</p>
      <p>– Léo, c’est aussi <b>le mien</b> !</p>
    </Scene>
    <p>Le pronom possessif remplace un nom déjà connu. Il évite de répéter ce nom. Ici, <b>le mien</b> veut dire « mon cousin ».</p>
    <section>
      <h3>Je choisis selon la personne et le nom remplacé</h3>
      <table className="fg-pronouns">
        <thead>
          <tr><th rowSpan={2} scope="col">Personne</th><th colSpan={2} scope="colgroup">Singulier</th><th colSpan={2} scope="colgroup">Pluriel</th></tr>
          <tr>{['Masculin','Féminin','Masculin','Féminin'].map((s,i)=><th key={i} scope="col">{s}</th>)}</tr>
        </thead>
        <tbody>{pronouns.map((forms,i)=><tr key={i}>
          <th scope="row">{persons[i]}</th>{forms.map((s,j)=><td key={j}>{s}</td>)}
        </tr>)}</tbody>
      </table>
    </section>
    <Change title="Je remplace le groupe de mots" rule="Je garde le genre et le nombre du nom." rows={[
      ['le cousin de Léa', <>C’est <b>le sien</b>.</>],
      ['la cousine de Tom', <>C’est <b>la sienne</b>.</>],
      ['les oncles de Léa', <>Ce sont <b>les siens</b>.</>],
      ['les tantes de Tom', <>Ce sont <b>les siennes</b>.</>],
    ]}/>
    <Remember>Le pronom commence par <b>le</b>, <b>la</b> ou <b>les</b>. Je ne répète pas le nom.<br/>
      Je mets un accent circonflexe dans <b>le nôtre</b> et <b>le vôtre</b>.<br/>
      Au pluriel, je dis <b>les nôtres</b>, <b>les vôtres</b> ou <b>les leurs</b>.</Remember>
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
      ['La sœur de qui ?', <>Nina est la sœur <b>de</b> Paul.</>],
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

function Presentation() {
  return <>
    <Scene src="/lib/images/grammaire/fle/a1-l02-1-decouverte" alt="Noé montre la photo de sa sœur Lina et de son frère Luc.">
      <p>– Noé, qui sont ces deux jeunes ?</p>
      <p>– <b>Ce sont</b> Lina et Luc.</p>
      <p>Lina, <b>c’est</b> la sœur de Luc.</p>
    </Scene>
    <Forms head={['Une personne', 'Plusieurs personnes']} rows={[
      [<><b>C’est</b> l’oncle de Mila.</>, <><b>Ce sont</b> les oncles de Mila.</>],
      [<><b>C’est</b> la tante de Léo.</>, <><b>Ce sont</b> les tantes de Léo.</>],
      [<><b>C’est</b> la cousine d’Ali.</>, <><b>Ce sont</b> les cousines d’Ali.</>],
    ]}/>
    <Change title="Je présente les personnes par leur prénom" rule="Avec deux prénoms, je dis « ce sont »." rows={[
      ['Qui est-ce ?', <><b>C’est</b> Ali.</>],
      ['Qui sont ces jeunes ?', <><b>Ce sont</b> Eva et Ali.</>],
    ]}/>
    <Remember>Je dis <b>c’est</b> pour une personne et <b>ce sont</b> pour plusieurs.<br/>
      <b>C’est</b> le cousin de Mila. <b>Ce sont</b> les cousins de Mila.</Remember>
  </>
}

function AccordSituation() {
  const forms = ['marié','fiancé','séparé','divorcé','seul','veuf','célibataire']
  return <>
    <Scene src={scenes.grandparents} alt="Jean et Rosa">
      <p>Jean est marié. Rosa est mariée.</p><p>Ils sont mariés.</p>
    </Scene>
    <p>Pour dire sa situation, on utilise le verbe <b>être</b> vu dans « Identité ». L’adjectif s’accorde avec le sujet.</p>
    <p>Je suis · Tu es · Il / Elle est · Nous sommes · Vous êtes · Ils / Elles sont</p>
    <table className="fg-forms">
      <thead><tr>{['Il est','Elle est','Ils sont','Elles sont'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{forms.map(m=>{
        const f=m==='veuf'?'veuve':m.endsWith('e')?m:m+'e'
        return <tr key={m}><td>{m}</td><td>{f}</td><td>{m}<b>s</b></td><td>{f}<b>s</b></td></tr>
      })}</tbody>
    </table>
    <Remember>Au féminin, on ajoute souvent <b>e</b>. Si le mot finit déjà par e, il reste identique. Attention à <b>veuf → veuve</b>.<br/>
      Au pluriel, on ajoute <b>s</b>. Pour un groupe mixte, on utilise le masculin pluriel.<br/>
      « En couple » ne change pas. Elles sont en couple.</Remember>
  </>
}

const timeExamples=[
    ['Depuis','Situation qui continue','Je suis marié depuis 5 ans.'],
    ['Il y a','Moment dans le passé','J’ai divorcé il y a 2 ans.'],
    ['Pendant','Durée terminée dans cet exemple','J’ai été marié pendant 10 ans.'],
    ['Dans','Événement futur','Je vais me marier dans 3 mois.'],
    ['En','Année d’un événement','Je me suis marié en 2020.'],
  ]

export function Timeline() {
  const tracks = [
    [10,70,'5 ans','Le mariage a commencé il y a cinq ans. Il est toujours marié.',scenes.grandparents],
    [36,36,'2 ans avant','Le point indique le moment du divorce. Le divorce est terminé.', '/lib/images/grammaire/fle/vocabulaire/divorce.webp'],
    [5,49,'10 ans','Les deux points marquent le début et la fin du mariage. Il est terminé.',scenes.couple],
    [92,92,'3 mois après','Le mariage aura lieu dans le futur. Il n’a pas encore eu lieu.',scenes.engagement],
    [18,18,'2020','Le point indique l’année du mariage. On ne connaît pas sa durée.',scenes.couple],
  ] as const
  return <div className="fg-lesson"><h2>Les indicateurs temporels sur la ligne du temps</h2>
    {tracks.map(([a,b,label,info,image],i)=><section key={label} style={{display:'flex',gap:'4mm',alignItems:'center',breakInside:'avoid'}}>
      <img src={image} alt="" style={{width:'23mm',height:'23mm',objectFit:'contain'}}/>
      <div style={{flex:1}}><b>{timeExamples[i][2]}</b>
        <svg viewBox="0 0 500 63" style={{display:'block',width:'100%',color:'var(--fle-ink, #246e79)'}}>
          <path d="M6 29H492l-7 -5m7 5l-7 5" stroke="currentColor" fill="none"/>
          <path d="M350 19V43" stroke="currentColor" strokeDasharray="3 2"/>
          <text x="350" y="15" textAnchor="middle" fill="currentColor">Maintenant</text>
          <line x1={5*a} x2={5*b} y1="29" y2="29" stroke="currentColor" strokeWidth="6"/>
          {[a,b].map((x,j)=><circle key={j} cx={5*x} cy="29" r="6" fill="currentColor"/>)}
          <text x={Math.min(442,(a+b)*2.5)} y="55" textAnchor="middle">{label}</text>
        </svg>{info}</div>
    </section>)}
  </div>
}

function Temps() {
  return <>
    <Scene src={scenes.grandparents} alt="Rosa et Jean, les grands-parents de Mila.">
      <p>– Depuis quand êtes-vous mariés ?</p>
      <p>– Nous sommes mariés <b>depuis</b> 50 ans.</p>
      <p>– La fête est <b>dans</b> deux semaines !</p>
    </Scene>
    <table className="fg-forms">
      <thead><tr><th>Indicateur</th><th>Utilisation</th><th>Exemple</th></tr></thead>
      <tbody>{timeExamples.map(([word,use,example])=><tr key={word}>
        <th scope="row"><b>{word}</b></th><td>{use}</td><td>{example}</td>
      </tr>)}</tbody>
    </table>
    <Remember>Ma tante habite ici <b>depuis</b> trois ans. Elle habite encore ici.<br/>
      Mon oncle a habité ici <b>pendant</b> trois ans. Il a déménagé.</Remember>
  </>
}
function Prepositions() {
  return <>
    <Scene src={scenes.parents} alt="Nina et Marc, les parents de Mila.">
      <p>Nina est mariée <b>à</b> Marc.</p>
      <p>Marc est le père <b>de</b> Mila.</p>
      <p>Mila est la nièce <b>de</b> Paul.</p>
    </Scene>
    <table className="fg-forms">
      <thead><tr><th>Structure</th><th>Utilisation</th><th>Exemple</th></tr></thead>
      <tbody>{[
        ['marié à','Le mariage','Je suis marié','à','Sophie.'],
        ['fiancé à','Les fiançailles','Paul est fiancé','à','Marie.'],
        ['séparé de','La séparation','Elle est séparée','de','son mari.'],
        ['en couple avec','La relation','Lucas est en couple','avec','Emma.'],
        ['divorcé de','Le divorce','Luc est divorcé','de','Sara.'],
        ['veuf de','Le veuvage','Rose est veuve','de','Louis.'],
        ['le père de','Le lien de famille','Marc est le père','de','Paul.'],
      ].map(([word,use,before,prep,after])=><tr key={word}>
        <td>{word}</td><td>{use}</td><td>{before} <b>{prep}</b> {after}</td>
      </tr>)}</tbody>
    </table>
    <Remember>Je dis « la tante <b>de</b> Mila » et « la tante <b>d’</b>Ali ».<br/>
      « Rose est veuve <b>de</b> Louis » signifie que son mari Louis est décédé.</Remember>
  </>
}


const lessons = {
  temps: Temps, prepositions: Prepositions,
  mon: Mon, ton: Ton, son: Son,
  situation: AccordSituation, feminin: Feminin, pluriel: Pluriel,
  possessifs: Possessifs, lien: Lien, presentation: Presentation,
}

export function FamilyGrammar({notion,title}:{notion:Notion,title:string}) {
  const Lesson = lessons[notion]
  return <div className="fg-lesson" data-page="1" data-notion={notion}>
    <h2>{title}</h2>
    <Lesson/>
  </div>
}

export function PossessiveReference(){
  return <div className="fg-lesson" data-page="2" data-notion="determinants">
    <h2>Les six personnes</h2>
    <Scene src={scenes.siblings} alt="Léo, Mila et Inès ensemble.">
      <p>Mila dit « Inès est <b>ma</b> sœur. »</p>
      <p>Léo dit à Mila « Inès est <b>ta</b> sœur. »</p>
      <p>Ensemble, ils disent « Inès est <b>notre</b> sœur. »</p>
    </Scene>
    <section><h3>De quelle famille parle-t-on ?</h3>
      <table className="fg-forms"><thead><tr><th>Personne</th><th>Masculin</th><th>Féminin</th><th>Pluriel</th></tr></thead>
        <tbody>{forms.map(([person,m,f,p])=><tr key={person}>
          <th scope="row">{person}</th><td><b>{m}</b> père</td><td><b>{f}</b> sœur</td><td><b>{p}</b> parents</td>
        </tr>)}</tbody>
      </table>
    </section>
    <Change title="Je change de personne." rule="Le déterminant change selon la personne qui présente sa famille." rows={[
      [<>Je présente <b>mon</b> père.</>,<>Nous présentons <b>notre</b> père.</>],
      [<>Tu présentes <b>ta</b> mère.</>,<>Vous présentez <b>votre</b> mère.</>],
      [<>Elle présente <b>ses</b> parents.</>,<>Ils présentent <b>leurs</b> parents.</>],
    ]}/>
    <Remember>Ils présentent <b>leur</b> sœur ou <b>leurs</b> parents.<br/>
      Devant une voyelle ou un h muet, je dis <b>mon</b> amie, <b>ton</b> école, <b>son</b> histoire.</Remember>
  </div>
}
