import { libelleMot } from './articles'
import { objectImage, outfits, type ObjectWord, type Outfit } from './famille-cartes'
import { Photo } from './FamilyPicture'
import { Blank, type Answers } from './Blank'

const letters = 'ABCDEFGHI'
export function Grid({ group, hide = false }: { group: Outfit; hide?: boolean }) {
  const words = Object.keys(outfits[group]) as ObjectWord[]
  return <div className={'fv-objects' + (hide ? ' fv-small' : '')}>
    {words.map((word, i) => <figure key={word}>
      <img src={objectImage(word)} alt={hide ? '' : libelleMot(word)}/>
      <figcaption><b>{hide ? letters[i] : libelleMot(word)}</b></figcaption>
    </figure>)}
  </div>
}

function Wearing({ items }: { items: readonly ObjectWord[] }) {
  return <span className="fv-wearing">{items.map(word => <img key={word} src={objectImage(word)} alt=""/>)}</span>
}

export function OutfitSheet({ correction }: Answers) {
  return <>
    <p>Pour décrire la tenue d’une personne, on dit ce qu’elle porte.</p>
    <div className="fv-wardrobe">
      <Photo id="leo"/><Wearing items={['la chemise', 'la cravate', 'la veste']}/>
    </div>
    <section><h3>Qu’est-ce que Léo porte à la fête ?</h3>
      <p>Il porte <b>une chemise</b>, <b>une cravate</b> et <b>une veste</b>.</p></section>
    <div className="fv-wardrobe">
      <Photo id="ines"/><Wearing items={['la robe', 'le collier', 'les chaussures']}/>
    </div>
    <section className="fv-list"><h3>Et Inès ? Complétez avec « un », « une » et « des ».</h3>
      <p>Elle porte <Blank answer="une" correction={correction}/> robe à fleurs.</p>
      <p>Elle porte <Blank answer="un" correction={correction}/> collier.</p>
      <p>Elle porte <Blank answer="des" correction={correction}/> chaussures à lacets.</p>
    </section>
    <section className="fv-help"><b>Il a</b> les cheveux courts.　<b>Il porte</b> une chemise.<br/>
      <b>Elle a</b> les cheveux longs.　<b>Elle porte</b> une robe.</section>
  </>
}

const clues = {
  clothing: ['le blouson', 'la robe', 'les chaussures', 'la veste', 'la cravate', 'le pull', 'le manteau', 'la chemise', 'la jupe'],
  outside: ['les gants', 'la casquette', 'les lunettes de soleil', 'l’écharpe', 'le bonnet', 'le foulard', 'le bandeau', 'le chapeau'],
  details: ['les alliances', 'le sac à dos', 'les boucles d’oreilles', 'le bracelet', 'la ceinture', 'le collier', 'la montre', 'la bague'],
} as const
const uses: Partial<Record<ObjectWord, string>> = {
  'les gants': 'Je garde mes mains au chaud.',
  'la casquette': 'Je porte une visière sur la tête.',
  'les lunettes de soleil': 'Je protège mes yeux du soleil.',
  'l’écharpe': 'J’enroule une longue bande de laine autour du cou.',
  'le bonnet': 'Je couvre ma tête avec un modèle en laine à pompon.',
  'le foulard': 'Je noue un carré de tissu léger autour du cou.',
  'le bandeau': 'Je retiens mes cheveux avec une bande de tissu.',
  'le chapeau': 'Je porte un modèle avec un bord tout autour.',
  'les alliances': 'Deux anneaux pour les mariés',
  'le sac à dos': 'Deux bretelles pour le porter sur les épaules',
  'les boucles d’oreilles': 'Deux bijoux à porter aux oreilles',
  'le bracelet': 'Des perles autour du poignet',
  'la ceinture': 'Une boucle pour tenir le pantalon',
  'le collier': 'Une chaîne et un pendentif autour du cou',
  'la montre': 'Un cadran pour lire l’heure',
  'la bague': 'Un bijou avec une pierre, à porter au doigt',
}
export function OutfitQuiz({ group, correction }: Answers & { group: Outfit }) {
  const order = Object.keys(outfits[group])
  const intro = {
    clothing: 'Écrivez la lettre de chaque vêtement à côté de son nom.',
    outside: 'Lisez les phrases. Quel accessoire convient ? Écrivez sa lettre.',
    details: 'Au vestiaire, les invités cherchent leurs affaires. Note la lettre de chaque objet.',
  }
  return <>
    <p>{intro[group]}</p>
    <Grid group={group} hide/>
    <div className={'fv-quiz' + (group === 'clothing' ? ' fv-columns' : '')}>
      {clues[group].map((word, i) => <p key={word} className="fv-match">
        <b>{i+1}.</b><span>{uses[word] ?? word}</span>
        <Blank answer={letters[order.indexOf(word)]} correction={correction}/>
      </p>)}
    </div>
    {group === 'clothing' && <section><h3>Et vous ?</h3>
      <p>Nommez deux vêtements que vous portez aujourd’hui.</p>
      {correction && <p>Exemple possible · Je porte un pull et une jupe.</p>}</section>}
  </>
}

export function FindOutfit({ correction }: Answers) {
  const people = [
    ['Mila', ['le pull', 'la jupe', 'le bracelet']],
    ['Ana', ['le pull', 'la jupe', 'la montre']],
    ['Léo', ['la chemise', 'la veste', 'la cravate']],
    ['Paul', ['la chemise', 'le blouson', 'la montre']],
  ] as const
  return <>
    <p>Observez les quatre tenues. Lisez les messages, puis écrivez chaque prénom une fois.</p>
    <div className="fv-list">
      {people.map(([name, items]) => <div className="fv-wardrobe" key={name}>
        <b>{name}</b><Wearing items={items}/>
      </div>)}
    </div>
    <div className="fv-list">
      {[
        ['Je porte une chemise et une cravate.', 'Léo'],
        ['J’ai une jupe et un bracelet de perles.', 'Mila'],
        ['Je porte une montre et un blouson.', 'Paul'],
        ['Je porte un pull et une montre.', 'Ana'],
      ].map(([clue, answer], i) => <p key={answer}>
        {i+1}. « {clue} » <Blank answer={answer} correction={correction}/></p>)}
    </div>
    <section><h3>À deux</h3><p>Choisissez une tenue en secret. Votre partenaire pose des questions. Répondez par oui ou par non.</p></section>
  </>
}

export function DescribeGuest({ correction }: Answers) {
  return <>
    <p>Mila cherche sa tante Emma et son oncle Paul à la fête. Aidez-la à les reconnaître.</p>
    <div className="fv-wardrobe"><Photo id="emma"/><Wearing items={['la robe', 'le foulard', 'les boucles d’oreilles']}/></div>
    <div className="fv-wardrobe"><Photo id="paul"/><Wearing items={['la chemise', 'le blouson', 'la montre']}/></div>
    <section className="fv-list">
      <h3>1. Présentez Emma par écrit.</h3>
      <p>Complétez les trois phrases. Plusieurs réponses sont possibles.</p>
      {[
        ['Emma est', 'la tante de Mila.'],
        ['Elle a', 'les cheveux courts.'],
        ['Elle porte', 'une robe, un foulard et des boucles d’oreilles.'],
      ].map(([start, answer]) => <p className="fv-complete" key={start}>{start} <Blank answer={answer} correction={correction}/></p>)}
    </section>
    <section className="fv-list">
      <h3>2. Présentez Paul à l’oral.</h3>
      <p>Votre partenaire demande qui est Paul et comment il est habillé. Décrivez aussi son visage. Puis échangez les rôles.</p>
      {correction && <p className="fv-help">Exemple possible · Paul est l’oncle de Mila. Il a une barbe et des lunettes. Il porte une chemise et un blouson.</p>}
    </section>
  </>
}
