export const healthPages = {
  healthWords: 'Observer et nommer',
  healthForms: 'Construire une phrase utile',
  healthExchange: 'Préparer un échange à deux',
} as const
export type HealthPage = keyof typeof healthPages
export const isHealthPage = (view: string): view is HealthPage => Object.hasOwn(healthPages, view)
export const healthCourse = [...Object.keys(healthPages), 'task']

type HealthUnit = {
  goal: string
  starter: string
  words: [name: string, image: string][]
  identify: [clue: string, word: number][]
  reminder: string
  rule: [string, string][]
  choices: string[]
  gaps: [start: string, answer: string, end: string][]
  error: [string, string]
  scene: string
  dialogue: string[]
  roles: [string, string]
  trace: [string, string]
  transfer: string
  criteria: string
  // Trois mots à lire, trois images à retrouver, puis trois phrases à illustrer.
  practice: [word: string, sentence: string][]
  exchanges: [prompt: string, answer: string, distractor: string, other: string][]
}

export const healthUnits: Record<string, HealthUnit | undefined> = {
  'a1-l13': {
    practice: [
      ['la tête', 'Je pose la tête sur un coussin.'], ['le ventre', 'J’ai mal au ventre.'], ['le dos', 'Je montre mon dos.'],
      ['le genou', 'Je plie le genou droit.'], ['la main', 'Je montre ma main gauche.'], ['l’oreille', 'Je touche mon oreille.'],
      ['le bras', 'Je lève le bras.'], ['la jambe', 'Je tends la jambe.'], ['l’épaule', 'Je hausse les épaules.'],
    ],
    exchanges: [
      ['Où avez-vous mal ?', 'Au genou droit.', 'À 9 h 15.', 'Depuis hier.'],
      ['Depuis quand avez-vous mal ?', 'Depuis dimanche.', 'Au bras.', 'Au cabinet.'],
      ['Pouvez-vous venir jeudi matin ?', 'Oui, à 9 h.', 'À la tête.', 'C’est mon frère.'],
    ],
    goal: 'Montrer une douleur, la nommer et obtenir un rendez-vous.',
    starter: 'Montrez un genou sur un dessin. Demandez « Où avez-vous mal ? ». Acceptez d’abord un geste.',
    words: [['le genou', 'fle/parcours/sante-genou'], ['la main', 'grammaire/fle/parcours/a2-mot-main'],
      ['l’oreille', 'fle/parcours/sante-oreille'], ['les dents', 'fle/parcours/sante-dents']],
    identify: [['Je m’en sers pour entendre.', 2], ['Je les utilise pour manger.', 3], ['Je le plie pour monter une marche.', 0]],
    reminder: 'La main est une partie du corps. La douleur est ce que je ressens.',
    rule: [['le genou → au', 'J’ai mal au genou.'], ['la main → à la', 'J’ai mal à la main.'],
      ['l’oreille → à l’', 'J’ai mal à l’oreille.'], ['les dents → aux', 'J’ai mal aux dents.']],
    choices: ['au', 'à la', 'à l’', 'aux'],
    gaps: [['J’ai mal', 'à la', 'main gauche.'], ['Tu as mal', 'aux', 'dents ?'],
      ['Il a mal', 'au', 'genou droit.'], ['Elle a mal', 'à l’', 'oreille.']],
    error: ['J’ai mal à le bras.', 'J’ai mal au bras.'],
    scene: 'Sam a mal à la main depuis hier. Sam téléphone au cabinet.',
    dialogue: ['Bonjour. Je voudrais un rendez-vous.', 'Bonjour. Où avez-vous mal ?', 'À la main, depuis hier.', 'Je peux vous recevoir à 10 h.'],
    roles: ['Tu es Sam. Tu peux venir seulement le matin. Demande une heure et répète-la.',
      'Tu travailles au cabinet. Propose mardi à 10 h ou à 16 h. Demande où Sam a mal.'],
    trace: ['Note la partie du corps, le jour et l’heure.', 'La main. Mardi à 10 h.'],
    transfer: 'Au cabinet dentaire, dire « J’ai mal aux dents » et demander une autre heure.',
    criteria: 'La personne indique la zone, choisit une heure possible et la confirme.',
  },
  'a1-l14': {
    practice: [
      ['le sirop', 'Le sirop est dans un flacon.'], ['la bouillotte', 'Je voudrais une bouillotte.'], ['le médecin', 'Le médecin signe le document.'],
      ['la pharmacie', 'Je cherche la pharmacie de garde.'], ['la toux', 'La toux me gêne la nuit.'], ['le pansement', 'La boîte contient un pansement.'],
      ['l’ordonnance', 'Je dois apporter mon ordonnance.'], ['la carte d’assurance', 'Il faut montrer ma carte d’assurance.'],
      ['la boîte de médicaments', 'Je dois garder la boîte de médicaments.'],
    ],
    exchanges: [
      ['Quel est votre numéro de commande ?', 'C’est le 42.', 'Je viens demain.', 'Au comptoir bleu.'],
      ['Vous avez votre ordonnance ?', 'Oui, la voici.', 'À 15 h.', 'Je m’appelle Marc.'],
      ['Je n’ai pas compris. Vous pouvez répéter ?', 'Oui. Attendez ici.', 'Je viens à pied.', 'Elle a mal au dos.'],
    ],
    goal: 'Retirer une commande et faire répéter une consigne à la pharmacie.',
    starter: 'Montrez une ordonnance fictive. Demandez « Où aller avec ce papier ? ». Faites distinguer le lieu et le document.',
    words: [['la pharmacie', 'sante/theorie/detourees/lieu-pharmacie'], ['l’ordonnance', 'fle/parcours/sante-ordonnance'],
      ['la carte d’assurance', 'grammaire/fle/parcours/a2-mot-carte-dassurance'], ['le pansement', 'tcf/co/qcm/ecoutes-a1/064-c-pansement']],
    identify: [['Le médecin écrit sur ce document.', 1], ['C’est le lieu où je retire ma commande.', 0], ['Je la montre pour donner mon numéro d’assurance.', 2]],
    reminder: 'Je peux demander à la personne au comptoir de répéter ou d’écrire la consigne.',
    rule: [['Il faut + une action', 'Il faut prendre un ticket.'], ['Je dois + une action', 'Je dois attendre mon tour.'],
      ['Vous devez + une action', 'Vous devez garder le ticket.'], ['Tu dois + une action', 'Tu dois montrer la carte.']],
    choices: ['dois', 'devez', 'faut'],
    gaps: [['Je', 'dois', 'prendre un ticket.'], ['Il', 'faut', 'attendre ici.'], ['Vous', 'devez', 'montrer votre carte.'], ['Tu', 'dois', 'donner ton nom.']],
    error: ['Je dois prends un ticket.', 'Je dois prendre un ticket.'],
    scene: 'Léa vient chercher sa commande. Elle ne comprend pas le numéro.',
    dialogue: ['Bonjour. Je viens chercher ma commande.', 'Voici votre ticket. Vous avez le numéro seize.', 'Vous pouvez répéter le numéro ?', 'Seize. Je vous écris 16.'],
    roles: ['Tu joues Léa. Demande ton numéro et le lieu où attendre. Fais répéter le numéro.',
      'Tu travailles à la pharmacie. Donne le numéro 16. Demande à Léa d’attendre près de la porte.'],
    trace: ['Écrivez le numéro et le lieu.', 'Numéro 16. Près de la porte.'],
    transfer: 'Changer le numéro. Faire reformuler la consigne sans montrer le ticket.',
    criteria: 'La personne identifie les documents demandés et vérifie une information.',
  },
  'a2-l15': {
    practice: [
      ['le médecin', 'Je téléphone au médecin pour un rendez-vous.'], ['la fièvre', 'J’ai de la fièvre depuis hier.'],
      ['la toux', 'La toux me réveille la nuit.'],
      ['la cheville', 'Je me suis fait mal à la cheville.'], ['le dentiste', 'Le dentiste examine mes dents.'],
      ['la carte d’assurance', 'Je présente ma carte d’assurance à l’accueil.'],
      ['l’ordonnance', 'Il faut que je garde mon ordonnance.'], ['le pansement', 'Il faut que je change mon pansement.'],
      ['le genou', 'Il faut que le médecin examine mon genou.'],
    ],
    exchanges: [
      ['Depuis quand toussez-vous ?', 'Depuis deux jours.', 'Deux fois par jour.', 'Dans deux jours.'],
      ['Le lieu change. Et l’heure ?', 'Nous gardons 15 h.', 'C’est rue du Lac.', 'Au premier étage.'],
      ['Que faut-il que j’apporte ?', 'Votre carte d’assurance.', 'Le bus 6.', 'À l’accueil.'],
    ],
    goal: 'Décrire des symptômes et faire confirmer un changement de cabinet.',
    starter: 'Faites montrer le cou sur une silhouette. Demandez ce que veut dire « avoir mal à la gorge ». Distinguez le lieu et la sensation.',
    words: [['la gorge', 'fle/parcours/sante-gorge'], ['la toux', 'grammaire/fle/parcours/a2-mot-toux'],
      ['la fièvre', 'grammaire/fle/parcours/a2-mot-fievre'], ['la fatigue', 'grammaire/theorie/source/etre-fatiguee']],
    identify: [['Je tousse souvent.', 1], ['Je suis très fatigué.', 3], ['J’ai mal quand j’avale.', 0]],
    reminder: 'Je dis ce que je ressens et depuis quand. Je n’ai pas besoin de connaître le nom de la maladie.',
    rule: [['Depuis + un moment', 'Je tousse depuis lundi.'], ['Depuis + une durée', 'J’ai mal depuis deux jours.'],
      ['Aller → que j’aille', 'Il faut que j’aille au cabinet.'], ['Apporter → que vous apportiez', 'Il faut que vous apportiez la carte.']],
    choices: ['depuis', 'aille', 'apportiez', 'confirme'],
    gaps: [['J’ai mal à la gorge', 'depuis', 'hier.'], ['Il faut que j’', 'aille', 'au cabinet.'],
      ['Il faut que vous', 'apportiez', 'votre carte.'], ['Il faut que je', 'confirme', 'mon rendez-vous.']],
    error: ['Il faut que je vais au cabinet.', 'Il faut que j’aille au cabinet.'],
    scene: 'Le cabinet a changé d’adresse. Yara téléphone pour vérifier son rendez-vous.',
    dialogue: ['Bonjour. Mon rendez-vous est bien à 11 h ?', 'Oui, mais au 8, rue du Parc.', 'Je répète. Au 8, rue du Parc, à 11 h ?', 'Oui. Prenez votre carte d’assurance.'],
    roles: ['Tu joues Yara. Tu tousses depuis lundi. Précise le problème. Vérifie l’heure et la nouvelle adresse.',
      'Tu travailles à l’accueil. Le rendez-vous est à 11 h au 8, rue du Parc. Demande la carte d’assurance.'],
    trace: ['Confirme le rendez-vous par message.', 'Bonjour, je confirme ma venue à 11 h au 8, rue du Parc. Yara'],
    transfer: 'Au cabinet dentaire, faire déplacer un rendez-vous et demander une confirmation écrite.',
    criteria: 'La personne précise le début du problème et vérifie ce qui change et ce qui reste identique.',
  },
  'a2-l19': {
    practice: [
      ['la promenade', 'Je fais une promenade pour me détendre.'], ['le dessin', 'Le dessin m’aide à me concentrer.'],
      ['la musique', 'La musique douce me calme.'],
      ['le livre', 'Je lis un livre pendant ma pause.'], ['le jardin', 'Je cherche un banc dans le jardin.'],
      ['la fenêtre', 'Je ferme la fenêtre pour avoir moins de bruit.'],
      ['le yoga', 'J’apprends à faire du yoga.'], ['la lecture', 'Je décide de faire une pause lecture.'],
      ['la danse', 'Je commence à prendre des cours de danse.'],
    ],
    exchanges: [
      ['Qu’est-ce qui te gêne pour préparer ton oral ?', 'Le bruit dans la salle.', 'À la pause.', 'Depuis dix minutes.'],
      ['Où peut-on répéter au calme ?', 'À la bibliothèque.', 'Après le cours.', 'Trois minutes.'],
      ['De quoi as-tu besoin avant de commencer ?', 'De faire une pause.', 'Depuis hier matin.', 'À 11 h 30.'],
    ],
    goal: 'Exprimer un besoin et convenir d’un moment pour parler ou répéter.',
    starter: 'Présentez un personnage qui prépare un oral dans le bruit. Faites proposer deux lieux pour répéter au calme.',
    words: [['la pause', 'sante/pause-endroit-calme'], ['le point d’écoute', 'sante/premiere-visite-point-ecoute'],
      ['l’exposé', 'sante/repeter-un-expose'], ['la bibliothèque', 'tcf/co/bg/bibliotheque']],
    identify: [['Je m’arrête quelques minutes pour me reposer.', 0], ['Je présente un sujet devant la classe.', 2],
      ['J’y vais pour parler de ce qui me préoccupe, en privé.', 1]],
    reminder: 'Je peux dire ce dont j’ai besoin sans raconter ma vie privée.',
    rule: [['J’apprends à', 'J’apprends à parler lentement.'], ['Je décide de', 'Je décide de faire une pause.'],
      ['Je commence à', 'Je commence à lire mes notes.'], ['J’ai besoin de', 'J’ai besoin de répéter.']],
    choices: ['à', 'de', 'd’'],
    gaps: [['Mila commence', 'à', 'lire.'], ['J’ai besoin', 'de', 'faire une pause.'],
      ['Nous apprenons', 'à', 'parler en groupe.'], ['Il décide', 'd’', 'éteindre son téléphone.']],
    error: ['J’ai besoin à répéter.', 'J’ai besoin de répéter.'],
    scene: 'Noé prépare un exposé. Il veut demander un essai à son professeur.',
    dialogue: ['Bonjour. Je voudrais vous parler en privé.', 'Bien sûr. De quoi as-tu besoin ?', 'J’ai besoin de répéter avant mon oral.', 'On peut faire un essai à la pause.'],
    roles: ['Tu joues Noé. La salle est bruyante. Demande un espace calme pour répéter pendant dix minutes.',
      'Tu joues le professeur. Propose la salle 4 à 9 h ou la bibliothèque à 11 h. Confirmez ensemble le lieu.'],
    trace: ['Note la demande, le lieu et l’heure que vous avez choisis.', 'Je voudrais répéter dix minutes dans la salle 4 à 9 h.'],
    transfer: 'Au point d’écoute, demander un entretien en privé et convenir d’un autre horaire.',
    criteria: 'La personne exprime un besoin, formule une demande et confirme un accord.',
  },
}
