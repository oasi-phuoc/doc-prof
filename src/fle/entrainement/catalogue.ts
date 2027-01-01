import { nounInstruction } from './genre-nombre'

export type Subject = 'grammaire' | 'vocabulaire'
export type Training = {
  subject: Subject
  sequence?: 'a1' | 'a2'
  textIndex?: number
  // Les fiches enregistrées sans version gardent le texte de classe initial.
  storyRevision?: 2
  help?: 'guide' | 'progressif' | 'autonome'
  preset?: string
  ids?: number[]
  quantity?: number
  secondQuantity?: number
  syllableColumns?: 1 | 2
  // Calculé pour le tirage et les bornes de l’éditeur, jamais enregistré.
  peer?: { id:number, quantity?:number, seed?:number }
  proposals?: 'colors' | 'plain' | 'none'
  reconstruction?: 'puzzle' | 'slashes'
}
export type Session = { stage: number, tasks: { id: number, batch: number }[] }

const grammar = [
  ['Je découvre', 'Lisez les exemples à voix haute.', 'Dans chaque phrase, soulignez la forme de la liste.'],
  ['Je reconnais', 'Choisissez la bonne forme et réécrivez la phrase.', 'Complétez avec les formes proposées. Une forme peut servir plusieurs fois.'],
  ['Je comprends', 'La phrase convient-elle ? Écrivez oui ou non et expliquez votre choix.'],
  ['Je construis', 'Remettez les groupes dans l’ordre.', 'Complétez chaque phrase.'],
  ['J’écris', 'Corrigez la partie en gras et réécrivez la phrase.', 'Écrivez les phrases dictées. Vérifiez la forme indiquée.'],
  ['Je repère ce qui change', 'Comparez chaque paire. Soulignez les mots qui changent.'],
  ['Je transforme', 'Réécrivez la phrase en faisant le changement indiqué.', 'Transformez la phrase selon l’indication.'],
  ['J’utilise', 'Lisez chaque situation. Répondez par une phrase.', 'Écrivez à votre tour. Utilisez la règle de la leçon.'],
  ['Je mémorise', 'Lisez, cachez puis réécrivez les phrases de mémoire.'],
  ['Je vérifie', 'Complétez sans la liste de mots.'],
]
const vocabulary = [
  ['Je découvre', 'Observez chaque image et dites le mot.', 'Lisez chaque mot à voix haute.', 'Répétez les syllabes.', 'Entourez toutes les lettres demandées.', 'Recopiez les mots sous les images.'],
  ['Je reconnais', 'Numérotez les images à partir de la liste.', 'Reliez chaque mot à son image.', 'Entourez le mot qui correspond à l’image.', 'Écoutez le professeur et écrivez la lettre de la bonne image.', 'Le mot correspond-il à l’image ? Entourez vrai ou faux.'],
  ['Je comprends', 'Retrouvez le mot à partir de sa définition.', 'Qui suis-je ? Lisez les indices et écrivez le mot.', 'Barrez le mot qui ne commence pas par la même lettre que les autres.', 'Classez les mots selon leur première lettre, voyelle ou consonne.', 'Associez chaque mot à son indice.'],
  ['Je construis', 'Reliez chaque début à la bonne fin.', 'Remettez les syllabes ou les groupes dans l’ordre.', '', 'Remettez les lettres dans l’ordre.', 'Séparez les mots attachés.'],
  ['J’écris', 'Complétez les voyelles.', 'Complétez les consonnes.', 'Écrivez les lettres manquantes.', 'Entourez le mot bien écrit.', 'Lisez, cachez le modèle et écrivez le mot.'],
  ['Je travaille les déterminants', 'Ajoutez le, la, l’ ou les.', 'Ajoutez un, une ou des.', 'Remplacez l’article indéfini par l’article défini.', nounInstruction, 'Complétez avec du, de la ou de l’ pour indiquer une quantité.'],
  ['Je transforme', 'Passez du masculin au féminin.', 'Passez du féminin au masculin.', 'Écrivez le groupe au pluriel.', 'Écrivez le groupe au singulier.', 'Accordez le mot entre parenthèses.'],
  ['J’utilise', 'Complétez la phrase avec le bon mot.', 'Complétez la phrase avec l’aide de l’image.', 'Remettez les mots en ordre pour faire une phrase.', 'Répondez à la question par une phrase.', 'Écrivez votre propre phrase avec le mot proposé.'],
  ['Je mémorise', 'Regardez l’image et écrivez le mot de mémoire.', 'Écrivez le mot dicté par le professeur. La première lettre est donnée.', 'Écrivez le groupe dicté par votre professeur, avec son article.', 'Observez les mots, cachez-les puis écrivez-les dans l’ordre.', 'Cachez les autres fiches. Retrouvez les mots du thème.'],
  ['Je vérifie', 'Numérotez les images dans l’ordre lu par le professeur.', 'Retrouvez les mots à partir des définitions, sans aide.', 'Écrivez les mots dictés, sans modèle.', 'Complétez le texte avec les mots manquants.', 'Faites le point sur vos progrès.'],
]
export function catalogue(subject: Subject) {
  let id = 0
  return (subject === 'grammaire' ? grammar : vocabulary).map(([name,...titles]) => ({
    // L’emplacement vide de V18 conserve les identifiants des fiches enregistrées.
    name, titles: titles.map(title => ({ id: ++id, title })).filter(t=>t.title),
  }))
}
export const presets: Record<Subject, Record<string, number[]>> = {
  vocabulaire: {
    '5 activités': [1,8,17,36,41],
    '10 activités': [1,6,11,17,23,26,33,36,42,50],
    '20 activités': [1,3,6,8,11,12,17,19,21,23,26,27,31,33,36,38,41,42,47,50],
    '30 activités': [1,2,3,6,8,10,11,12,15,16,17,19,21,23,25,26,27,29,31,32,33,36,38,40,41,42,45,47,48,50],
    Orthographe: [3,4,5,16,17,19,20,21,22,23,24,25,41,42,43,48],
    Révision: [8,12,17,23,28,30,31,34,35,37,39,41,43,45,50],
    Évaluation: [46,47,48,49,50],
  },
  grammaire: { 'Découverte': [1,2,3,4], 'Entraînement': [5,6,7,8,9,10], 'Révision': [4,7,11,13,14,15], 'Évaluation': [9,12,14,16] },
}

export function selection(training: Training, available: number[]) {
  const name = training.preset ?? ''
  const preferred = presets[training.subject][name] ?? training.ids
  if (!preferred) return available
  const ids = available.filter(id => preferred.includes(id))
  if (/^\d/.test(name)) {
    // Compléter les séances courtes avec les formats compatibles du même palier en priorité.
    for (const id of preferred) {
      if (ids.includes(id)) continue
      const other = available.find(i => Math.ceil(i/5) === Math.ceil(id/5) && !ids.includes(i))
        ?? available.find(i => !ids.includes(i))
      if (other) ids.push(other)
    }
  }
  return ids.length ? ids.sort((a,b) => a-b) : available
}
