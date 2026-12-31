import { familyWorkshop } from '../grammaire/a1/famille'
import { grammarTarget } from '../grammaire/cibles'
import { catalogue, type Session, type Training } from './catalogue'

const grammar = [
  'La règle en exemples', 'Repérer les formes', 'Choisir la bonne forme', 'Associer les formes et les phrases',
  'Vérifier le sens des phrases', 'Remettre les groupes dans l’ordre', 'Compléter les phrases',
  'Corriger les erreurs', 'Dictée de phrases', 'Comparer deux phrases', 'Transformer une phrase',
  'Transformer sans modèle', 'Répondre en situation', 'Écrire avec la règle', 'Réécrire de mémoire',
  'Compléter de mémoire',
]
const vocabulary:Record<number,string> = {
  1:'Les mots en images', 2:'Lecture des mots', 4:'Les lettres à repérer', 6:'Numérotation des images',
  8:'Le mot juste', 10:'Vrai ou faux', 12:'Qui suis-je ?', 13:'L’intrus', 14:'Les initiales', 15:'Mots et indices',
  16:'Les moitiés de mots', 19:'Lettres en désordre', 20:'Les mots attachés', 23:'Lettres manquantes',
  24:'La bonne orthographe', 25:'Copie de mémoire', 30:'Les quantités', 35:'Les accords', 37:'Phrases en images',
  39:'Réponses en phrases', 41:'Les mots de mémoire', 42:'Dictée avec indice', 43:'Dictée avec article',
  44:'Dictée de mémoire', 45:'Les mots du thème', 46:'Les images à numéroter', 47:'Les définitions',
  3:'Lecture des syllabes', 5:'Copie des mots', 7:'Les mots et leurs images', 9:'Les images à l’écoute',
  11:'Les mots à partir des définitions', 17:'Reconstruction des mots',
  21:'Les voyelles', 22:'Les consonnes', 26:'Les articles définis', 27:'Les articles indéfinis', 28:'Les articles définis',
  29:'Le genre des noms', 31:'Du masculin au féminin', 32:'Du féminin au masculin', 33:'Le pluriel des noms', 34:'Le singulier des noms',
  36:'Les phrases à compléter', 38:'Les mots dans l’ordre', 40:'Mes propres phrases',
  48:'Dictée de mots', 49:'Le texte à compléter', 50:'Bilan du cours', 51:'Choisir la bonne situation',
}

const identityTitles:Record<number,string> = {
  1:'Répondre aux questions', 2:'Le sujet et le verbe', 3:'Trouver la question', 4:'Associer les formes',
  7:'Les mots dans l’ordre',
}

export function exerciseTitle(subject:Training['subject'],id:number,unit?:string) {
  if (subject==='grammaire') {
    if (unit==='identite' && identityTitles[id]) return identityTitles[id]
    if (unit==='meteo' && [4,7,16].includes(id))
      return id===4 ? 'Associer les formules météo' : id===7 ? 'Compléter les bulletins' : 'Annoncer le temps sans aide'
    if (unit==='portrait' && [4,7,16].includes(id))
      return id===4 ? 'Classer les détails du portrait' : id===7 ? 'Écrire les légendes' : 'Décrire une personne sans aide'
    if (unit==='heureInvitation' && [4,7,16].includes(id))
      return id===4 ? 'Associer les heures aux cadrans' : id===7 ? 'Lire les aiguilles et compléter' : 'Donner le rendez-vous sans aide'
    const atelier=unit && familyWorkshop(unit,id)
    if (atelier) return atelier[0]
    const target=unit && grammarTarget(unit)
    if (target && id===2) return 'Repérer '+target.focus
    if (target && id===9) return 'Dictée · '+target.focus
    return grammar[id-1]
  }
  return vocabulary[id]
}

export function trainingTitle({tasks}:Session,training?:Training,unit?:string) {
  if (tasks.some(t=>t.id===31) && tasks.some(t=>t.id===32)) return 'Le masculin et le féminin'
  if (tasks.some(t=>t.id===33) && tasks.some(t=>t.id===34)) return 'Le pluriel et le singulier'
  if (tasks.some(t=>t.id===21) && tasks.some(t=>t.id===22)) return 'Les voyelles et les consonnes'
  if (training?.sequence && tasks.some(t=>t.id===27) && tasks.some(t=>t.id===28)) return 'Les articles définis et indéfinis'
  const subject = training?.subject ?? 'vocabulaire'
  return tasks.map(({id})=>exerciseTitle(subject,id,unit) ??
    catalogue(subject).flatMap(s=>s.titles).find(t=>t.id===id)?.title ?? 'Exercice').join(' · ')
}
