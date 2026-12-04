import type { TcfPoImageInteraction, TcfReplique } from '@/tcf/types'

type Scene = {
  id: string
  titre: string
  image: string
  description: string
  lieu: string
  candidat: string
  interlocuteur: string
  tache: string
  dialogue: readonly (readonly [examinateur: string, eleve: string])[]
}

const scenes: readonly Scene[] = [
  {
    id: 'rampe-bus', titre: 'Monter dans le bus avec un fauteuil', image: 'societe/po/a2/rampe-bus.webp',
    description: 'Une femme en fauteuil est près d’un bus. Le conducteur lui montre la rampe ouverte entre le bus et le trottoir.',
    lieu: 'à un arrêt de bus', candidat: 'une passagère en fauteuil', interlocuteur: 'le conducteur',
    tache: 'vérifier si vous pouvez monter, demander où vous installer et prévenir le conducteur de votre arrêt',
    dialogue: [
      ['Bonjour, je vous laisse la rampe ouverte. Vous montez ici ?', 'Oui, merci. Puis-je avancer tout droit ? À quelle place dois-je m’installer ?'],
      ['Il y a une place à droite. Vous descendez où ?', 'Je descends à la gare. Pouvez-vous y rouvrir la rampe, s’il vous plaît ?'],
    ],
  },
  {
    id: 'funiculaire', titre: 'Vérifier le retour en funiculaire', image: 'societe/po/a2/funiculaire.webp',
    description: 'Deux voyageurs parlent avec une agente sur le quai. La porte du funiculaire est ouverte et la voie descend vers la vallée.',
    lieu: 'à la station haute du funiculaire', candidat: 'un voyageur', interlocuteur: 'l’agente de la station',
    tache: 'connaître l’heure de la dernière descente et demander quoi prendre si vous la manquez',
    dialogue: [
      ['Bonjour, je peux vous renseigner ?', 'Oui, à quelle heure part le dernier funiculaire pour le village ?'],
      ['Le dernier départ est à 18 h 45.', 'Si nous le manquons, est-ce qu’un bus descend au village ? Où est l’arrêt ?'],
    ],
  },
  {
    id: 'casiers', titre: 'Ouvrir un casier à bagages', image: 'societe/po/a2/casiers.webp',
    description: 'Dans le hall de la gare, une voyageuse tient un ticket. Un employé lui montre un casier ouvert près d’une valise.',
    lieu: 'près des casiers à bagages', candidat: 'une voyageuse', interlocuteur: 'l’employé de la gare',
    tache: 'choisir un casier pour votre valise et vérifier comment la récupérer le soir',
    dialogue: [
      ['Cette valise est à vous ? Elle entrera dans ce grand casier.', 'Oui. Est-ce que je peux laisser la valise ici jusqu’à 20 h ?'],
      ['Oui, le hall ferme à 23 h. Gardez le ticket.', 'Merci. Où dois-je mettre ce ticket pour rouvrir le casier ?'],
    ],
  },
  {
    id: 'descendre-avant', titre: 'Finir le trajet à pied', image: 'tcf/co/scenes/delf-actif/scenario-train-marche-vers-lycee.png',
    description: 'Deux personnes parlent près d’une voie de train. L’une montre le chemin qui part du quai.',
    lieu: 'à une petite gare', candidat: 'une personne qui va dans un établissement du quartier', interlocuteur: 'un autre voyageur',
    tache: 'choisir où descendre et demander le chemin à pied depuis la gare',
    dialogue: [
      ['C’est votre arrêt ?', 'Je ne sais pas. Pour aller au lycée, c’est mieux de descendre ici ou au prochain arrêt ?'],
      ['Vous pouvez descendre ici. Il y a un chemin depuis le quai.', 'Très bien. Je suis ce chemin jusqu’au lycée ou je dois tourner à un endroit ?'],
    ],
  },
  {
    id: 'panne-bus', titre: 'S’organiser après une panne de bus', image: 'grammaire/communication/imparfait-ou-pc-01-deux-femmes-pres-dun-bus-immobilise.webp',
    description: 'Deux voyageuses discutent près d’un abribus. À côté, une personne travaille sur le bus immobile.',
    lieu: 'à l’arrêt où le bus s’est arrêté', candidat: 'une passagère qui doit arriver au travail', interlocuteur: 'une autre passagère',
    tache: 'vérifier combien de temps il faut attendre et vous mettre d’accord sur un autre trajet',
    dialogue: [
      ['Le bus ne repart pas tout de suite. Vous avez le temps d’attendre ?', 'Je commence le travail dans vingt minutes. Le prochain bus arrive bientôt ?'],
      ['Il faut encore une demi-heure. La gare est à dix minutes à pied.', 'Allons à la gare ensemble, alors. Je pourrai prendre le train là-bas.'],
    ],
  },
  {
    id: 'atelier-velo', titre: 'Faire réparer un vélo avant de repartir', image: 'grammaire/communication/futur-proche-05-une-femme-amene-son-velo-a-latelier.webp',
    description: 'Une personne amène son vélo dans un atelier. Elle discute avec un réparateur devant le comptoir.',
    lieu: 'à l’atelier vélo', candidat: 'une cycliste', interlocuteur: 'le réparateur',
    tache: 'décrire un problème de frein et demander si la réparation est possible le jour même',
    dialogue: [
      ['Qu’est-ce qui ne marche pas ?', 'Le frein de devant ne répond plus bien. Je voudrais repartir avec mon vélo ce soir.'],
      ['Je peux regarder tout de suite. La réparation ne sera pas finie avant 16 h.', 'D’accord. Pouvez-vous m’appeler pour me dire le prix avant de commencer ?'],
    ],
  },
  {
    id: 'car-sortie', titre: 'Rassembler les élèves avant le départ du car', image: 'tcf/co/scenes/ecole/09-ecole-bus-attend-les-eleves.webp',
    description: 'Des élèves montent dans le car avec leurs sacs. Une adulte près de la porte fait signe à un élève.',
    lieu: 'devant le car de sortie', candidat: 'une personne qui accompagne la classe', interlocuteur: 'le chauffeur',
    tache: 'annoncer qu’il manque un élève et demander où le groupe peut attendre en sécurité',
    dialogue: [
      ['Tout le groupe est là ? Je peux fermer la porte ?', 'Attendez, s’il vous plaît. Il manque un élève. Je vais appeler son accompagnant.'],
      ['D’accord. Les autres peuvent attendre dans le car.', 'Merci. Je reste devant la porte pour accueillir l’élève quand il arrive.'],
    ],
  },
  {
    id: 'deux-embarcaderes', titre: 'Trouver le bon embarcadère', image: 'tcf/co/scenes/reprises/dialogue-renseignement-bateaux-en-pied.png',
    description: 'Deux adultes se parlent au bord du lac, près d’un panneau. On voit un bateau derrière eux.',
    lieu: 'au port', candidat: 'une personne en excursion', interlocuteur: 'une personne qui connaît le port',
    tache: 'montrer que vous cherchez la traversée vers un autre village et demander où se trouve le bon embarcadère',
    dialogue: [
      ['Bonjour. Vous cherchez quelque chose ?', 'Je voudrais aller au village de l’autre côté du lac. Je dois prendre le bateau ici ?'],
      ['Ce bateau fait seulement le tour du lac. La traversée part au bout de la promenade.', 'Merci. Est-ce qu’il faut acheter le billet ici ou près du départ ?'],
    ],
  },
  {
    id: 'porte-bagages', titre: 'Ranger une valise dans un train', image: 'tcf/co/scenes/delf-actif/scenario-a2-bagage-porte-bagages.png',
    description: 'Dans une voiture du train, un voyageur soulève un sac vers le porte-bagages pendant qu’une personne lui parle.',
    lieu: 'dans le train', candidat: 'une personne qui voyage avec un sac lourd', interlocuteur: 'une autre personne du wagon',
    tache: 'demander un autre endroit pour un sac lourd et vérifier qu’il ne bloque pas le passage',
    dialogue: [
      ['Je peux vous aider à placer ce sac ?', 'Merci. Il est trop lourd pour rester en haut. Peut-on le mettre près de la porte sans gêner le passage ?'],
      ['Il y a un rangement au bout de la voiture.', 'Parfait, je vais le placer là. Je le récupérerai juste avant mon arrêt.'],
    ],
  },
  {
    id: 'rendre-velo', titre: 'Rendre un vélo en libre-service', image: 'tcf/co/scenes/scenes-courtes/19-ville-abonnement-pour-les-velos.webp',
    description: 'Deux personnes discutent près d’une station avec plusieurs vélos. L’une regarde son téléphone.',
    lieu: 'devant une borne de vélos en libre-service', candidat: 'un usager du service', interlocuteur: 'une personne qui vient de rendre un vélo',
    tache: 'demander comment fixer le vélo à la borne et vérifier que la location est terminée',
    dialogue: [
      ['Vous avez besoin d’aide ? Le vélo n’est pas bien attaché.', 'Oui. Je l’ai poussé dans la borne, mais ma location reste ouverte. Que dois-je faire ?'],
      ['Poussez encore un peu. Vous allez entendre un clic.', 'C’est bon, merci ! Est-ce que je dois aussi vérifier le message de fin sur mon téléphone ?'],
    ],
  },
  {
    id: 'train-supprime', titre: 'Repérer la navette et prévenir un proche', image: 'tcf/co/scenes/reprises/dialogue-train-absent-prendre-bus.png',
    description: 'Deux personnes parlent devant une petite gare. L’une indique l’arrêt vers lequel elles peuvent se diriger.',
    lieu: 'sur le parvis de la gare', candidat: 'une voyageuse dont le train est supprimé', interlocuteur: 'un voyageur qui a vu le nouvel horaire',
    tache: 'trouver la navette de remplacement et prévenir que vous arriverez plus tard',
    dialogue: [
      ['Le train est supprimé. Une navette part d’ici.', 'Vous savez de quel côté elle part et combien de temps elle met jusqu’au centre ?'],
      ['Elle part devant l’abri et met une demi-heure.', 'Merci. Je vais dire à ma sœur que j’arrive vers 18 h 30.'],
    ],
  },
  {
    id: 'covoiturage', titre: 'Partager un trajet en voiture', image: 'tcf/co/scenes/reprises/dialogue-projet-voiture-deux-amis.png',
    description: 'Deux adultes parlent dans une allée à côté d’une voiture rouge. L’un montre la voiture.',
    lieu: 'près de la voiture', candidat: 'une passagère qui souhaite partager le trajet', interlocuteur: 'le conducteur',
    tache: 'convenir de l’heure de départ, vérifier l’espace pour votre bagage et proposer une participation aux frais',
    dialogue: [
      ['Je pars demain à 8 heures. Tu as beaucoup de bagages ?', 'Juste un petit sac. Je peux te retrouver près de la gare à 7 h 55 ?'],
      ['Oui, devant l’entrée principale. Je serai près de la dépose-minute.', 'Parfait. Dis-moi combien je te donne pour les frais de trajet.'],
    ],
  },
  {
    id: 'ascenseur-itineraire', titre: 'Trouver un passage sans escalier', image: 'tcf/po/a2/panne-ascenseur.webp',
    description: 'Deux adultes sont dans un hall près d’un ascenseur fermé. Un escalier se trouve à côté.',
    lieu: 'dans le hall d’un bâtiment relié à la gare', candidat: 'une personne avec des sacs', interlocuteur: 'une personne qui connaît l’accès',
    tache: 'expliquer que vous ne pouvez pas prendre l’escalier et demander un autre accès vers la gare',
    dialogue: [
      ['L’ascenseur est en panne. Il y a l’escalier à gauche.', 'Avec ces sacs, je ne peux pas descendre l’escalier. Est-ce qu’il y a une rampe pour rejoindre la gare ?'],
      ['Vous pouvez passer par la porte vitrée de l’autre hall.', 'Merci. Est-ce qu’on arrive au même niveau que l’entrée de la gare ?'],
    ],
  },
  {
    id: 'echanger-billet', titre: 'Échanger un billet après un changement de programme', image: 'grammaire/communication/recevoir-un-nouveau-billet-de-train.webp',
    description: 'Une voyageuse reçoit un billet de l’employé derrière un comptoir. Un train est visible derrière eux.',
    lieu: 'au service des billets', candidat: 'une voyageuse qui doit partir plus tard', interlocuteur: 'l’employé du guichet',
    tache: 'demander si votre billet peut être échangé et vérifier l’heure et la voie du nouveau départ',
    dialogue: [
      ['Bonjour. Pour quel départ avez-vous un billet ?', 'Pour le train de 13 h 04, mais je dois partir plus tard. Puis-je échanger ce billet contre celui de 15 h 04 ?'],
      ['Oui, voici votre nouveau billet.', 'Merci. Est-ce que le train part aussi de la voie 2 ?'],
    ],
  },
  {
    id: 'acces-bateau', titre: 'Préparer un embarquement avec un fauteuil', image: 'tcf/co/scenes/delf-actif/scenario-projet-bateau-visiter-iles.png',
    description: 'Un adulte en fauteuil et une autre personne échangent sur le quai. Un bateau se trouve près du bord du lac.',
    lieu: 'au bord du lac', candidat: 'une personne qui voyage en fauteuil', interlocuteur: 'votre accompagnant',
    tache: 'décider ce qu’il faut vérifier avant de monter et convenir d’un rendez-vous avec le personnel',
    dialogue: [
      ['Le bateau est bientôt là. On achète les billets ?', 'Oui, mais vérifions d’abord si la rampe est assez large et s’il y a une place accessible à bord.'],
      ['Je vais demander à l’accueil.', 'Merci. Je reste près de l’accès au quai. Dis-moi si le personnel peut venir nous accompagner.'],
    ],
  },
]

export function transportOral(theme: string): TcfPoImageInteraction[] {
  return scenes.map(({ id, titre, image, description, lieu, candidat, interlocuteur, tache, dialogue }) => {
    const repliques: TcfReplique[] = dialogue.flatMap(([examinateur, eleve]) => [
      { locuteur: 'examinateur', texte: examinateur }, { locuteur: 'eleve', texte: eleve },
    ])
    return {
      id: `societe-transports-po-${id}`, competence: 'PO', type_exercice: 'image_interaction', niveau: 'A1-A2',
      scene: titre, theme, consigne: 'Regardez l’image. Décrivez la situation, puis jouez-la à deux.', questions: [],
      support: {
        images: [`/lib/images/${image}`],
        questions: ['Où se passe cette scène ?', 'Qui sont les personnes et que font-elles ?'],
        description_modele: description, lieu, vous_etes: candidat, je_suis: interlocuteur, vous_voulez: tache, repliques,
      },
    }
  })
}
