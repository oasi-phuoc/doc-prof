import { GrammarTheory } from './LessonSections'

export function PersonalGrammar({jobs,verb}:{jobs:boolean,verb?:boolean}) {
  if (verb && jobs) return <GrammarTheory title="Le verbe avoir au présent"
    rule={<>Avec <b>avoir</b>, je dis ce que je possède, mon âge ou ce dont j’ai besoin. Devant <b>ai</b>, « je » devient <b>j’</b>.</>}
    phrases={[
      ['J’ai','J’ai un nouveau travail.'],['Tu as','Tu as une clé ?'],
      ['Il / Elle / On a','Elle a vingt ans.'],['Nous avons','Nous avons un atelier.'],
      ['Vous avez','Vous avez rendez-vous ?'],['Ils / Elles ont','Ils ont besoin d’aide.'],
    ]}
    task="Demandez à votre partenaire ce qu’il a dans son sac. Il répond avec « j’ai » ou « je n’ai pas de ». Puis changez de rôle."
    example={<>Tu as un outil ? — Oui, <b>j’ai</b> un marteau.<br/>Et une scie ? — Non, <b>je n’ai pas</b> de scie.</>}/>
  if (verb) return <GrammarTheory title="Le verbe être au présent"
    rule={<>Avec <b>être</b>, je dis qui je suis, comment je vais ou où je suis. Le verbe change avec le sujet. On dit <b>je suis</b> et <b>nous sommes</b>.</>}
    phrases={[
      ['Je suis','Je suis Lina.'],['Tu es','Tu es en classe ?'],
      ['Il / Elle / On est','Elle est suisse.'],['Nous sommes','Nous sommes à Genève.'],
      ['Vous êtes','Vous êtes en vacances ?'],['Ils / Elles sont','Elles sont contentes.'],
    ]}
    task="Demandez à votre partenaire où il est. Il répond avec « je suis ». Puis posez la question à deux personnes avec « vous êtes »."
    example={<>Tu es italien ? — Oui, <b>je suis</b> italien.<br/>Et Léa ? — Elle <b>n’est pas</b> italienne. Elle est suisse.</>}/>
  if (jobs) return <GrammarTheory title="Les noms de métiers"
    rule={<>Pour dire mon métier, je dis <b>je suis</b> sans article. Pour présenter une personne, je dis <b>c’est un</b> ou <b>c’est une</b>. Au féminin, <b>-ien</b> devient <b>-ienne</b> et <b>-ier</b> devient <b>-ière</b>.</>}
    phrases={[
      ['Un mécanicien','Une mécanicienne'],['Un infirmier','Une infirmière'],
      ['Un vendeur','Une vendeuse'],['Un conducteur','Une conductrice'],
      ['Un employé','Une employée'],['Un dentiste','Une dentiste'],
    ]}
    example={<>Quel est ton métier ? — Je suis <b>mécanicien</b>. Et toi ?<br/>— Je suis <b>mécanicienne</b>. Je répare des vélos.</>}
    tableTitle="Du masculin au féminin" task="Dites un métier au masculin. Votre partenaire le dit au féminin dans une phrase avec « je suis ». Inversez les rôles."/>
  return <GrammarTheory title="Les adjectifs de nationalité"
    rule={<>Après <b>être</b>, l’adjectif s’accorde avec la personne. Il prend une minuscule. Le nom de la personne prend une majuscule. <b>Elle est italienne.</b> C’est <b>une Italienne</b>. Au féminin, on ajoute souvent un <b>e</b>. Pour <b>-ien</b>, on écrit <b>-ienne</b>.</>}
    phrases={[
      ['Un Suisse','Une Suisse'],['Un Italien','Une Italienne'],
      ['Un Français','Une Française'],['Un Allemand','Une Allemande'],
      ['Un Marocain','Une Marocaine'],['Un Belge','Une Belge'],
    ]}
    example={<>Il est <b>suisse</b>. Elle est <b>suisse</b>. Le mot ne change pas.<br/>Il est <b>italien</b>. Elle est <b>italienne</b>. Elles sont <b>italiennes</b>.</>}
    tableTitle="Du masculin au féminin" task="Lisez un nom de la colonne de gauche. Votre partenaire dit la phrase avec « elle est ». Puis changez de rôle."/>
}

export function SubjectTheory({index}:{index:number}) {
  if (index===0) return <GrammarTheory title="Les pronoms sujets au singulier"
    rule={<>Le sujet indique qui parle ou qui fait l’action. Un pronom peut remplacer un nom. <b>Lina</b> arrive. <b>Elle</b> dit bonjour. Le pronom se place devant le verbe.</>}
    phrases={[
      ['Je parle de moi.','Je m’appelle Sara.'],['Je parle à un ami.','Tu vas bien ?'],
      ['Je parle de Sami.','Il arrive ce matin.'],['Je parle de Léa.','Elle dit bonjour.'],
      ['Léa et moi, à l’oral','On va en classe.'],['Une personne inconnue','On frappe à la porte.'],
    ]}
    example={<>Devant une voyelle ou un h muet, <b>« je »</b> devient <b>j’</b>.<br/><b>J’</b>arrive à huit heures. <b>J’</b>habite à Sion.</>}
    task="Dites le prénom d’une personne et ce qu’elle fait. Votre partenaire reprend la phrase avec « il » ou « elle »."/>
  return <GrammarTheory title="Les pronoms sujets au pluriel"
    rule={<>Pour parler d’un groupe, je choisis <b>nous</b> si je suis dans le groupe, <b>vous</b> si je parle au groupe, <b>ils</b> ou <b>elles</b> si je parle du groupe. Pour un groupe de filles ou de femmes, je dis <b>elles</b>. Pour un groupe mixte, je dis <b>ils</b>.</>}
    phrases={[
      ['Lina et moi','Nous arrivons ensemble.'],['Je parle à deux amis.','Vous allez bien ?'],
      ['Léo et Sami','Ils sont en classe.'],['Lina et Sami','Ils disent bonjour.'],
      ['Lina et Zoé','Elles parlent français.'],['Je parle à Madame Martin.','Vous êtes libre ?'],
    ]}
    example={<>À l’oral, <b>on</b> peut remplacer <b>nous</b>. Le verbe reste au singulier.<br/>Nous <b>sommes</b> ici. → On <b>est</b> ici.</>}
    task="Nommez deux personnes. Votre partenaire les présente avec « ils » ou « elles ». Puis ajoutez votre prénom et utilisez « nous »."/>
}
