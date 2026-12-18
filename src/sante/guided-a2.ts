import { studyLessonItems, studyParagraph, studyWords } from '@/francais/study-lesson'
import type { TcfExercise } from '@/tcf/types'

// L’enregistrement d’origine reste disponible en B1. En A2 on écoute pour
// repérer deux faits concrets. Les choix et les corrigés sont propres à cette tâche.
type Question = [prompt: string, answer: string, other: string]
const listening: Record<string, [focus: string, first: Question, second: Question]> = {
  'maladies-co-b1': ['les deux façons de prévenir l’école',
    ['Comment Thomas peut-il avoir une réponse tout de suite ?', 'En téléphonant.', 'En envoyant une lettre.'],
    ['Pourquoi Lila préfère-t-elle écrire ?', 'Elle peut relire son message.', 'Elle a perdu son téléphone.']],
  'soins-co-edito-065-b1': ['un reportage en France. Les numéros cités concernent la France',
    ['De quoi parlent les personnes ?', 'Des numéros d’urgence.', 'Des horaires de la pharmacie.'],
    ['Quel numéro la journaliste cite-t-elle en premier ?', 'Le 112.', 'Le 18.']],
  'pharmacie-co-edito-064-b1': ['la demande du client',
    ['Quel problème le client décrit-il ?', 'Il a le nez bouché.', 'Il a mal au genou.'],
    ['Pourquoi vient-il à la pharmacie ?', 'Il veut un conseil avant son rendez-vous.', 'Il cherche ses lunettes.']],
  'alimentation-co-b1': ['la réservation des repas',
    ['Que font certains élèves ?', 'Ils oublient de réserver.', 'Ils arrivent un jour trop tôt.'],
    ['Pour qui veut-on garder des repas ?', 'Pour les élèves sans réservation.', 'Pour les parents des élèves.']],
  'alimentation-co-edito-053-b1': ['les plats de Karim',
    ['Combien de couscous propose Karim ?', 'Trois.', 'Cinq.'],
    ['Quel poisson peut-il ajouter ?', 'Du saumon.', 'Du thon.']],
  'alimentation-co-edito-055-b1': ['le repas entre amis',
    ['Comment Mattéo trouve-t-il les plats du fast-food ?', 'Trop gras.', 'Trop chers.'],
    ['Quel dessert Lison nomme-t-elle ?', 'Un fondant au chocolat.', 'Une tarte aux pommes.']],
  'alimentation-co-edito-057-b1': ['le restaurant présenté à la radio',
    ['Qui dirige le restaurant ?', 'Claire Vallée.', 'Karim Chehab.'],
    ['Combien d’étoiles reçoit le restaurant ?', 'Deux.', 'Quatre.']],
  'sante-mentale-co-b1': ['le premier contact avec le point d’écoute',
    ['Que cherchent certaines personnes ?', 'À qui parler.', 'Où faire du sport.'],
    ['Que demande le formulaire ?', 'Un contact et des horaires possibles.', 'Une photo et une signature.']],
  'sante-mentale-co-animaux-b1': ['le rôle des animaux dans ce centre',
    ['Quel est le but de ces rencontres ?', 'Réduire le stress.', 'Apprendre à lire.'],
    ['Pourquoi la présence de l’animal rassure-t-elle ?', 'Il ne juge pas la personne.', 'Il connaît son prénom.']],
  'bien-etre-co-b1': ['les activités dans la salle commune',
    ['Pourquoi certains élèves viennent-ils jouer ?', 'Pour faire connaissance.', 'Pour gagner un prix.'],
    ['Que propose le conseil ?', 'Deux horaires dans la même salle.', 'Un jeu dans chaque classe.']],
  'bien-etre-co-sport-b1': ['les activités de Daniel',
    ['Quels sports pratique Daniel ?', 'La course et le vélo.', 'Le football et le ski.'],
    ['Comment se sent-il après le sport ?', 'Plus détendu.', 'Plus inquiet.']],
  'bien-etre-co-ecrans-b1': ['la télévision le soir',
    ['Pourquoi beaucoup de gens regardent-ils la télévision ?', 'Pour se détendre et s’informer.', 'Pour travailler.'],
    ['Pourquoi éteindre la télévision le soir selon le document ?', 'Pour mieux dormir.', 'Pour faire le ménage.']],
  'bien-etre-co-edito-033-b1': ['la scène racontée par Juliette',
    ['Où se passe la scène ?', 'Dans une épicerie.', 'Dans une gare.'],
    ['Que fait la cliente ?', 'Elle cherche un produit sans le trouver.', 'Elle rend un article cassé.']],
  'bien-etre-co-edito-045-b1': ['le temps passé sur les applications',
    ['Combien de temps Eva passait-elle sur les applications par jour ?', 'Cinq heures.', 'Une heure.'],
    ['Pourquoi quitte-t-elle les réseaux sociaux ?', 'Elle y passe trop de temps.', 'Son téléphone est cassé.']],
  'bien-etre-co-edito-062-b1': ['la pause de Victor',
    ['De quoi Victor manque-t-il ?', 'De sommeil.', 'De travail.'],
    ['Que propose le bar ?', 'Une sieste.', 'Un cours de danse.']],
  'stress-co-b1': ['la préparation de l’oral',
    ['Comment Julie se prépare-t-elle ?', 'Elle relit ses notes au calme.', 'Elle regarde un film.'],
    ['Que souhaite Bilal ?', 'Plus de temps pour répéter.', 'Une autre salle.']],
  'stress-co-controle-b1': ['le contrôle de Lilian',
    ['Dans quelle matière a-t-il un contrôle ?', 'En histoire.', 'En français.'],
    ['Pourquoi a-t-il peu de temps pour réviser ?', 'Il garde sa petite sœur.', 'Il va à un cours de musique.']],
  'stress-co-charge-scolaire-b1': ['la journée de travail des élèves',
    ['Quel problème peut poser une longue journée ?', 'Une grande fatigue.', 'Un retard de train.'],
    ['Quelle activité manque parfois aux élèves ?', 'Le sport.', 'Les courses.']],
}

export function guidedListening(id: string, source: TcfExercise): TcfExercise {
  const lesson = listening[id]
  if (!lesson || source.competence !== 'CO' || source.type_exercice !== 'complet') return source
  const [focus, ...questions] = lesson
  return {
    ...source, id: source.id + '-fle-a2', niveau: 'A1-A2',
    consigne: 'Écoute deux fois. Repère les informations sur ' + focus + '. Coche une réponse par question.',
    questions: questions.map(([enonce, answer, other]) => ({
      enonce, type_reponse: 'qcm_texte', points: 1, melanger: true,
      choix: [answer, other].map((texte, i) => ({ id: String(i + 1), texte, correct: !i })),
      formes: { lignes: { nb_lignes: 1, reponse_modele: answer } },
    })),
  }
}

const workshops = {
  'sante-mentale-theorie-b1': {
    title: 'Demander un entretien en privé', need: 'Je veux parler à une personne de confiance.',
    words: [['En privé', 'Sans les autres élèves.'], ['Disponible', 'Qui a du temps maintenant ou plus tard.']],
    scene: 'Au point d’écoute, Lina hésite à parler devant les autres. Elle demande un endroit calme.',
    model: '« Est-ce que je peux vous parler en privé ? » — « Oui, à 14 h dans mon bureau. »',
    question: 'Lina ne peut pas venir à 14 h. Que peut-elle demander ?', reply: 'Est-ce que vous êtes disponible demain matin ?',
    check: 'Je peux demander un autre moment sans expliquer mon problème au groupe.',
  },
  'bien-etre-theorie-b1': {
    title: 'Expliquer un besoin dans la salle commune', need: 'Je dis comment je me sens et je propose une solution.',
    words: [['Fatigué', 'Qui a besoin de repos.'], ['Une pause', 'Un moment pour arrêter une activité.']],
    scene: 'Les amis de Noé jouent dans la salle commune. Il aimerait se reposer un moment.',
    model: '« Je suis fatigué. Est-ce qu’on peut baisser la musique ? » — « Oui, bien sûr. »',
    question: 'Ses amis veulent continuer à jouer. Que peut proposer Noé ?', reply: 'Je vais faire une pause dans la salle calme. Je reviens après.',
    check: 'Je nomme mon besoin et je cherche une solution avec les autres.',
  },
  'stress-theorie-b1': {
    title: 'Préparer un oral avec un camarade', need: 'Je peux dire ce qui me stresse et demander une aide précise.',
    words: [['Répéter', 'S’entraîner avant de parler au groupe.'], ['Une note', 'Un mot écrit pour se souvenir d’une idée.']],
    scene: 'Mila doit parler devant la classe. Elle a peur d’oublier le début de son exposé.',
    model: '« Je suis stressée. Tu peux m’écouter une fois ? » — « Oui, à la pause. »',
    question: 'Mila veut garder quelques mots devant elle. Que demande-t-elle ?', reply: 'Est-ce que je peux garder mes notes ?',
    check: 'Je peux demander un essai ou une aide avant l’oral.',
  },
}

export function guidedTheory(id: string) {
  if (!Object.hasOwn(workshops, id)) return
  const w = workshops[id as keyof typeof workshops]
  return { instruction: w.title, items: studyLessonItems(w.title, [
    { role: 'objective', blocks: [studyParagraph(w.need)] },
    { role: 'words', blocks: [studyWords(w.words.map(([term, meaning]) => [term!, meaning!]))] },
    { role: 'discovery', blocks: [studyParagraph(w.scene)] },
    { role: 'example', blocks: [studyParagraph(w.model)] },
    { role: 'practice', blocks: [{ kind: 'practice', instruction: 'Jouez la scène à deux.', items: [
      { prompt: w.question, answer: w.reply, explanation: w.check },
    ] }] },
    { role: 'summary', blocks: [studyParagraph(w.check)] },
  ]) }
}
