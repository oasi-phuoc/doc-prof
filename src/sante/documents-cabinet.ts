import type { TcfCeAnnonce, TcfPeDialogue, TcfPeImageQuestion, TcfQuestion } from '@/tcf/types'

export function qcm(enonce: string, correct: number, choices: readonly string[]): TcfQuestion {
  return {
    enonce, type_reponse: 'qcm_texte', melanger: false, points: 1,
    choix: choices.map((texte, index) => ({ id: String(index + 1), texte, correct: index === correct })),
  }
}

function statement(enonce: string, correct: boolean, evidence: string): TcfQuestion {
  return { ...qcm(enonce, correct ? 0 : 1, ['Vrai', 'Faux']), formes: { lignes: { nb_lignes: 1, reponse_modele: evidence } } }
}

function written(enonce: string, reponse_modele: string): TcfQuestion {
  return { enonce, type_reponse: 'lignes', nb_lignes: 1, reponse_modele, points: 1 }
}

function apptDocument(id: string, title: string, speech: readonly (readonly [string, string])[], questions: TcfQuestion[]): TcfCeAnnonce {
  return {
    id, competence: 'CE', type_exercice: 'annonce', niveau: 'A0-A1', scene: title,
    consigne: 'Lisez le dialogue, puis répondez aux questions.',
    support: {
      titre: title,
      texte: speech.map(([speaker, text]) => `[[b]]${speaker}[[/b]] — ${text}`).join('\n\n'),
      image: null, tableau_vrai_faux: true,
    },
    questions,
  }
}

export const appointmentReadings = [
  apptDocument('ss-ce-soins-prendre-rendez-vous-guetz', 'Prendre rendez-vous avec le docteur Guetz', [
    ['Monsieur', 'Bonjour, je voudrais [[b]]prendre rendez-vous[[/b]] avec le docteur Guetz.'],
    ['Madame', 'Bonjour, nous avons de la place jeudi. À [[b]]quelle heure[[/b]] êtes-vous [[b]]disponible[[/b]] ?'],
    ['Monsieur', 'Je peux venir à 14 heures.'],
    ['Madame', 'À 14 heures, ce [[b]]n’est pas possible[[/b]]. Est-ce que [[b]]vous pouvez venir[[/b]] à 15 heures ?'],
    ['Monsieur', 'Oui, à 15 heures, je [[b]]suis libre[[/b]].'],
    ['Madame', 'Très bien, alors je [[b]]note un rendez-vous[[/b]], jeudi à 15 heures avec le docteur Guetz. Quel est votre nom ?'],
    ['Monsieur', 'Gontran. G O N T R A N.'],
  ], [
    statement('Le docteur s’appelle Gilles.', false, 'Le docteur s’appelle Guetz.'),
    statement('Le docteur a de la place jeudi.', true, 'La secrétaire a de la place jeudi.'),
    statement('Le monsieur peut venir à 14 heures.', true, 'Il dit qu’il peut venir à 14 heures. Le cabinet lui propose 15 heures.'),
    statement('La secrétaire propose un rendez-vous à 16 heures.', false, 'Elle propose 15 heures.'),
    statement('La secrétaire note un rendez-vous jeudi à 15 heures.', true, 'Elle confirme jeudi à 15 heures.'),
    statement('Le monsieur s’appelle Gontram.', false, 'Il s’appelle Gontran, avec un N à la fin.'),
  ]),
  apptDocument('ss-ce-soins-repousser-rendez-vous-vignon', 'Repousser un rendez-vous avec le docteur Vignon', [
    ['Secrétaire', 'Cabinet du docteur Vignon, bonjour.'],
    ['Mme Gilbert', 'Bonjour, madame, je voudrais [[b]]changer l’heure[[/b]] de mon rendez-vous avec le docteur Vignon, s’il vous plaît.'],
    ['Secrétaire', 'Oui, vous êtes madame… ?'],
    ['Mme Gilbert', 'Gilbert. J’avais rendez-vous mercredi 12 à 16 h 45, mais j’ai [[b]]un empêchement[[/b]]. Je ne peux pas venir à cette heure-là.'],
    ['Secrétaire', 'Vous voulez [[b]]décommander[[/b]] le rendez-vous ?'],
    ['Mme Gilbert', 'Mais non ! Je voudrais juste le [[b]]repousser[[/b]].'],
    ['Secrétaire', 'Pour quand ?'],
    ['Mme Gilbert', '[[b]]Le même jour[[/b]], si c’est possible, mais [[b]]plus tard[[/b]]. À partir de 18 heures.'],
    ['Secrétaire', '19 heures, [[b]]ça vous convient[[/b]] ?'],
    ['Mme Gilbert', '19 heures, c’est parfait ! Je vous remercie !'],
  ], [
    statement('Mme Gilbert ne peut pas venir ce mercredi.', false, 'Elle peut venir le mercredi, à une autre heure.'),
    statement('Elle veut annuler le rendez-vous.', false, 'Elle veut le repousser.'),
    statement('Elle a un empêchement à 16 h 45.', true, 'Elle ne peut pas venir à 16 h 45.'),
    statement('Elle ne veut pas venir le même jour.', false, 'Elle veut venir le même jour, plus tard.'),
    statement('Elle veut un rendez-vous le matin.', false, 'Elle peut venir à partir de 18 heures.'),
    statement('Le prochain rendez-vous est à 18 heures.', false, 'Le nouveau rendez-vous est à 19 heures.'),
    written('Pourquoi Mme Gilbert veut-elle changer l’heure du rendez-vous ?', 'Elle a un empêchement à 16 h 45.'),
    written('À quelle heure est le nouveau rendez-vous ?', 'Le nouveau rendez-vous est à 19 heures.'),
  ]),
]

function poster(id: string, title: string, image: string, consigne: string, questions: TcfQuestion[], trueFalse = false): TcfPeImageQuestion {
  return {
    id, competence: 'PE', type_exercice: 'image_question', niveau: 'A0-A1', scene: title, points: questions.length,
    support: { image: `/lib/images/sante/symptomes/${image}.webp`, consigne, nb_mots: {}, qcm_seul: true,
      tableau_vrai_faux: trueFalse || undefined },
    questions,
  }
}

export const healthWritingPosters = [
  poster('sante-maladies-pe-affiche-grippe', 'Grippe : les gestes faciles', 'affiche-grippe',
    'Lisez l’affiche et cochez la bonne réponse pour chaque question.', [
      qcm('Pour se protéger, il faut…', 1, ['aller au travail.', 'se laver les mains.', 'voir des amis.']),
      qcm('Le document est…', 1, ['un article de journal.', 'une affiche chez le médecin.', 'une publicité.']),
      qcm('On va voir un médecin quand…', 1, ['on est en bonne santé.', 'on est malade.', 'on va à l’université.']),
      qcm('Ce document parle…', 2, ['des accidents au travail.', 'du rhume.', 'de la grippe.']),
    ]),
  poster('sante-maladies-pe-affiche-chaleur', 'Il fait très chaud', 'affiche-chaleur',
    'Lisez l’affiche. Cochez ou écrivez la réponse.', [
      qcm('Durant la journée, il faut…', 1, ['aller au travail.', 'rester à la maison.']),
      qcm('L’affiche conseille de…', 1, ['faire du sport.', 'ne pas faire de sport.']),
      written('Quand il fait chaud, que faut-il boire ?', 'Il faut boire beaucoup d’eau.'),
      qcm('Quand est-il conseillé de sortir ?', 2, ['Le matin.', 'Le soir.', 'Le matin ou le soir.']),
      written('Quel numéro l’affiche indique-t-elle en cas d’urgence ?', 'Le 15.'),
    ]),
  poster('sante-maladies-pe-affiche-bien-sante', 'Être en bonne santé', 'affiche-bien-sante',
    'Lisez l’affiche. Cochez ou écrivez la réponse.', [
      written('Cette affiche est pour qui ?', 'Elle est pour les parents et les enfants.'),
      written('Pour être en bonne santé, que faut-il manger ?', 'Il faut manger des fruits et des légumes.'),
      qcm('Aller à l’école et au travail à pied, c’est…', 1, ['se soigner.', 'bouger.', 'rencontrer.']),
      written('Avec qui a lieu la rencontre du 5 décembre ?', 'Avec les médecins et les pédiatres.'),
      written('Quel hôpital est cité sur l’affiche ?', 'L’hôpital Clément.'),
    ]),
]

export const teleconsultationPoster = poster('sante-specialistes-pe-teleconsultation', 'La téléconsultation', 'affiche-teleconsultation',
  'Lisez l’affiche puis cochez Vrai ou Faux pour chaque phrase.', [
    statement('La téléconsultation se fait dans un cabinet médical.', false, 'Vous pouvez rester à la maison.'),
    statement('Il faut prendre rendez-vous.', true, 'Vous prenez rendez-vous avec votre médecin.'),
    statement('Vous envoyez une invitation.', false, 'Le médecin vous envoie une invitation par e-mail.'),
    statement('Le médecin vous téléphone.', false, 'Vous vous connectez à l’heure du rendez-vous.'),
    statement('Vous répondez aux questions sur votre santé.', true, 'Le médecin vous pose des questions.'),
    statement('Vous pouvez voir votre médecin.', true, 'La téléconsultation permet de voir le médecin depuis la maison.'),
  ], true)

export const dentalAppointment: TcfPeDialogue = {
  id: 'sante-soins-pe-appeler-dentiste', competence: 'PE', niveau: 'A0-A1', type_exercice: 'dialogue_a_completer',
  scene: 'Appeler le cabinet dentaire', points: 10, questions: [],
  consigne: 'Complétez le dialogue. Vous êtes le patient.',
  support: {
    situation: 'Vous appelez le cabinet dentaire pour prendre rendez-vous.',
    interlocuteur: 'La secrétaire',
    repliques: [
      { locuteur: 'examinateur', texte: 'Bonjour, Monsieur. Je peux vous aider ?' },
      { locuteur: 'eleve', texte: 'Bonjour, je voudrais prendre rendez-vous avec le dentiste. J’ai mal à une dent.' },
      { locuteur: 'examinateur', texte: 'J’ai une place demain à 16 h 30. Cela vous convient ?' },
      { locuteur: 'eleve', texte: 'Merci, mais je ne peux pas venir demain. Vous avez une place jeudi ?' },
      { locuteur: 'examinateur', texte: 'Alors, jeudi à la même heure ?' },
      { locuteur: 'eleve', texte: 'Oui, jeudi à 16 h 30, c’est parfait.' },
      { locuteur: 'examinateur', texte: 'Je vous confirme votre rendez-vous ce jeudi à 16 h 30. Au revoir.' },
      { locuteur: 'eleve', texte: 'Merci beaucoup. Au revoir.' },
    ],
  },
}
