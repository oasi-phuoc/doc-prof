import { createRng, shuffle } from '@/math/rng'
import { checkGap, series } from '../../comprehension/practice'
import { debutAtelier, etape } from './parcours'

export const formes=['C’est','Ce sont','Il y a']

// L’identification s’appuie sur un nom ou un objet précis. Pour la présence,
// on varie à la fois le nombre et la place du repère dans la phrase.
const phrases=[
  [
    '… mon frère.',
    '… une voiture rouge.',
    'Lina, … ma sœur.',
    '… le téléphone de Sami.',
    'Cet homme, … mon père.',
    '… notre école.',
    'La femme à gauche, … ma mère.',
    '… la clé de la maison.',
    'Paul, … mon voisin.',
    'Ce bâtiment, … la gare.',
    'La dame à droite, … ma voisine.',
    '… mon arrêt de bus.',
    'Le monsieur devant la porte, … mon professeur.',
    '… le magasin de mon oncle.',
    'La fille au milieu, … ma cousine.',
    '… la cage de mon canari.',
    'Le garçon à côté de moi, … mon fils.',
    '… la lampe de mon bureau.',
    'Zoé, … ma fille.',
    '… la fenêtre de ma chambre.',
  ],
  [
    '… mes grands-parents.',
    '… mes parents.',
    '… les clés de la voiture.',
    'Léa et Emma, … mes sœurs.',
    '… les livres de mon frère.',
    '… mes enfants.',
    '… les crayons de Lina.',
    'Les deux hommes à droite, … nos voisins.',
    '… nos photos de famille.',
    'Ali et Karim, … mes amis.',
    'Les fruits sur la table, … des bananes.',
    'Les garçons à gauche, … mes cousins.',
    '… les verres de la cuisine.',
    '… mes deux frères.',
    '… les chaises de la salle à manger.',
    'Les personnes au fond, … nos élèves.',
    '… les pommes du jardin.',
    'Anna et Jules, … mes collègues.',
    '… les lunettes de mon père.',
    'Les fleurs près de la porte, … des roses.',
  ],
  [
    '… trois élèves dans la classe.',
    '… une pomme sur la table.',
    '… des chaises dans la salle.',
    '… un oiseau dans la cage.',
    '… deux vélos devant la maison.',
    '… une lampe à droite du lit.',
    '… deux photos au-dessus du bureau.',
    '… un magasin à côté du café.',
    '… une horloge entre les fenêtres.',
    '… deux chats sous la table.',
  ],
  [
    'Dans le jardin, … un arbre.',
    'Sur la table, … deux verres.',
    'À gauche de la pomme, … une banane.',
    'Près de la gare, … une école.',
    'Sous la chaise, … des chaussures.',
    'Derrière la porte, … un sac.',
    'Dans le sac, … un téléphone.',
    'Sur le bureau, … trois livres.',
    'En face de la poste, … deux cafés.',
    'À gauche de la porte, … trois chaises.',
  ],
]

function tirage(draw:number) {
  const rng=createRng(draw)
  let index=0
  const groupes=phrases.map((liste,k)=>{
    const lignes=liste.map(phrase=>({index:index++,phrase,answer:formes[Math.min(k,2)]}))
    return draw ? shuffle(rng,lignes) : lignes
  })
  // Même permutation pour les trois exercices. Les deux premières séries
  // conservent les exemples du cours. Le rafraîchissement équilibre les formes.
  return Array.from({length:10},(_,i)=>{
    const ordre=draw ? shuffle(rng,[0,0,1,1,2,3])
      : i===0 ? [0,2,0,3,1,3] : i===1 ? [1,0,1,2,0,1] : [2,0,1,0,1,3]
    return ordre.map(k=>groupes[k].shift()!)
  }).flat()
}

export function pratiqueFormesLieu(id:number,draw:number,n?:number,start?:number) {
  const lignes=tirage(draw)
  const debut=(start ?? debutAtelier('descriptionLieu',id)) % lignes.length
  const ordre=lignes.slice(debut).concat(lignes.slice(0,debut))
  return series('descriptionLieu-g'+id,ordre,n??etape('descriptionLieu',id)![2],
    ['Phrase avec …',{label:'Bonne forme',choices:formes}],
    r=>[r.phrase,r.answer],(r,[phrase,answer])=>({...r,phrase,answer}),1,checkGap)
}
