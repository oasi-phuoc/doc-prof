import { flePicture } from './dessins'
// La position des 50 entrées est conservée dans les fiches enregistrées.
import mots from '../parcours/mots.json'
import { portrait, portraits, relativeByWord } from './famille'

const local = '/lib/images/grammaire/fle/famille/'
const fle = '/lib/images/grammaire/fle/parcours/a2-mot-'
const objets = '/lib/images/tcf/co/qcm/ecoutes-a1/'
const accessoires = '/lib/images/tcf/co/qcm/mobile-a2/detoures/'

export const entourage = {
  emma: ['Emma', 'emma'], paul: ['Paul', 'paul'], cousins: ['Eva et Ali', 'cousins'],
  twins: ['Adam et Sami', 'twins'], ana: ['Ana', 'ana'], voisins: ['Les voisins', 'voisins'],
  maries: ['Les mariés', 'maries'], enfant: ['Tom', 'enfant'],
} as const
export type Guest = keyof typeof entourage
export const guestImage = (id: Guest) => local + entourage[id][1] + '.webp'

const clothing = {
  'le pull': [fle + 'pull', 'Léo porte un pull en laine.'],
  'la robe': [fle + 'robe', 'Inès porte une robe à fleurs.'],
  'la chemise': [accessoires + 'chemise-bleue-claire', 'Paul porte une chemise bleue.'],
  'la jupe': [objets + '017-a-jupe', 'Nina porte une jupe plissée.'],
  'la veste': [local + 'veste', 'Jean ferme les boutons de sa veste.'],
  'le blouson': [accessoires + 'veste-noire', 'Marc porte un blouson à fermeture éclair.'],
  'le manteau': [objets + '017-c-manteau', 'Rosa met un long manteau.'],
  'les chaussures': [objets + '018-c-baskets', 'Mila met ses chaussures à lacets.'],
  'la cravate': [local + 'cravate', 'Jean noue sa cravate.'],
}
const outside = {
  'la casquette': [local + 'casquette', 'Eva porte une casquette à visière.'],
  'le chapeau': [objets + '076-b-chapeau', 'Paul enlève son chapeau.'],
  'le bonnet': [objets + '029-b-bonnet-d-hiver', 'Tom porte un bonnet à pompon.'],
  'le foulard': [objets + '076-c-echarpe', 'Emma noue un foulard léger autour du cou.'],
  'l’écharpe': [local + 'echarpe', 'Rosa porte une écharpe en laine.'],
  'les gants': [objets + '029-c-gants', 'Tom enfile ses gants.'],
  'le bandeau': [local + 'bandeau', 'Ana met un bandeau dans ses cheveux.'],
  'les lunettes de soleil': [objets + '076-a-lunettes-de-soleil', 'Mila met ses lunettes de soleil.'],
}
const details = {
  'le collier': [objets + 'extra-collier-un-collier-dore', 'Nina porte un collier avec un pendentif.'],
  'le bracelet': [objets + 'extra-078-c-bracelet-un-bracelet-de-perles-turquoises', 'Inès porte un bracelet de perles.'],
  'la montre': [accessoires + 'montre', 'Léo regarde sa montre.'],
  'les boucles d’oreilles': [local + 'boucles', 'Emma porte des boucles d’oreilles.'],
  'la bague': [objets + 'extra-bague-une-bague-doree', 'Mila montre sa bague de fiançailles.'],
  'les alliances': [local + 'alliances', 'Les mariés échangent leurs alliances.'],
  'la ceinture': [local + 'ceinture', 'Marc ferme la boucle de sa ceinture.'],
  'le sac à dos': [accessoires + 'sac-a-dos', 'Tom porte un sac à dos.'],
}
export const outfits = { clothing, outside, details }
export type Outfit = keyof typeof outfits
export type ObjectWord = keyof typeof clothing | keyof typeof outside | keyof typeof details
const objects = { ...clothing, ...outside, ...details }
export const objectImage = (word: ObjectWord) => objects[word][0] + '.webp'

// Les cartes imprimées et les QCM utilisent le même fichier pour chaque groupe.
export const scenes = {
  parents: local + 'groupe-parents.png',
  grandparents: local + 'groupe-grands-parents.png',
  couple: local + 'couple.webp',
  siblings: local + 'groupe-petits-enfants.png',
  framed: local + 'portrait.webp',
  engagement: local + 'fiancee.webp',
}
const people: Record<string, [string, string, string]> = {
  'la tante': [guestImage('emma'), 'proches', 'Emma est la tante de Mila.'],
  'l’oncle': [guestImage('paul'), 'proches', 'Paul est l’oncle de Mila.'],
  'l’amie': [guestImage('ana'), 'proches', 'Ana est une amie de Mila.'],
  'la fille': [portrait('ines'), 'proches', 'Inès est la fille de Nina et de Marc.'],
  'l’enfant': [guestImage('enfant'), 'proches', 'Tom est encore un enfant. Il a sept ans.'],
  'les jumeaux': [guestImage('twins'), 'groupes', 'Adam et Sami sont des frères jumeaux.'],
  'les cousins': [guestImage('cousins'), 'groupes', 'Eva et Ali sont les cousins de Mila.'],
  'les parents': [scenes.parents, 'groupes', 'Nina et Marc sont les parents de Mila.'],
  'les grands-parents': [scenes.grandparents, 'groupes', 'Rosa et Jean sont les grands-parents de Mila.'],
  'le couple': [scenes.couple, 'groupes', 'Léo et Ana forment un couple.'],
  'les mariés': [guestImage('maries'), 'entourage', 'Les mariés posent ensemble le jour du mariage.'],
  'les voisins': [guestImage('voisins'), 'entourage', 'Les voisins habitent sur le même palier.'],
  'la famille': [local + 'groupe-famille.png', 'entourage', 'Voici Mila avec ses parents, son frère et sa sœur.'],
  'le portrait': [scenes.framed, 'entourage', 'C’est le portrait de Mila dans un cadre.'],
  'la barbe': [portrait('marc'), 'visage', 'Marc a une barbe.'],
  'la moustache': [portrait('jean'), 'visage', 'Jean a une moustache blanche.'],
  'le chignon': [portrait('mila'), 'visage', 'Mila porte un chignon.'],
  'le visage': [portrait('nina'), 'visage', 'Nina a le visage ovale.'],
  'le nez': [portrait('mila'), 'visage', 'Le nez de Mila est au milieu du visage.'],
}
const labels = [...relativeByWord.keys(), ...Object.keys(people), ...Object.keys(objects)]
const byNoun = new Map(labels.map(word => [word.replace(/^(?:la |les |le |l’)/, ''), word]))

export const familyCards = mots[2].map(([label, , audio]) => {
  const word = byNoun.get(label)
  if (!word) throw new Error('Mot absent de l’album A1.2 · ' + label)
  const id = relativeByWord.get(word)
  if (id) return { word, audio, image: portrait(id), group: 'famille-mila',
    sentence: portraits[id] + ' est ' + word + ' de Mila.' }
  if (people[word]) {
    const [image, group, sentence] = people[word]
    return { word, audio, image, group, sentence }
  }
  const item = word as ObjectWord
  const group = Object.hasOwn(clothing, word) ? 'tenues' : Object.hasOwn(outside, word) ? 'dehors' : 'accessoires'
  return { word, audio, image: flePicture(objectImage(item)), group, sentence: objects[item][1] }
})

// Les autres cartes de la banque historique appartiennent au visage et à la tenue.
export const familyAlbum = familyCards.filter(c => ['famille-mila', 'proches', 'groupes', 'entourage'].includes(c.group))
