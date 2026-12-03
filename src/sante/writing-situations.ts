type WritingSituation = {
  context: string
  recipient: string
  subject: string
  model: string
}

// Ces consignes demandent de rédiger le message que le document de CE contient déjà.
export const independentWritingSituations: Readonly<Partial<Record<string, WritingSituation>>> = {
  'sante-douleurs-lecture-04': {
    context: 'Vous avez mal au genou droit. Vous voulez participer au cours de danse de vendredi.',
    recipient: 'Professeure de danse', subject: 'Cours de vendredi',
    model: 'Bonjour Madame, j’ai mal au genou droit. Vendredi, je peux travailler les mouvements des bras sans me baisser. Est-ce que je peux essayer pendant le cours ? Merci.',
  },
  'sante-douleurs-lecture-10': {
    context: 'Vous avez mal à l’épaule. À l’atelier de poterie, il faut transporter l’argile et préparer les outils.',
    recipient: 'Responsable de l’atelier', subject: 'Atelier de poterie',
    model: 'Bonjour, j’ai mal à l’épaule et je ne peux pas porter l’argile. Je peux préparer les outils. Est-ce qu’une autre personne peut transporter les sacs ? Merci.',
  },
  'sante-douleurs-lecture-13': {
    context: 'Vous avez mal au pied après une sortie. Vous deviez rentrer à pied avec un ami. Vous décidez de prendre le bus.',
    recipient: 'Lina', subject: 'Après la sortie',
    model: 'Salut Lina, je me suis cogné le pied pendant la sortie et j’ai mal quand je marche. Je vais donc rentrer en bus. On se retrouve à l’arrêt devant le gymnase à 17 heures ?',
  },
  'sante-douleurs-lecture-16': {
    context: 'Une bouteille est tombée sur votre bras gauche pendant une activité. Votre groupe doit ranger les tables et les petites chaises.',
    recipient: 'Camarade du groupe', subject: 'Rangement après l’activité',
    model: 'Salut, j’ai mal quand je lève le bras gauche. Est-ce que tu peux porter les tables avec Sami ? Je peux ranger les petites chaises. Merci pour ton aide.',
  },
  'sante-douleurs-lecture-19': {
    context: 'Depuis une chute ce matin, Nabil a mal au coude. Il ne peut pas aller en stage aujourd’hui.',
    recipient: 'Responsable de stage', subject: 'Absence de Nabil',
    model: 'Bonjour, je vous écris pour prévenir de l’absence de Nabil. Il est tombé ce matin et il a mal au coude depuis sa chute. Que devra-t-il faire à son retour ?',
  },
  'sante-bien-etre-lecture-09': {
    context: 'Vous devez aider une amie à préparer une affiche mercredi soir. Vous avez besoin de garder cette soirée libre.',
    recipient: 'Une amie', subject: 'Préparation de l’affiche',
    model: 'Salut, est-ce qu’on peut déplacer notre rendez-vous de mercredi ? J’ai besoin de me reposer après les cours. Samedi matin est plus calme pour moi. On peut se retrouver vers dix heures si tu es libre.',
  },
  'sante-bien-etre-lecture-12': {
    context: 'Vous souhaitez participer à un débat au centre. Vous avez du mal à vous concentrer quand il y a beaucoup de bruit.',
    recipient: 'Organisation du débat', subject: 'Ma place pendant le débat',
    model: 'Bonjour, j’aimerais assister au débat. Je me concentre mieux loin des portes et des passages. Pourriez-vous me garder une place sur le côté ? Est-ce que je peux arriver un peu avant le début ?',
  },
  'sante-hygiene-lecture-13': {
    context: 'Vous avez laissé une boîte à savon violette avec vos initiales à l’entrée du vestiaire.',
    recipient: 'Accueil du centre', subject: 'Objet oublié',
    model: 'Bonjour, j’ai oublié ma boîte à savon à l’entrée du vestiaire. Elle est violette et porte mes initiales. Si vous la trouvez, où puis-je venir la chercher ? Merci.',
  },
  'sante-maladies-lecture-02': {
    context: 'Vous êtes malade. Vous ne pouvez pas aller à votre rendez-vous de mercredi à 14 heures.',
    recipient: 'Secrétariat', subject: 'Mon rendez-vous de mercredi',
    model: 'Bonjour, je suis malade et je ne peux pas venir mercredi à 14 heures. Pouvez-vous déplacer mon rendez-vous à vendredi matin ? Merci pour votre aide.',
  },
  'sante-maladies-lecture-12': {
    context: 'Vous commencez un stage vendredi. Vous êtes malade. Votre professeur de stage attend votre convention signée ce jour-là.',
    recipient: 'Professeur de stage', subject: 'Premier jour de stage',
    model: 'Bonjour, je suis malade depuis mercredi et je ne pourrai pas commencer le stage vendredi. Est-ce que je peux vous envoyer la convention signée par courriel ou dois-je l’apporter à mon retour ? Merci.',
  },
  'sante-sante-mentale-lecture-01': {
    context: 'Vous souhaitez rencontrer quelqu’un au point d’écoute. Vous connaissez une personne qui pourrait vous accompagner.',
    recipient: 'Point d’écoute', subject: 'Demande de rendez-vous',
    model: 'Bonjour, je voudrais prendre rendez-vous au point d’écoute. Comme ce sera ma première visite, est-ce qu’une amie peut venir avec moi ? Je suis disponible jeudi après 16 heures. Merci pour votre réponse.',
  },
  'sante-sante-mentale-lecture-07': {
    context: 'Vous avez un entretien de groupe mercredi au centre. Vous préférez parler de votre situation lors d’un entretien individuel.',
    recipient: 'Accueil du centre', subject: 'Entretien de mercredi',
    model: 'Bonjour, je suis inscrit à l’entretien de groupe de mercredi. Je me sentirais plus à l’aise si je pouvais venir seul. Serait-il possible d’avoir un rendez-vous individuel vendredi après-midi, après les cours ?',
  },
  'sante-soins-lecture-07': {
    context: 'Vous avez laissé un formulaire au cabinet. Vous devez le remettre à votre école jeudi.',
    recipient: 'Accueil du cabinet', subject: 'Copie de mon formulaire',
    model: 'Bonjour, j’ai laissé mon formulaire au cabinet. J’en ai besoin pour jeudi. Pouvez-vous m’envoyer une copie par courriel avant cette date ? Merci beaucoup.',
  },
  'sante-soins-lecture-10': {
    context: 'Votre rendez-vous est à 10 heures. Vous utilisez une canne et vous souhaitez éviter les escaliers.',
    recipient: 'Accueil du centre médical', subject: 'Accès au rendez-vous',
    model: 'Bonjour, j’ai rendez-vous à 10 heures. Je marche avec une canne. Par quelle porte puis-je entrer sans prendre les escaliers ? Merci pour votre réponse.',
  },
  'sante-soins-lecture-19': {
    context: 'Votre visite de contrôle est vendredi à 8 heures. Vous commencez votre stage à la même heure.',
    recipient: 'Secrétariat du cabinet', subject: 'Visite de contrôle',
    model: 'Bonjour, je ne peux pas venir vendredi à 8 heures. Je suis libre lundi matin ou mardi à 15 heures. Vous pouvez me répondre par courriel. Merci.',
  },
  'sante-stress-lecture-17': {
    context: 'Vous devez présenter votre travail au début du cours. Parler juste après votre arrivée vous stresse.',
    recipient: 'Responsable du cours', subject: 'Horaire de ma présentation',
    model: 'Bonjour, je suis très stressé quand je dois parler dès mon arrivée. Est-ce que je peux faire ma présentation après la pause de mardi ou au début du deuxième cours de jeudi ? Merci.',
  },
  'sante-visage-lecture-13': {
    context: 'Sur le portrait que vous venez de prendre, la lampe se reflète dans le verre droit de vos lunettes.',
    recipient: 'Photographe', subject: 'Mon portrait',
    model: 'Bonjour, sur ma photo, je vois un reflet dans le verre droit de mes lunettes. Puis-je tourner un peu la tête vers la gauche pour la prochaine photo ?',
  },
}
