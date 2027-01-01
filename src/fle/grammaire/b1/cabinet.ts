import { lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Chaque réplique figure dans un message de service. Le verbe introducteur
// reste au présent. La personne qui rapporte le message est son destinataire.
const notes = lines(`
Le cabinet/Votre consultation est avancée à quatorze heures/ma consultation est avancée à quatorze heures
La secrétaire/Votre dossier est prêt/mon dossier est prêt
Le dentiste/Votre prochain contrôle aura lieu en mai/mon prochain contrôle aura lieu en mai
La pharmacienne/Votre commande vient d’arriver/ma commande vient d’arriver
La réceptionniste/Votre place est réservée au premier rang/ma place est réservée au premier rang
Le médecin/Je vous rappellerai cet après-midi/il me rappellera cet après-midi
La responsable/Notre permanence fermera à midi/sa permanence fermera à midi
Le service des visites/Votre badge reste valable demain/mon badge reste valable demain
L’assistante/Je peux vous proposer le créneau du matin/elle peut me proposer le créneau du matin
Le chauffeur/Je vous attends devant la clinique/il m’attend devant la clinique
La caisse/Votre remboursement apparaîtra vendredi/mon remboursement apparaîtra vendredi
Le service social/Votre entretien se déroule au deuxième étage/mon entretien se déroule au deuxième étage
La réception/Votre interprète sera là à l’heure prévue/mon interprète sera là à l’heure prévue
La secrétaire/Mon collègue vous envoie une confirmation/son collègue m’envoie une confirmation
L’opticien/Vos lunettes seront prêtes mardi/mes lunettes seront prêtes mardi
La conseillère/Je vous transmets les coordonnées du centre/elle me transmet les coordonnées du centre
Le responsable/La salle d’attente a changé/la salle d’attente a changé
Le secrétariat/Avez-vous votre carte d’assurance/j’ai ma carte d’assurance
L’assistante/Êtes-vous disponible jeudi matin/je suis disponible jeudi matin
Le médecin/Comprenez-vous ma question/je comprends sa question
La pharmacienne/Voulez-vous un reçu/je veux un reçu
Le service des admissions/Avez-vous déjà un dossier ici/j’ai déjà un dossier ici
La réceptionniste/Connaissez-vous le nom du médecin/je connais le nom du médecin
Le conducteur/Avez-vous besoin de la rampe/j’ai besoin de la rampe
La bénévole/Pouvez-vous attendre dans le hall/je peux attendre dans le hall
L’infirmière/Souhaitez-vous un interprète/je souhaite un interprète
Le cabinet/Votre adresse a-t-elle changé/mon adresse a changé
La clinique/Venez-vous avec une autre personne/je viens avec une autre personne
Le dentiste/Avez-vous reçu mon message/j’ai reçu son message
La secrétaire/Faut-il modifier votre numéro de téléphone/il faut modifier mon numéro de téléphone
Le centre/Préférez-vous une confirmation écrite/je préfère une confirmation écrite
L’accueil du centre/Pouvez-vous revenir avant midi/je peux revenir avant midi
Le service de facturation/Votre facture est-elle complète/ma facture est complète
La conseillère/Vos enfants sont-ils aussi inscrits/mes enfants sont aussi inscrits
Le cabinet/Apportez votre liste de médicaments/apporter ma liste de médicaments
Le standard/Rappelez le secrétariat ce matin/rappeler le secrétariat ce matin
La pharmacie/Présentez votre ordonnance au comptoir/présenter mon ordonnance au comptoir
La secrétaire/Indiquez votre date de naissance/indiquer ma date de naissance
Le transporteur/Attendez la navette à la sortie/attendre la navette à la sortie
La réceptionniste/Remplissez la première page du formulaire/remplir la première page du formulaire
L’assistante/Confirmez votre présence par SMS/confirmer ma présence par SMS
L’accueil/Entrez par la porte latérale/entrer par la porte latérale
Le service des visites/Laissez votre manteau au vestiaire/laisser mon manteau au vestiaire
La conseillère/Envoyez une copie de votre contrat/envoyer une copie de mon contrat
Le secrétariat/Notez la nouvelle heure sur votre agenda/noter la nouvelle heure sur mon agenda
L’opticien/Revenez avec votre ancienne paire de lunettes/revenir avec mon ancienne paire de lunettes
Le médecin/Précisez votre demande au téléphone/préciser ma demande au téléphone
La permanence/Prenez un ticket à la borne/prendre un ticket à la borne
La caisse/Vérifiez le montant de votre facture/vérifier le montant de ma facture
La clinique/Signez cette autorisation avant votre départ/signer cette autorisation avant mon départ
`).map((line,i):ExerciseCase=>{
  const [speaker,quote,reported]=line.split('/')
  const statement=i<17, question=i>=17 && i<34
  const source=speaker+' · « '+quote+(question?' ?':'.')+' »'
  const prefix=statement ? ' me dit ' : ' me demande '
  const vowel=/^[aeiou]/.test(reported)
  const that=vowel?'qu’':'que '
  const ifWord=/^ils? /.test(reported)?'s’':'si '
  const to=vowel?'d’':'de '
  // Conserver la fin de la réplique dans la phrase à compléter.
  const cut=reported.indexOf(' ',reported.indexOf(' ')+1)
  const start=cut<0?reported:reported.slice(0,cut)
  const tail=reported.slice(start.length)
  const answer=(statement?that:question?ifWord:to)+start
  const wrong=(statement?ifWord:that)+start
  const other=(statement||question?to:ifWord)+start
  const reason=statement?'Après « me dit », l’information est introduite par que ou qu’.'
    :question?'Une question fermée se rapporte avec si. Le sujet précède le verbe.'
    :'Une consigne se rapporte avec de ou d’ et un infinitif.'
  return [source+' Comment rapportez-vous ces paroles ?',
    speaker+prefix+'['+answer+']'+tail+'.',wrong,other,source,
    'Commencez par « '+speaker+prefix.trimEnd()+' ». Adaptez les personnes.',
    undefined,reason]
})

export const cabinet = makeBank('b1-l09-1',
  'Au présent, utilisez que pour une annonce, si pour une question fermée et de pour une consigne.',
  'Transmettez le message sans citer les paroles.', notes,2)
