type Workshop = {
  title: string
  support: string
  timeline?: boolean
  images?: readonly [string,string,string][]
  task: string
  solution: string
  write: string
  possible: string
  criterion: string
}

const workshops: Record<string,Workshop> = {
  'b1-l01-1': {
    title: 'Remettre les souvenirs dans l’ordre',
    timeline: true,
    support: 'La veille, Olena retrouve des portraits. Vendredi, la classe ouvre l’exposition. Dimanche, le professeur la visite.',
    task: 'Quel jour Olena a-t-elle retrouvé les portraits ? Réunissez les deux premiers faits. Commencez par « Quand nous avons ouvert l’exposition ».',
    solution: 'Jeudi, la veille de vendredi. Quand nous avons ouvert l’exposition, Olena avait déjà retrouvé les portraits.',
    write: 'Écrivez une légende en trois moments. Le photographe part avant l’ouverture. Employez le plus-que-parfait.',
    possible: 'Le photographe était déjà parti quand nous avons ouvert l’exposition. Dimanche, le professeur est venu.',
    criterion: 'Son départ précède l’ouverture. Les trois moments sont compréhensibles.',
  },
  'b1-l01-2': {
    title: 'Corriger les légendes de l’album',
    support: 'Léa a retrouvé les photos de la fête. Elle les a retrouvées à l’école.',
    task: 'Que remplace « les » ? Pourquoi la terminaison change-t-elle ? Corrigez la légende « Les photos que Léa a pris ».',
    solution: '« Les » reprend les photos. Après le verbe, le complément ne commande pas l’accord. Avant le verbe, il le commande. Les photos que Léa a prises.',
    write: 'Écrivez deux légendes avec avoir. Placez « le portrait » après le verbe. Reprenez ensuite « les photos » par « que ».',
    possible: 'Léa a accroché le portrait. Voici les photos que nous avons choisies.',
    criterion: 'Le second participe porte la marque du féminin pluriel.',
  },
  'b1-l02-1': {
    title: 'Demander une place au cours du soir',
    support: 'Fribourg · Rentrée le 2 septembre. Formulaire jusqu’au 12 août inclus. Prérequis (condition d’entrée) · diplôme ou entretien.',
    task: 'Écrivez à, au, du. Je m’intéresse … cette formation. Je veux participer … cours et profiter … délai.',
    solution: 'Je m’intéresse à cette formation. Je veux participer au cours et profiter du délai. À + le donne au et de + le donne du.',
    write: 'Écrivez au secrétariat. Avec votre attestation de stage, faut-il passer un entretien ?',
    possible: 'Bonjour, je souhaite participer à votre cours. J’ai une attestation de stage. Dois-je passer un entretien ? Merci, Nora.',
    criterion: 'Le message précise le document et pose la question. Le diplôme reste facultatif.',
  },
  'b1-l02-2': {
    title: 'Raconter le passage au secrétariat',
    support: 'Nora au secrétariat',
    images: [
      ['A','9 h 10','Nora quitte le bureau.'],
      ['B','9 h','Nora entre dans le bureau.'],
      ['C','9 h 05','Elle remet le formulaire au secrétaire.'],
      ['D','9 h 02','Elle prend son attestation dans son sac.'],
    ],
    task: 'Classez les images. Qui sort ? Que sort-elle ? Racontez D puis A avec « sortir » au passé composé.',
    solution: 'B, D, C, A. Nora a sorti son attestation, puis elle est sortie du bureau. Avoir avec l’objet. Être pour le déplacement. « Sortie » s’accorde avec Nora.',
    write: 'Employez deux fois « passer ». Nora va au secrétariat puis à un entretien.',
    possible: 'Nora est passée au secrétariat, puis elle a passé un entretien.',
    criterion: 'Le lieu indique le déplacement. « Un entretien » est le complément direct.',
  },
}

export function workshopFor(unit:string,revision:number) {
  if (revision < (unit.startsWith('b1-l01-') ? 3 : 2)) return undefined
  return workshops[unit]
}

export function WorkshopPage({entry,correction}:{entry:Workshop,correction:boolean}) {
  const answer=(text:string,n:number)=>correction ? <p className="fd-key">{text}</p> :
    Array.from({length:n},(_,i)=><div key={i} className="fle-line"/>)
  return <section className="b1-situation">
    <h3>{entry.title}</h3>
    {entry.images ? <div className="b1-nora" role="group" aria-label={entry.support}>
      {entry.images.map(([letter,time,alt])=><figure key={letter}>
        <img src={`/lib/images/grammaire/fle/parcours/b1-l02-nora-${letter.toLowerCase()}.webp`} alt={alt}/>
        <figcaption><b>{letter}</b> · {time}</figcaption>
      </figure>)}
    </div> : entry.timeline
      ? <ol className="b1-frise">{entry.support.split('. ').map(text=><li key={text}>{text}</li>)}</ol>
      : <p>{entry.support}</p>}
    <p className="b1-enonce"><b>1.</b> {entry.task.split('…').map((text,i)=><span key={i}>
      {i>0 && <span className="b1-mot"/>}{text}</span>)}</p>
    {answer(entry.solution,2)}
    <p><b>2.</b> {entry.write}</p>
    {answer('Réponse possible · '+entry.possible,3)}
    {correction && <p>{entry.criterion}</p>}
  </section>
}
