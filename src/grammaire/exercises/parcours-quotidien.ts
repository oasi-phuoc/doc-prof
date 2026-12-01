import type { ExerciseType } from '@/math/types'
import type { TcfPeEmailReponse, TcfPeSmsReponse, TcfPoDialogue, TcfQuestion } from '@/tcf/types'
import { GRAMMAR_CO_BANK } from './co-bank'
import type { GrammarScenario } from './parcours'

export function choice(enonce: string, answer: string, distractors: [string, string]): TcfQuestion {
  return {
    enonce,
    type_reponse: 'qcm_texte',
    melanger: true,
    choix: [answer, ...distractors].map((texte, index) => ({
      id: String(index + 1), texte, correct: index === 0,
    })),
  }
}

type WritingExercise =
  | Pick<TcfPeSmsReponse, 'type_exercice' | 'consigne' | 'support'>
  | Pick<TcfPeEmailReponse, 'type_exercice' | 'consigne' | 'support'>

type DailyScenario = {
  id: string
  level: 'A1' | 'A2'
  topic: ExerciseType['topic']
  subthemeId: string
  title: string
  read: { title: string; text: string; questions: TcfQuestion[] }
  listen: { track: string; label: string; questions: TcfQuestion[] }
  write: WritingExercise
  speak: TcfPoDialogue['support']
}

function dailyScenario(plan: DailyScenario): GrammarScenario {
  const recording = GRAMMAR_CO_BANK.find(entry => entry.exercise.id === plan.listen.track)?.exercise.support
  if (!recording?.audio || !recording.transcription?.length) {
    throw new Error('Enregistrement ou transcription manquante pour le parcours ' + plan.id + ' (' + plan.listen.track + ').')
  }
  const source = {
    niveau: plan.level === 'A1' ? 'A0-A1' : 'A1-A2',
    scene: plan.title,
  } as const
  return {
    type: {
      id: plan.id,
      topic: plan.topic,
      label: 'Parcours ' + plan.level + ' — ' + plan.title,
      description: 'Lire, écouter, écrire et jouer une démarche du quotidien.',
      instruction: plan.title,
      visual: 'texte',
      preferredColumns: 1,
      preferredCount: 1,
    },
    subthemeId: plan.subthemeId,
    stages: [
      {
        title: 'Compréhension écrite · Lire le document',
        exercise: {
          ...source, id: plan.id + '-ce', competence: 'CE', type_exercice: 'annonce',
          consigne: 'Lisez le document. Cochez une réponse par question.',
          support: { titre: plan.read.title, texte: plan.read.text, image: null },
          questions: plan.read.questions,
        },
      },
      {
        title: 'Compréhension orale · Écouter et noter',
        audioLabel: plan.listen.label,
        exercise: {
          ...source, id: plan.id + '-co', competence: 'CO', type_exercice: 'complet',
          consigne: 'Écoutez l’enregistrement deux fois. Cochez une réponse par question.',
          support: { audio: recording.audio, transcription: recording.transcription },
          questions: plan.listen.questions,
        },
      },
      {
        title: 'Production écrite · Écrire un message',
        exercise: { ...source, ...plan.write, id: plan.id + '-pe', competence: 'PE', questions: [] },
      },
      {
        title: 'Production orale · Jouer la situation',
        exercise: {
          ...source, id: plan.id + '-po', competence: 'PO', type_exercice: 'dialogue',
          consigne: 'Jouez la situation à deux.\nÉchangez les rôles.',
          support: { ...plan.speak, repliques_au_corrige: true },
          questions: [],
        },
      },
    ],
  }
}

const metro = dailyScenario({
  id: 'gram-parcours-travaux-metro-a2',
  level: 'A2',
  topic: 'gram-espace',
  subthemeId: 'e7',
  title: 'Adapter un trajet en métro',
  read: {
    title: 'Votre trajet pour l’atelier',
    text: 'L’atelier commence à 14 heures. Pour y aller, vous avez prévu de retrouver votre amie à la station Victor Hugo. Elle vient avec son ticket de métro et vous attend à l’entrée.',
    questions: [
      choice('À quelle heure commence l’atelier ?', 'À 14 heures.', ['À 13 heures.', 'À 15 heures.']),
      choice('Où devez-vous retrouver votre amie ?', 'À la station Victor Hugo.', ['Devant l’atelier.', 'Au guichet de la gare.']),
    ],
  },
  listen: {
    track: 'gram-co-se-deplacer-a2-piste_014',
    label: 'Annonce dans le métro',
    questions: [
      choice('Pourquoi est-ce que la station Victor Hugo n’est plus desservie ?', 'Il y a des travaux sur la ligne 5.', ['Les bus sont en grève.', 'Le guichet est fermé.']),
      choice('Quel moyen de transport est proposé ?', 'Un bus de remplacement.', ['Un autre métro.', 'Un taxi.']),
    ],
  },
  write: {
    type_exercice: 'sms_reponse',
    consigne: 'Prévenez votre amie du changement de trajet.',
    support: {
      expediteur: 'Une amie',
      sms_recu: 'Je suis en route pour la station Victor Hugo. Est-ce que je prends le métro comme prévu ?',
      consigne: 'Expliquez le problème. Proposez de vous retrouver à l’arrêt du bus de remplacement. Dites si le même ticket est valable. Utilisez « à la station » ou « à l’arrêt ».',
      nb_mots: { min: 30, max: 55 },
      reponse_modele: 'Salut ! Il y a des travaux sur la ligne 5 et le métro ne s’arrête plus à la station Victor Hugo. Retrouvons-nous à l’arrêt du bus de remplacement. Ton ticket est encore valable. À tout à l’heure !',
    },
  },
  speak: {
    situation: 'Vous cherchez l’arrêt du bus de remplacement. Demandez le chemin et vérifiez si votre ticket est valable.\nAgent. Donnez un repère pour trouver l’arrêt. Confirmez que le ticket reste valable.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour, où est l’arrêt du bus de remplacement ?' },
      { locuteur: 'examinateur', texte: 'Prenez la sortie et tournez à droite. L’arrêt est devant vous.' },
      { locuteur: 'eleve', texte: 'Mon ticket de métro est encore valable ?' },
      { locuteur: 'examinateur', texte: 'Oui, vous pouvez l’utiliser dans le bus.' },
    ],
  },
})

const immeuble = dailyScenario({
  id: 'gram-parcours-reglement-immeuble-a1',
  level: 'A1',
  topic: 'gram-conseiller',
  subthemeId: 'f11',
  title: 'Accueillir une voisine dans l’immeuble',
  read: {
    title: 'Bienvenue dans l’immeuble',
    text: 'Votre boîte aux lettres est à côté de l’entrée. Le local à vélos est dans la cour. Pour toute question, passez à la loge du gardien entre 8 et 10 heures.',
    questions: [
      choice('Où est le local à vélos ?', 'Dans la cour.', ['Dans le hall.', 'Dans la cave.']),
      choice('Quand pouvez-vous voir le gardien ?', 'Entre 8 et 10 heures.', ['À midi.', 'Après 22 heures.']),
    ],
  },
  listen: {
    track: 'gram-co-reglement-immeuble-piste067',
    label: 'Consignes de l’immeuble',
    questions: [
      choice('Qu’est-ce qu’il faut mettre sur la boîte aux lettres ?', 'Son nom.', ['Son numéro de téléphone.', 'Son prénom et son âge.']),
      choice('À partir de quelle heure éviter le bruit ?', 'Après 22 heures.', ['Après 10 heures.', 'Après 8 heures.']),
    ],
  },
  write: {
    type_exercice: 'sms_reponse',
    consigne: 'Répondez à la personne qui vient d’emménager.',
    support: {
      expediteur: 'La nouvelle voisine',
      sms_recu: 'Bonjour, je viens d’arriver avec mon vélo. Où dois-je le mettre ? Et comment recevoir mon courrier ?',
      consigne: 'Souhaitez la bienvenue. Donnez le local à vélos et dites ce qu’il faut mettre sur la boîte aux lettres. Utilisez « Rangez » ou « Mettez ».',
      nb_mots: { min: 18, max: 40 },
      reponse_modele: 'Bonjour et bienvenue ! Rangez votre vélo dans le local à vélos, dans la cour. Mettez votre nom sur la boîte aux lettres près de l’entrée.',
    },
  },
  speak: {
    situation: 'La nouvelle voisine veut savoir où ranger son vélo et à quelle heure il faut éviter le bruit. Elle vous pose les deux questions. Répondez avec le document et l’enregistrement.',
    repliques: [
      { locuteur: 'examinateur', texte: 'Bonjour ! Où est-ce que je peux ranger mon vélo ?' },
      { locuteur: 'eleve', texte: 'Rangez-le dans le local, dans la cour.' },
      { locuteur: 'examinateur', texte: 'Et le soir, à quelle heure faut-il être calme ?' },
      { locuteur: 'eleve', texte: 'Ne faites pas de bruit après 22 heures.' },
    ],
  },
})

const retour = dailyScenario({
  id: 'gram-parcours-retour-smartphone-a2',
  level: 'A2',
  topic: 'gram-demander',
  subthemeId: 'f2',
  title: 'Retourner un téléphone en panne',
  read: {
    title: 'Confirmation de commande',
    text: 'Votre commande de smartphone porte la référence VF3367Y. Gardez cette confirmation. Pour une panne, contactez le service après-vente et préparez votre référence.',
    questions: [
      choice('Quelle est la référence de la commande ?', 'VF3367Y.', ['VF3347Y.', 'VT3367Y.']),
      choice('Qui contacter en cas de panne ?', 'Le service après-vente.', ['Le facteur.', 'Le fabricant de la coque.']),
    ],
  },
  listen: {
    track: 'gram-co-faire-achats-a2-piste_007',
    label: 'Appel au service après-vente',
    questions: [
      choice('Quel est le problème du client ?', 'Son téléphone ne s’allume plus.', ['Son téléphone est perdu.', 'Son colis n’est pas arrivé.']),
      choice('Qu’est-ce que le service après-vente va envoyer ?', 'Un bon de retour par courriel.', ['Un autre téléphone par la poste.', 'Une facture par SMS.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Écrivez au service après-vente pour obtenir le bon de retour.',
    support: {
      email_recu: { de: 'Service après-vente', objet: 'Votre demande de retour',
        texte: 'Nous attendons votre référence et une courte description de la panne pour vous envoyer votre bon de retour.' },
      consigne: 'Donnez la référence. Décrivez la panne. Demandez le bon de retour avec « Pouvez-vous… ? ». Remerciez.',
      nb_mots: { min: 30, max: 60 },
      reponse_modele: 'Bonjour, je vous écris pour la commande VF3367Y. Mon téléphone ne s’allume plus depuis hier. J’aimerais le retourner pour le faire réparer. Pouvez-vous m’envoyer le bon de retour par courriel, s’il vous plaît ? Merci de votre aide.',
    },
  },
  speak: {
    situation: 'Vous appelez le service après-vente. Donnez votre référence et décrivez la panne. Demandez la prochaine étape.\nEmployé. Demandez la référence et expliquez à quoi sert le bon de retour.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour, mon téléphone ne s’allume plus. Pouvez-vous m’aider ?' },
      { locuteur: 'examinateur', texte: 'Bien sûr. Quelle est votre référence de commande ?' },
      { locuteur: 'eleve', texte: 'VF3367Y. Comment puis-je vous renvoyer le téléphone ?' },
      { locuteur: 'examinateur', texte: 'Je vous envoie un bon de retour par courriel. Utilisez-le pour renvoyer le téléphone au service de réparation.' },
    ],
  },
})

const formation = dailyScenario({
  id: 'gram-parcours-demander-formation-a2',
  level: 'A2',
  topic: 'gram-present',
  subthemeId: 'modaux',
  title: 'Se renseigner sur une formation',
  read: {
    title: 'Préparer un projet de formation',
    text: 'Vous voulez apprendre le métier de graphiste. Le centre vous invite à une séance d’information mardi à 18 heures. Préparez une question sur les horaires et une question sur le financement. Dans l’annonce, CPF signifie « compte personnel de formation ».',
    questions: [
      choice('Quel métier voulez-vous apprendre ?', 'Graphiste.', ['Cuisinier.', 'Secrétaire.']),
      choice('Quand a lieu la séance d’information ?', 'Mardi à 18 heures.', ['Mardi à 8 heures.', 'Jeudi à 18 heures.']),
    ],
  },
  listen: {
    track: 'gram-co-formation-a2-piste_160',
    label: 'Annonce de formation',
    questions: [
      choice('Quel type de formation est proposé ?', 'Une formation diplômante.', ['Un stage sans diplôme.', 'Un cours de loisirs.']),
      choice('Où est-ce qu’on peut trouver les détails ?', 'Sur le site Internet de l’organisme.', ['À la gare.', 'Dans un message vocal.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Répondez au centre de formation.',
    support: {
      email_recu: { de: 'Centre de formation', objet: 'Séance d’information',
        texte: 'Vous pouvez confirmer votre présence à la séance et nous envoyer vos questions sur la formation.' },
      consigne: 'Confirmez la séance de mardi. Dites quel métier vous voulez apprendre. Demandez les horaires et si vous pouvez utiliser votre CPF.',
      nb_mots: { min: 30, max: 60 },
      reponse_modele: 'Bonjour, je confirme ma présence mardi à 18 heures. Je voudrais apprendre le métier de graphiste. Pouvez-vous me donner les horaires des cours ? Est-ce que je peux utiliser mon compte personnel de formation pour financer les cours ? Merci pour votre aide.',
    },
  },
  speak: {
    situation: 'À la séance d’information, expliquez votre projet. Demandez quand vous pouvez suivre les cours et comment vérifier la prise en charge de la formation.\nCentre. Posez une question sur le projet et aidez la personne à retrouver les informations.',
    repliques: [
      { locuteur: 'examinateur', texte: 'Bonjour, quel métier vous intéresse ?' },
      { locuteur: 'eleve', texte: 'Je voudrais devenir graphiste. Est-ce que je peux suivre les cours le soir ?' },
      { locuteur: 'examinateur', texte: 'Regardons les horaires sur le site du centre.' },
      { locuteur: 'eleve', texte: 'Et comment puis-je vérifier si mon CPF peut payer la formation ?' },
    ],
  },
})

const hotel = dailyScenario({
  id: 'gram-parcours-reserver-hotel-a1',
  level: 'A1',
  topic: 'gram-temps',
  subthemeId: 'e3',
  title: 'Réserver une nuit à l’hôtel',
  read: {
    title: 'Message de votre ami',
    text: 'Nous sommes deux. Nous arrivons le 12 juin.\nNous repartons le 13 juin. Nous voulons une chambre pour deux.\nTu peux contacter l’hôtel de la Plage ?',
    questions: [
      choice('Combien de personnes vont à l’hôtel ?', 'Deux.', ['Une.', 'Trois.']),
      choice('Les deux personnes arrivent quel jour ?', 'Le 12 juin.', ['Le 13 juin.', 'Le 14 juin.']),
    ],
  },
  listen: {
    track: 'gram-co-hotel-piste201',
    label: 'Appel à l’hôtel',
    questions: [
      choice('La personne demande quel type de chambre ?', 'Une chambre double.', ['Une chambre simple.', 'Une chambre familiale.']),
      choice('Quelles chambres sont disponibles ?', 'Des chambres simples.', ['Des chambres doubles.', 'Des chambres familiales.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Écrivez à la réception pour demander deux chambres.',
    support: {
      email_recu: { de: 'Hôtel de la Plage', objet: 'Votre séjour', texte: 'Bonjour. Vous pouvez faire votre demande par courriel. Indiquez les dates, le nombre et le type de chambres.' },
      consigne: 'Saluez. Demandez une chambre pour chaque personne. Utilisez le type de chambre entendu. Donnez les dates et écrivez « pour une nuit ». Remerciez.',
      nb_mots: { min: 18, max: 40 },
      reponse_modele: 'Bonjour, je voudrais réserver deux chambres simples pour une nuit, du 12 au 13 juin. Est-ce possible ? Merci pour votre réponse.',
    },
  },
  speak: {
    situation: 'Vous appelez l’hôtel. Demandez une chambre pour chaque personne. Donnez les dates de votre séjour.\nRéception. Demandez la durée et proposez de confirmer la réservation.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour. Je voudrais deux chambres simples du 12 au 13 juin.' },
      { locuteur: 'examinateur', texte: 'C’est pour une nuit ?' },
      { locuteur: 'eleve', texte: 'Oui, pour une nuit. Est-ce que les deux chambres sont libres ?' },
      { locuteur: 'examinateur', texte: 'Oui. Je peux confirmer votre réservation.' },
    ],
  },
})

const serrure = dailyScenario({
  id: 'gram-parcours-serrure-en-panne-a1',
  level: 'A1',
  topic: 'gram-present',
  subthemeId: 'a8',
  title: 'Demander de l’aide pour une porte bloquée',
  read: {
    title: 'Note dans le hall de l’immeuble',
    text: 'Pour un problème de serrure, appelez Répare Serrure.\nPréparez votre adresse et votre numéro de téléphone.\nVous pouvez attendre dans la loge du gardien.',
    questions: [
      choice('Vous appelez quel service ?', 'Répare Serrure.', ['L’agence de location.', 'Le service des eaux.']),
      choice('Vous pouvez attendre où ?', 'Dans la loge du gardien.', ['Dans le local à vélos.', 'Devant le garage.']),
    ],
  },
  listen: {
    track: 'gram-co-problemes-domestiques-piste060',
    label: 'Appel au service de dépannage',
    questions: [
      choice('Le serrurier peut venir à quelle heure ?', 'À 14 heures.', ['À 9 heures.', 'À 10 heures.']),
      choice('Qu’est-ce que le serrurier fait avant de venir ?', 'Il téléphone à la cliente.', ['Il appelle le gardien.', 'Il envoie un courriel.']),
    ],
  },
  write: {
    type_exercice: 'sms_reponse',
    consigne: 'Prévenez le gardien par SMS.',
    support: {
      expediteur: 'Le gardien',
      sms_recu: 'Bonjour, quel est le problème ? Le serrurier peut venir quand ?',
      consigne: 'Expliquez le problème de serrure avec « ne … pas ». Donnez l’heure du dépannage. Demandez si vous pouvez attendre dans la loge.',
      nb_mots: { min: 18, max: 40 },
      reponse_modele: 'Bonjour, ma serrure ne marche pas. Le serrurier peut venir à 14 heures. Est-ce que je peux attendre dans votre loge ? Merci.',
    },
  },
  speak: {
    situation: 'Le serrurier vous téléphone. Expliquez le problème et confirmez l’heure. Dites où vous attendez.\nSerrurier. Demandez ce qui ne marche pas et où retrouver la personne.',
    repliques: [
      { locuteur: 'examinateur', texte: 'Bonjour. Qu’est-ce qui ne marche pas ?' },
      { locuteur: 'eleve', texte: 'Ma serrure ne marche pas. Vous venez à 14 heures ?' },
      { locuteur: 'examinateur', texte: 'Oui. Où est-ce que je peux vous retrouver ?' },
      { locuteur: 'eleve', texte: 'Je vous attends dans la loge du gardien. Merci.' },
    ],
  },
})

const carteEtudiant = dailyScenario({
  id: 'gram-parcours-carte-etudiant-a1',
  level: 'A1',
  topic: 'gram-questions',
  subthemeId: 'c1',
  title: 'Retirer sa carte à l’université',
  read: {
    title: 'Votre carte d’étudiant',
    text: 'Prenez le formulaire à l’accueil.\nRemplissez le formulaire et apportez-le au secrétariat.\nLa carte est gratuite. Elle permet d’entrer à l’université. Elle permet aussi de s’inscrire à la bibliothèque.\nUn amphi est une grande salle de cours.',
    questions: [
      choice('Le formulaire est où ?', 'À l’accueil.', ['À la bibliothèque.', 'Dans la salle de cours.']),
      choice('La carte coûte combien ?', 'Elle est gratuite.', ['Elle coûte 5 euros.', 'Elle coûte 10 euros.']),
    ],
  },
  listen: {
    track: 'gram-co-universite-ecole-piste072',
    label: 'Échange au secrétariat',
    questions: [
      choice('Le cours d’économie a lieu où ?', 'Dans l’amphi A12.', ['Dans l’amphi A21.', 'Dans l’amphi B12.']),
      choice('À la fin, Yoko vient chercher sa carte à quelle heure ?', 'À 11 heures.', ['À 9 heures.', 'À 10 heures.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Répondez au secrétariat pour confirmer votre passage.',
    support: {
      email_recu: { de: 'Secrétariat de l’université', objet: 'Retrait de votre carte', texte: 'Bonjour Yoko. Merci de nous confirmer votre heure de passage demain.' },
      consigne: 'Vous écrivez à la place de Yoko. Confirmez l’heure entendue. Demandez si le secrétariat a votre formulaire. Commencez la question par « Est-ce que ». Remerciez.',
      nb_mots: { min: 18, max: 40 },
      reponse_modele: 'Bonjour, je suis Yoko Sumida. Je viens demain à 11 heures pour ma carte. Est-ce que vous avez mon formulaire ? Merci. Bonne journée.',
    },
  },
  speak: {
    situation: 'Au secrétariat, présentez-vous et demandez votre carte. Vérifiez aussi la salle de votre cours.\nSecrétariat. Demandez le nom et confirmez la salle du cours d’économie.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour. Est-ce que je peux retirer ma carte ?' },
      { locuteur: 'examinateur', texte: 'Oui. Vous vous appelez comment ?' },
      { locuteur: 'eleve', texte: 'Yoko Sumida. Est-ce que le cours d’économie est dans l’amphi A12 ?' },
      { locuteur: 'examinateur', texte: 'Oui, le cours est dans l’amphi A12. Voici votre carte.' },
    ],
  },
})

const studio = dailyScenario({
  id: 'gram-parcours-visiter-studio-a2',
  level: 'A2',
  topic: 'gram-temps',
  subthemeId: 'e2',
  title: 'Préparer la visite d’un logement',
  read: {
    title: 'Annonce de location',
    text: 'Studio à louer au rez-de-chaussée.\nPour visiter, appelez Mme Norin, la gardienne.\nAttendez devant l’entrée de l’immeuble.',
    questions: [
      choice('À quel étage se trouve le studio ?', 'Au rez-de-chaussée.', ['Au premier étage.', 'Au deuxième étage.']),
      choice('Qui appeler pour visiter le studio ?', 'La gardienne.', ['L’agence.', 'Un voisin.']),
    ],
  },
  listen: {
    track: 'gram-co-logement-a2-piste_022',
    label: 'Appel à la gardienne',
    questions: [
      choice('Quand aura lieu la visite ?', 'Demain à 16 heures.', ['Demain à 14 heures.', 'Aujourd’hui à 16 heures.']),
      choice('Qu’est-ce qu’il faut apporter pour la visite ?', 'Le dossier complet.', ['Le contrat de location signé.', 'Un reçu de paiement.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Répondez à l’agence après votre appel à la gardienne.',
    support: {
      email_recu: { de: 'Agence de location', objet: 'Votre visite du studio', texte: 'Bonjour. Avez-vous pu parler à la gardienne ? Dites-nous quand vous venez visiter le studio.' },
      consigne: 'Confirmez la visite avec le jour et l’heure entendus. Dites où vous attendez. Demandez quels documents préparer.',
      nb_mots: { min: 30, max: 60 },
      reponse_modele: 'Bonjour, j’ai parlé à Mme Norin. Je confirme ma présence demain à 16 heures pour la visite du studio. Je vais attendre devant l’entrée de l’immeuble. Pouvez-vous me dire quels documents mettre dans mon dossier ? Merci pour votre aide.',
    },
  },
  speak: {
    situation: 'Vous retrouvez la gardienne devant l’immeuble. Présentez-vous, rappelez l’heure de la visite et demandez quand montrer votre dossier.\nGardienne. Confirmez l’heure et dites quand vous pourrez regarder le dossier.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour, je suis Alex. Je viens pour la visite de 16 heures.' },
      { locuteur: 'examinateur', texte: 'Bonjour Alex, oui, la visite va commencer.' },
      { locuteur: 'eleve', texte: 'J’ai mon dossier. Est-ce que je peux vous le montrer maintenant ?' },
      { locuteur: 'examinateur', texte: 'Gardez-le pour le moment. Je le regarderai après la visite.' },
    ],
  },
})

const don = dailyScenario({
  id: 'gram-parcours-donner-objets-a2',
  level: 'A2',
  topic: 'gram-avenir',
  subthemeId: 'futur-proche',
  title: 'Donner des objets à une association',
  read: {
    title: 'Préparer la collecte de samedi',
    text: 'La collecte a lieu samedi, de 10 heures à midi, à l’atelier.\nVous donnez un vélo, deux chaises et des livres.\nLe vélo a un pneu à changer.',
    questions: [
      choice('Quelle pièce du vélo changer ?', 'Un pneu.', ['La chaîne.', 'La selle.']),
      choice('À quel moment pouvez-vous déposer les objets ?', 'Samedi matin.', ['Samedi après-midi.', 'Dimanche matin.']),
    ],
  },
  listen: {
    track: 'gram-co-vie-associative-a2-piste_079',
    label: 'Discussion à propos des dons',
    questions: [
      choice('Quels objets est-ce que l’association accepte aussi ?', 'Un vélo et des chaises.', ['Un lit et des armoires.', 'Des appareils ménagers et des tables.']),
      choice('Que fait l’association avant de vendre les objets ?', 'Elle répare les objets.', ['Elle les rapporte chez les gens.', 'Elle les expose dans la rue.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Écrivez à l’association pour préparer le dépôt.',
    support: {
      email_recu: { de: 'Équipe de la collecte', objet: 'Votre dépôt de samedi', texte: 'Bonjour. Dites-nous à quelle heure vous comptez passer. Précisez quels objets vous allez apporter.' },
      consigne: 'Proposez une heure. Nommez les objets acceptés et dites clairement l’état du vélo. Demandez où le déposer. Utilisez « Je vais apporter ».',
      nb_mots: { min: 30, max: 60 },
      reponse_modele: 'Bonjour, je vais passer samedi à 11 heures. Je vais apporter un vélo, deux chaises et des livres. Le vélo a un pneu à changer. Pouvez-vous me dire où je peux le déposer dans l’atelier ? Merci.',
    },
  },
  speak: {
    situation: 'Vous arrivez à l’atelier. Expliquez ce que vous allez donner. Signalez le pneu à changer et demandez où déposer le vélo.\nBénévole. Demandez ce que la personne apporte et indiquez où poser les objets.',
    repliques: [
      { locuteur: 'examinateur', texte: 'Bonjour, qu’est-ce que vous allez nous donner ?' },
      { locuteur: 'eleve', texte: 'Deux chaises, des livres et un vélo. Il a un pneu à changer.' },
      { locuteur: 'examinateur', texte: 'Merci. Nous allons réparer le vélo avant de le vendre.' },
      { locuteur: 'eleve', texte: 'D’accord. Où est-ce que je peux le déposer ?' },
      { locuteur: 'examinateur', texte: 'Posez-le près de la porte, s’il vous plaît.' },
    ],
  },
})

const poste = dailyScenario({
  id: 'gram-parcours-lettre-recommandee-a2',
  level: 'A2',
  topic: 'gram-questions',
  subthemeId: 'c3',
  title: 'Envoyer une lettre recommandée',
  read: {
    title: 'Message du centre de formation',
    text: 'Envoyez votre dossier. Il doit arriver cette semaine.\nFaites une copie du dossier.\nGardez la preuve que le centre a reçu votre lettre.',
    questions: [
      choice('Quand est-ce que le centre doit recevoir le dossier ?', 'Cette semaine.', ['À la fin du mois.', 'La semaine prochaine.']),
      choice('Qu’est-ce qu’il faut garder après l’envoi ?', 'Un document qui prouve la réception.', ['Le formulaire vide.', 'Une enveloppe neuve.']),
    ],
  },
  listen: {
    track: 'gram-co-demarches-administratives-a2-piste_030',
    label: 'Échange au guichet de la poste',
    questions: [
      choice('Quel document est-ce que la personne va recevoir ?', 'Un accusé de réception.', ['Une nouvelle enveloppe.', 'Un formulaire d’adresse.']),
      choice('Que montre ce document ?', 'Que le destinataire a reçu la lettre.', ['Que la lettre attend au guichet.', 'Que la lettre est retournée à l’expéditeur.']),
    ],
  },
  write: {
    type_exercice: 'email_reponse',
    consigne: 'Écrivez au centre avant votre passage à la poste.',
    support: {
      email_recu: { de: 'Centre de formation', objet: 'Envoi de votre dossier', texte: 'Bonjour. Comment allez-vous envoyer votre dossier ? Pouvez-vous nous transmettre la preuve après la réception ?' },
      consigne: 'Dites clairement le type d’envoi entendu. Nommez le document que vous allez recevoir. Demandez à quelle adresse électronique envoyer la photo.',
      nb_mots: { min: 30, max: 60 },
      reponse_modele: 'Bonjour, je vais envoyer mon dossier par lettre recommandée. Je recevrai un accusé de réception qui montre que vous avez reçu le dossier. À quelle adresse électronique puis-je envoyer la photo de ce document ? Merci pour votre réponse.',
    },
  },
  speak: {
    situation: 'Au guichet de la poste, demandez une lettre recommandée. Demandez quel document vous allez recevoir et ce qu’il prouve.\nPoste. Expliquez où arrive le document et à quoi il sert.',
    repliques: [
      { locuteur: 'eleve', texte: 'Bonjour, je voudrais envoyer ce dossier par lettre recommandée.' },
      { locuteur: 'examinateur', texte: 'D’accord.' },
      { locuteur: 'eleve', texte: 'Quel document vais-je recevoir ?' },
      { locuteur: 'examinateur', texte: 'Vous recevrez un accusé de réception chez vous.' },
      { locuteur: 'eleve', texte: 'Qu’est-ce que ce document prouve ?' },
      { locuteur: 'examinateur', texte: 'Il prouve que le destinataire a reçu votre lettre.' },
    ],
  },
})

export const dailyGrammarScenarios: readonly GrammarScenario[] = [
  metro, immeuble, retour, formation, hotel, serrure, carteEtudiant, studio, don, poste,
]
