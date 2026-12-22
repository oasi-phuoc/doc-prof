export type Subject = 'grammaire' | 'vocabulaire'
export type Training = {
  subject: Subject
  sequence?: 'a1' | 'a2'
  textIndex?: number
  help?: 'guide' | 'progressif' | 'autonome'
  preset?: string
  ids?: number[]
  quantity?: number
  secondQuantity?: number
  // Calculé pour le tirage et les bornes de l’éditeur, jamais enregistré.
  peer?: { id:number, quantity?:number, seed?:number }
  proposals?: 'colors' | 'plain' | 'none'
  reconstruction?: 'puzzle' | 'slashes'
}
export type Session = { stage: number, tasks: { id: number, batch: number }[] }

const grammar = [
  ['Je découvre', 'Lis la règle et les exemples à voix haute.', 'Entoure dans les phrases les formes de la liste.'],
  ['Je reconnais', 'Entoure la bonne forme.', 'Associe chaque phrase à une forme de la liste.'],
  ['Je comprends', 'La phrase convient-elle ? Écris oui ou non et explique ton choix.'],
  ['Je construis', 'Remets les groupes dans l’ordre.', 'Complète chaque phrase.'],
  ['J’écris', 'Corrige la partie en gras et réécris la phrase.', 'Écris les phrases dictées par ton professeur.'],
  ['Je repère ce qui change', 'Compare chaque paire. Souligne les mots qui changent.'],
  ['Je transforme', 'Réécris la phrase en faisant le changement indiqué.', 'À toi de transformer cette deuxième phrase.'],
  ['J’utilise', 'Joue le dialogue et écris tes réponses.', 'Écris à ton tour. Utilise la règle de la leçon.'],
  ['Je mémorise', 'Lis, cache puis réécris les phrases de mémoire.'],
  ['Je vérifie', 'Complète de mémoire. Plusieurs réponses sont parfois possibles.', 'Fais le point sur tes progrès.'],
]
const vocabulary = [
  ['Je découvre', 'Observe chaque image et dis le mot.', 'Lis chaque mot à voix haute.', 'Répète les syllabes.', 'Entoure toutes les lettres demandées.', 'Recopie les mots sous les images.'],
  ['Je reconnais', 'Numérote les images à partir de la liste.', 'Relie chaque mot à son image.', 'Entoure le mot qui correspond à l’image.', 'Écoute le professeur et écris la lettre de la bonne image.', 'Le mot correspond-il à l’image ? Entoure vrai ou faux.'],
  ['Je comprends', 'Retrouve le mot à partir de sa définition.', 'Qui suis-je ? Lis les indices et écris le mot.', 'Barre le mot qui ne commence pas par la même lettre que les autres.', 'Classe les mots selon leur première lettre, voyelle ou consonne.', 'Associe chaque mot à son indice.'],
  ['Je construis', 'Relie chaque début à la bonne fin.', 'Remets les syllabes ou les groupes dans l’ordre.', '', 'Remets les lettres dans l’ordre.', 'Sépare les mots attachés.'],
  ['J’écris', 'Complète les voyelles.', 'Complète les consonnes.', 'Écris les lettres manquantes.', 'Entoure le mot bien écrit.', 'Lis, cache le modèle et écris le mot.'],
  ['Je travaille les déterminants', 'Ajoute le, la, l’ ou les.', 'Ajoute un, une ou des.', 'Remplace l’article indéfini par l’article défini.', 'Classe les noms au masculin ou au féminin.', 'Complète avec du, de la ou de l’ pour indiquer une quantité.'],
  ['Je transforme', 'Passe du masculin au féminin.', 'Passe du féminin au masculin.', 'Écris le groupe au pluriel.', 'Écris le groupe au singulier.', 'Accorde le mot entre parenthèses.'],
  ['J’utilise', 'Complète la phrase avec le bon mot.', 'Complète la phrase avec l’aide de l’image.', 'Remets les mots en ordre pour faire une phrase.', 'Réponds à la question par une phrase.', 'Écris ta propre phrase avec le mot proposé.'],
  ['Je mémorise', 'Regarde l’image et écris le mot de mémoire.', 'Écris le mot dicté par le professeur. La première lettre est donnée.', 'Écris le groupe dicté par ton professeur, avec son article.', 'Observe les mots, cache-les puis écris-les dans l’ordre.', 'Cache les autres fiches. Retrouve les mots du thème.'],
  ['Je vérifie', 'Numérote les images dans l’ordre lu par le professeur.', 'Retrouve les mots à partir des définitions, sans aide.', 'Écris les mots dictés, sans modèle.', 'Complète le texte avec les mots manquants.', 'Fais le point sur tes progrès.'],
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
  grammaire: { 'Découverte': [1,2,3,4], 'Entraînement': [5,6,7,8,9,10], 'Révision': [4,7,11,13,14,15], 'Évaluation': [9,12,14,16,17] },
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
