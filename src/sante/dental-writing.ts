import type {
  TcfChampFormulaire, TcfPeEmailReponse, TcfPeExercise, TcfPeFormulaire, TcfPeQuestionTexte, TcfPeSmsReponse,
} from '@/tcf/types'
import { dentalAppointment } from './documents-cabinet'

const nb_mots = { min: 15, max: 45 }
const base = (slug: string, scene: string) => ({
  id: slug.startsWith('ss-pe-') ? slug : `sante-dentiste-pe-${slug}`,
  niveau: 'A0-A1' as const, competence: 'PE' as const, scene, points: 10, questions: [],
})

function email(
  id: string, title: string, de: string, objet: string, texte: string, consigne: string, reponse_modele: string,
): TcfPeEmailReponse {
  return {
    ...base(id, title), type_exercice: 'email_reponse',
    support: { email_recu: { de, objet, texte }, consigne, nb_mots, reponse_modele },
  }
}

function sms(
  id: string, title: string, expediteur: string, sms_recu: string, consigne: string, reponse_modele: string,
): TcfPeSmsReponse {
  return { ...base(id, title), type_exercice: 'sms_reponse', support: { expediteur, sms_recu, consigne, nb_mots, reponse_modele } }
}

function note(
  id: string, title: string, consigne: string, reponse_modele: string, message?: { a: string; objet: string },
): TcfPeQuestionTexte {
  return {
    ...base(id, title), type_exercice: 'question_texte',
    support: { consigne, nb_mots, reponse_modele, ...(message ? { email: message } : {}) },
  }
}

function form(id: string, title: string, consigne: string, champs: TcfChampFormulaire[]): TcfPeFormulaire {
  return { ...base(id, title), type_exercice: 'formulaire', consigne, support: { titre: title, champs } }
}

export const dentalWritingBank: readonly TcfPeExercise[] = [
  email('ss-pe-sante-dentiste-ce-courriel', 'Confirmer la visite de jeudi', 'Secrétariat du cabinet des Lilas', 'Votre rendez-vous de jeudi',
    'Bonjour Madame Rami, votre rendez-vous est jeudi à 14 h au cabinet des Lilas. Apportez votre carte d’assurance. Pouvez-vous confirmer votre visite ?',
    'Confirmez le rendez-vous. Dites où est la dent qui vous fait mal. Remerciez le secrétariat.',
    'Bonjour, je confirme mon rendez-vous jeudi à 14 h. J’ai mal à une dent du bas, à droite. Je prendrai ma carte d’assurance. Merci.'),
  sms('ss-pe-sante-dentiste-ce-message', 'Répondre après un contrôle', 'Nino',
    'Salut ! Je sors du cabinet. La dentiste a fait une radio. Je dois revenir mardi à 15 h. Je passe acheter une brosse à dents souple.',
    'Répondez à Nino. Rappelez l’heure de son rendez-vous. Demandez comment il va. Proposez-lui de l’aider.',
    'Salut Nino, ton rendez-vous est mardi à 15 h. Est-ce que ta dent te fait encore mal ? Je peux venir avec toi au cabinet.'),
  note('ss-pe-sante-soins-ce-a2', 'Noter le rendez-vous dans son agenda',
    'Vous avez un rendez-vous dentaire lundi à 18 h 30 au cabinet des Tilleuls. Votre cousine vient avec vous. Prenez votre carte d’assurance. Écrivez une note pour votre agenda avec ces informations.',
    'Lundi, rendez-vous chez le dentiste à 18 h 30, au cabinet des Tilleuls. Ma cousine vient avec moi. Je dois prendre ma carte d’assurance.'),
  dentalAppointment,
  note('changement-jour', 'Faire déplacer un rendez-vous',
    'Vous travaillez vendredi matin et vous ne pouvez pas venir au cabinet. Écrivez un courriel. Indiquez l’heure de votre ancien rendez-vous. Proposez deux autres moments.',
    'Bonjour, j’ai rendez-vous vendredi à 10 h, mais je travaille le matin. Est-ce que je peux venir vendredi à 15 h ou lundi matin ? Merci.',
    { a: 'Secrétariat du cabinet du Lac', objet: 'Changer mon rendez-vous' }),
  email('demander-radio', 'Demander une copie de sa radio', 'Ancien cabinet dentaire', 'Votre dossier',
    'Bonjour, nous pouvons vous envoyer une copie de votre radio. Indiquez la date de votre visite et dites si vous préférez la recevoir par courriel ou venir la chercher.',
    'Répondez au cabinet. Donnez une date. Choisissez comment recevoir la radio. Dites pourquoi vous en avez besoin.',
    'Bonjour, j’ai fait une radio le 4 avril. Pouvez-vous me l’envoyer par courriel ? Mon nouveau dentiste veut la regarder jeudi. Merci pour votre aide.'),
  email('facture-assurance', 'Demander une facture détaillée', 'Cabinet du Marché', 'Votre paiement',
    'Bonjour Monsieur Alami, nous avons reçu votre paiement pour le contrôle et la radio. Avez-vous besoin d’un document pour votre dossier ?',
    'Demandez une facture qui indique les deux soins. Dites à qui vous voulez la donner. Remerciez le cabinet.',
    'Bonjour, pouvez-vous m’envoyer une facture avec le prix du contrôle et le prix de la radio ? Je veux la montrer à mon assurance. Merci beaucoup.'),
  note('attestation-ecole', 'Écrire à son enseignante',
    'Vous avez manqué le cours du matin. Écrivez un courriel à votre enseignante. Expliquez votre absence. Dites quand vous lui donnerez votre attestation.',
    'Bonjour Madame, je n’étais pas en classe ce matin. J’avais un rendez-vous chez le dentiste à 9 h. Je vous donnerai mon attestation demain. Merci.',
    { a: 'Mme Berset, enseignante', objet: 'Mon absence de ce matin' }),
  email('accompagnement', 'Faire venir une personne qui traduit', 'Cabinet des Tilleuls', 'Première visite',
    'Bonjour, votre première visite dure environ trente minutes. Vous pouvez venir avec une personne qui vous aide à parler avec la dentiste.',
    'Dites qui vient avec vous. Expliquez pourquoi. Demandez si cette personne peut entrer avec vous dans la salle de soin.',
    'Bonjour, mon frère vient avec moi. Il parle bien français et il peut m’aider. Est-ce qu’il peut entrer dans la salle de soin avec moi ? Merci.'),
  email('devis-explications', 'Poser une question sur le devis', 'Mme Lambert, assistante dentaire', 'Proposition de soin',
    'Bonjour, je vous transmets le devis pour votre dent. Vous pouvez prendre le temps de le lire. Écrivez-moi si vous avez une question.',
    'Dites que vous avez reçu le devis. Demandez si la radio est comprise dans le prix. Dites quand vous allez donner votre réponse.',
    'Bonjour Madame, j’ai reçu le devis. Est-ce que la radio est comprise dans le prix ? Je vais lire le document et vous répondre demain. Merci.'),
  email('choix-autorisation', 'Répondre à une demande de photo', 'Dentiste', 'Une photo de vos dents',
    'Bonjour, je peux faire une photo de vos dents pour votre dossier. Vous pouvez accepter ou refuser. Votre rendez-vous est maintenu dans les deux cas.',
    'Dites si vous acceptez la photo. Précisez si vous avez une question. Confirmez que vous venez au rendez-vous.',
    'Bonjour, je préfère ne pas faire de photo. Est-ce que vous avez besoin de ma carte d’assurance ? Je confirme que je viens au rendez-vous. Merci.'),
  sms('premier-bus', 'Prévenir un ami avant un trajet', 'Sofia',
    'Salut ! Tu veux que je vienne avec toi au cabinet ? Je peux te retrouver devant la gare vers 8 h.',
    'Acceptez ou refusez sa proposition. Dites quand part votre bus et où elle peut vous retrouver.',
    'Salut Sofia, oui, merci ! Mon bus part à 8 h 12 devant la gare. Attends-moi à l’arrêt du bus 2 vers 8 h.'),
  sms('boite-oubliee', 'Retrouver la boîte de son appareil', 'Mon frère',
    'Je pars dans dix minutes. Tu as oublié quelque chose à la maison ? Dis-moi vite quoi chercher et où le trouver.',
    'Dites quel objet vous avez oublié. Donnez deux détails pour le reconnaître ou le retrouver. Dites où vous l’attendez.',
    'J’ai oublié la petite boîte bleue de mon appareil. Elle est près du miroir dans la salle de bain. Je t’attends devant le cabinet.'),
  sms('peur-avant-controle', 'Rassurer une amie avant sa visite', 'Leïla',
    'J’ai mon premier rendez-vous demain. Je suis un peu stressée. Est-ce que tu peux venir avec moi ?',
    'Répondez à Leïla. Dites comment vous pouvez l’aider. Proposez un lieu et une heure pour la retrouver.',
    'Salut Leïla, oui, je viens avec toi. On peut se retrouver à 9 h devant la porte du cabinet. Je resterai avec toi dans la salle d’attente.'),
  sms('course-fil', 'Répondre depuis la pharmacie', 'Marco',
    'Tu passes à la pharmacie ? J’ai besoin de fil dentaire. Si tu n’en trouves pas, dis-le-moi avant d’acheter autre chose.',
    'Dites que vous avez trouvé le fil dentaire. Indiquez son prix. Dites quand vous le donnerez à Marco.',
    'Salut Marco, j’ai trouvé du fil dentaire. La boîte coûte six francs. Je peux l’acheter pour toi et te la donner à midi au centre.'),
  sms('informer-apres-soin', 'Donner des nouvelles après un soin', 'Oncle Karim',
    'Comment s’est passé ton rendez-vous ? J’ai la voiture. Tu veux que je vienne te chercher ?',
    'Dites ce que la dentiste a fait avec des mots simples. Acceptez ou refusez le trajet. Indiquez où vous êtes.',
    'La dentiste a contrôlé ma dent et fait une radio. Merci pour la voiture, je préfère rentrer en bus. Je suis à l’arrêt du Marché.'),
  sms('rendez-vous-annule', 'Prévenir la personne qui vient avec soi', 'Amine',
    'Ne pars pas encore. Je viens de recevoir un message du cabinet. Tu as compris la nouvelle heure ?',
    'Expliquez que le rendez-vous d’aujourd’hui est annulé. Donnez l’heure de demain. Proposez un moment pour vous retrouver.',
    'Oui, le rendez-vous est annulé aujourd’hui. Le cabinet nous reçoit demain à 15 h. Retrouvons-nous devant la pharmacie à 14 h 45.'),
  note('parler-de-sa-douleur', 'Préparer ce que l’on dira à la dentiste',
    'Une dent vous fait mal quand vous buvez froid. Écrivez trois phrases pour expliquer où vous avez mal, depuis quand et à quel moment la douleur revient.',
    'J’ai mal à une dent du bas, à gauche. La douleur a commencé hier soir. J’ai surtout mal quand je bois de l’eau froide.'),
  note('consigne-repli', 'Laisser une note à l’accueil',
    'Vous devez partir avant l’ouverture du secrétariat. Écrivez un mot avec votre nom, la raison de votre visite et un numéro où l’on peut vous rappeler. Utilisez des informations inventées.',
    'Bonjour, je m’appelle Lina Costa. Je suis venue pour prendre rendez-vous pour un contrôle. Vous pouvez me rappeler au 079 000 00 00. Merci.'),
  note('affichette-accueil', 'Annoncer des travaux au cabinet',
    'Vous aidez à l’accueil. La grande porte ferme lundi et mardi. Les patients doivent entrer par la cour. Écrivez une petite affiche. Indiquez où sonner.',
    'Lundi et mardi, la grande porte est fermée pour des travaux. Entrez par la cour, à côté du garage. Sonnez à droite de la porte. Merci.'),
  note('bilan-atelier', 'Raconter un atelier de brossage',
    'Vous avez participé à un atelier à la maison de quartier. Écrivez trois ou quatre phrases. Dites qui a montré le brossage, quel objet vous avez utilisé et ce que vous retenez.',
    'Une assistante dentaire a montré le brossage. Nous avons utilisé une grande brosse et des dents en plastique. Je retiens le mot « gencive ».'),
  form('premiere-fiche', 'Fiche de première visite',
    'Noé Garcia est né le 17 mai 2006. Son numéro est le 079 000 03 17. Il vient pour un premier contrôle. Sa mère est avec lui. Remplissez la fiche.',
    [
      { label: 'Prénom et nom', type: 'texte', corrige: 'Noé Garcia' },
      { label: 'Date de naissance', type: 'date', corrige: '17.05.2006' },
      { label: 'Téléphone', type: 'texte', corrige: '079 000 03 17' },
      { label: 'Raison de la visite', type: 'texte', corrige: 'Un premier contrôle' },
      { label: 'Personne qui accompagne', type: 'texte', corrige: 'Sa mère' },
    ]),
  form('demande-dossier', 'Demande de document au cabinet',
    'Nadia Lima veut une copie de la radio prise le 6 octobre. Elle préfère la recevoir par courriel. Son adresse est nadia.lima@example.com. Elle veut la donner à sa nouvelle dentiste. Remplissez sa demande.',
    [
      { label: 'Nom de la personne', type: 'texte', corrige: 'Nadia Lima' },
      { label: 'Document demandé', type: 'choix', options: ['Facture', 'Radio', 'Devis'], corrige: 'Radio' },
      { label: 'Date de la radio', type: 'texte', corrige: '6 octobre' },
      { label: 'Adresse de contact', type: 'texte', corrige: 'nadia.lima@example.com' },
      { label: 'À qui est destiné le document ?', type: 'texte', corrige: 'À sa nouvelle dentiste' },
    ]),
  form('choisir-rappel', 'Préférences pour le rappel',
    'Idriss Bâ veut un rappel par SMS pour son rendez-vous du 23 juin à 15 h 30. Son numéro est le 079 000 14 23. Il peut répondre après 16 h. Remplissez la fiche.',
    [
      { label: 'Prénom et nom', type: 'texte', corrige: 'Idriss Bâ' },
      { label: 'Jour et heure du rendez-vous', type: 'texte', corrige: '23 juin à 15 h 30' },
      { label: 'Type de rappel', type: 'choix', options: ['Téléphone', 'SMS', 'Courriel'], corrige: 'SMS' },
      { label: 'Numéro de téléphone', type: 'texte', corrige: '079 000 14 23' },
      { label: 'Quand peut-on vous joindre ?', type: 'texte', corrige: 'Après 16 h' },
    ]),
  form('objet-perdu', 'Signaler un objet perdu au cabinet',
    'Jade Girard a oublié sa petite trousse rouge dans la salle d’attente mercredi. La trousse contient sa brosse à dents. Elle peut venir vendredi à 12 h. Remplissez la fiche de l’accueil.',
    [
      { label: 'Prénom et nom', type: 'texte', corrige: 'Jade Girard' },
      { label: 'Objet et couleur', type: 'texte', corrige: 'Une petite trousse rouge' },
      { label: 'Contenu de l’objet', type: 'texte', corrige: 'Une brosse à dents' },
      { label: 'Où et quand l’objet a-t-il été oublié ?', type: 'texte', corrige: 'Mercredi dans la salle d’attente' },
      { label: 'Quand viendrez-vous chercher l’objet ?', type: 'texte', corrige: 'Vendredi à 12 h' },
    ]),
]
