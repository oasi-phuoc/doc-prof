import { greetingWords } from '../salutations'
import { ateliers } from './atelier'
import { lessons } from './salutations'
import type { Scenario, Session } from './parcours'

export type GreetingId = keyof typeof lessons

// Les deux séances ont un objectif observable et une tâche finale propres au récit.
const targets:Record<GreetingId,{
  clue:string, first:string, second:string, verify:string, field:string
}> = {
  ecole:{
    clue:'Nora est encore à la porte, son sac sur le dos.',
    first:'Distinguer les deux lieux et choisir comment saluer Madame Roy puis Sam.',
    second:'Prendre congé de la professeure, retrouver Sam et convenir d’une autre sortie.',
    verify:'Nora dit « vous » à Madame Roy et « tu » à Sam. Le groupe repère le changement de lieu.',
    field:'Avec ma professeure, je peux dire « Bonjour Madame, vous allez bien ? ».',
  },
  visiteur:{
    clue:'Joseph est seul avec son enveloppe. Il cherche encore son chemin.',
    first:'Comprendre ce que cherche Joseph et retrouver le guichet et les horaires sur l’avis.',
    second:'Guider Joseph et proposer une solution si le guichet est encore fermé.',
    verify:'Le visiteur sait où déposer son enveloppe et peut citer un horaire possible.',
    field:'Exemple · L’accueil ouvre à 9 h. Est-ce que je peux venir sans rendez-vous ?',
  },
  nouvelles:{
    clue:'Lucas regarde la chaise vide avant d’appeler Elena.',
    first:'Distinguer la première photo reçue de celle qu’Elena demande dans son message.',
    second:'Proposer une aide précise à Elena et respecter son souhait de terminer l’appel.',
    verify:'L’élève retrouve le numéro de l’exercice et explique pourquoi il faut une autre photo.',
    field:'Salut ! Tu veux une photo du cours ? Tu peux me répondre plus tard.',
  },
  fermeture:{
    clue:'Amina regarde l’horloge. Les visiteurs sont encore assis.',
    first:'Comprendre les heures de fermeture et distinguer le soir du départ du jour du retour.',
    second:'Annoncer la fermeture à deux visiteurs et fixer un retour compatible avec les horaires.',
    verify:'Les élèves distinguent la fermeture du jeudi à 18 h de celle du vendredi à 16 h.',
    field:'Exemple · La bibliothèque ferme à 18 h. Excusez-moi, nous allons fermer.',
  },
  amis:{
    clue:'Jo retrouve Lin et Ali à la porte. Ils ne sont pas encore assis.',
    first:'Repérer à qui Jo parle et distinguer le « vous » de politesse du « vous » pluriel.',
    second:'Demander une autorisation, présenter Lin et Ali et trouver deux places ensemble.',
    verify:'L’élève peut dire qui est désigné par « vous » dans deux répliques différentes.',
    field:'À la boulangerie, je peux dire « Bonjour Monsieur, je vous présente mon amie Lin ».',
  },
}

function sessions(id:GreetingId):Session[] {
  const s=lessons[id], a=ateliers[id], goal=targets[id]
  return [
    {
      title:'Comprendre et choisir ses mots',
      goal:goal.first,
      material:'Feuilles 1 à 5, images, carnet et dialogue de la dernière page du guide.',
      steps:[
        [10,'Observer',s.observe,'Montrer les personnes et les objets. Mimer une action.','Groupe · oral · F1'],
        [10,'Classer','Demander un indice pour la première et la dernière image.','Ordonner les quatre scènes. Raconter à trois voix.','Trios · oral · F1'],
        [10,'Choisir','Recueillir les acquis et faire choisir une priorité.','Cocher les acquis et expliquer son choix à un pair.','Duos · oral · F2'],
        [10,'Nommer','Lire les indices puis masquer les mots.','Associer les quatre images aux mots et aux indices.','Duos · écrit · F2'],
        [15,'Écouter',s.listening,'Identifier les personnes, puis relever les détails à la seconde écoute.','Seul · écoute · F3'],
        [10,'Distinguer','Dicter les trois expressions du guide, hors dialogue.','Entourer et vérifier avec « Vous avez dit… ? ».','Duos · écoute · F3'],
        [15,'Lire',s.document,'Souligner un indice et justifier la réponse à la dernière question.','Duos · lecture · F4'],
        [10,'Adapter','Changer de destinataire. Faire entendre les deux formes du verbe.','Choisir « tu » ou « vous » et reformuler une question.','Duos · oral · F5'],
      ],
      support:'Proposer deux images à la fois et accepter une réponse par geste avant la phrase.',
      challenge:'Cacher la règle. Reprendre une question de la feuille 5 en changeant de personne.',
      check:goal.verify,
    },
    {
      title:'Interagir et agir seul',
      goal:goal.second,
      material:'Feuilles 1, 2 et 4 à 10, cartes découpées. '+s.material,
      steps:[
        [10,'Rappeler','Montrer deux scènes. Redonner le début de la première réplique.','Identifier les interlocuteurs et choisir une salutation.','Duos · oral · F1 et 5'],
        [15,'Écrire','Faire comparer le brouillon au document. Laisser relire à deux.','Corriger les erreurs et rédiger un court message.','Seul puis duos · F4 et 6'],
        [10,'Ordonner','Faire justifier la première réplique. Masquer la suite.','Rétablir le dialogue puis modifier la réponse.','Duos · lecture · F7'],
        [10,'Préparer','Faire repérer une erreur et demander une confirmation.','Préparer les répliques, rectifier un détail puis cacher les aides.','Duos · écrit · F8'],
        [15,'Jouer','Distribuer les cartes. Confier l’imprévu à la personne C.','Jouer sans lire. C relève une phrase réussie.','Trios · oral · F9'],
        [10,'Réagir',s.game,'Changer de rôle. Réagir à l’imprévu et vérifier la décision.','Trios · oral · F9'],
        [10,'Transférer','Changer de partenaire et retirer les cartes.','Jouer la nouvelle scène et noter une phrase utile.','Duos · oral · F10'],
        [10,'Évaluer','Faire reprendre l’objectif initial. Demander un exemple.','Comparer les deux bilans et choisir le prochain défi.','Seul · F2 et 10'],
      ],
      support:s.help,
      challenge:a.challenge,
      check:a.success+' Faire redire la décision aux deux partenaires.',
    },
  ]
}

export function greetingScenario(id:GreetingId):Scenario {
  const s=lessons[id], a=ateliers[id]
  return {
    theme:'Les salutations',
    start:s.start, scenes:s.scenes, order:s.order, firstClue:targets[id].clue,
    goals:s.goals, priority:'Je veux apprendre à '+s.objective,
    words:a.lexicon.map(word=>{
      const entry=greetingWords.find(item=>item.word===word)!
      return [entry.word,entry.image,entry.clue]
    }),
    listening:{
      scene:s.listenImage, script:s.script, questions:[...s.listen,a.detail],
      expressions:true, choices:a.sounds.map(([choices])=>choices), dictation:a.sounds.map(([,answer])=>answer),
    },
    reading:s.read, forms:[...s.forms,a.more],
    help:s.words.join('　·　')+'\n'+s.help, focus:s.focus,
    partner:a.mistake[0], reply:a.mistake[1], success:s.forms[0][1],
    cards:a.cards, roles:s.roles, observation:s.check,
    twist:s.twist, twistFor:a.twistFor, outcome:s.outcome,
    transfer:{image:'fle/fide/'+id+'-transfert',alt:s.transfer,task:s.transfer,model:s.example},
    field:s.field,fieldQuestion:targets[id].field,
    sessions:sessions(id), criteria:s.criteria, follow:s.follow,
  }
}
