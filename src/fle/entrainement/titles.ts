import { catalogue, type Session, type Training } from './catalogue'

const grammar = [
  'La règle en exemples', 'Repérer les formes', 'Choisir la bonne forme', 'Associer les formes et les phrases',
  'Vérifier le sens des phrases', 'Remettre les groupes dans l’ordre', 'Compléter les phrases',
  'Corriger les erreurs', 'Dictée de phrases', 'Comparer deux phrases', 'Transformer une phrase',
  'Transformer une autre phrase', 'Dialogue à deux', 'Écrire avec la règle', 'Réécrire de mémoire',
  'Compléter de mémoire', 'Bilan de grammaire',
]
const vocabulary:Record<number,string> = {
  3:'Lecture des syllabes', 5:'Copie des mots', 7:'Les mots et leurs images', 9:'Les images à l’écoute',
  11:'Les mots à partir des définitions', 17:'Reconstruction des mots',
  21:'Les voyelles', 22:'Les consonnes', 26:'Les articles définis', 27:'Les articles indéfinis', 28:'Les articles définis',
  29:'Le genre des noms', 31:'Du masculin au féminin', 32:'Du féminin au masculin', 33:'Le pluriel des noms', 34:'Le singulier des noms',
  36:'Les phrases à compléter', 38:'Les mots dans l’ordre', 40:'Mes propres phrases',
  48:'Dictée de mots', 49:'Le texte à compléter', 50:'Bilan de vocabulaire',
}

export function trainingTitle({tasks}:Session,training?:Training) {
  if (tasks.some(t=>t.id===31) && tasks.some(t=>t.id===32)) return 'Le masculin et le féminin'
  if (tasks.some(t=>t.id===33) && tasks.some(t=>t.id===34)) return 'Le pluriel et le singulier'
  if (tasks.some(t=>t.id===21) && tasks.some(t=>t.id===22)) return 'Les voyelles et les consonnes'
  if (training?.sequence && tasks.some(t=>t.id===27) && tasks.some(t=>t.id===28)) return 'Les articles définis et indéfinis'
  const subject = training?.subject ?? 'vocabulaire'
  return tasks.map(({id})=>(subject==='grammaire' ? grammar[id-1] : vocabulary[id]) ??
    catalogue(subject).flatMap(s=>s.titles).find(t=>t.id===id)?.title ?? 'Exercice').join(' · ')
}
