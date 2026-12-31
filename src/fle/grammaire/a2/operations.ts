import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Dans chaque dialogue, un fait explique la réponse négative. La personne
// qui répond doit parfois changer le sujet ou le déterminant possessif.
const operations = lines(`
Il reste une étape dans votre application. • Vous avez confirmé le virement ? • Je [ai] confirmé le virement.
Votre banque attend votre passeport pour ouvrir le compte. • La banque a ouvert votre compte ? • La banque [a] ouvert mon compte.
La carte est coincée dans la machine. • Le distributeur a rendu ta carte ? • Le distributeur [a] rendu ma carte.
Tu as oublié ton code secret. • Tu as retiré les francs pour le voyage ? • Je [ai] retiré les francs pour le voyage.
La lettre est encore au bureau de poste. • Tes parents ont reçu leur chéquier ? • Mes parents [ont] reçu leur chéquier.
Le conseiller est en vacances. Son téléphone est éteint. • Il a répondu à votre demande de crédit ? • Il [a] répondu à notre demande de crédit.
Les étudiants ne paient rien. • Vous avez payé la taxe du compte ? • Nous [avons] payé la taxe du compte.
Votre relevé de juin est encore en préparation. • Vous avez vérifié les dépenses de juin ? • Nous [avons] vérifié les dépenses de juin.
Le fichier dépasse la mémoire de ton téléphone. • Tu as téléchargé le relevé ? • Je [ai] téléchargé le relevé.
Ton frère attend le dernier jour du mois. • Il a versé son salaire sur le compte commun ? • Mon frère [a] versé son salaire sur le compte commun.
Le guichet automatique était hors service. • Vous avez déposé vos billets ? • Nous [avons] déposé nos billets.
Ton employeur connaît déjà ton compte. • Il a demandé ton RIB une deuxième fois ? • Il [a] demandé mon RIB une deuxième fois.
Le premier rendez-vous a lieu demain. • Ta fille a rencontré la conseillère ? • Ma fille [a] rencontré la conseillère.
La banque a refusé le prêt. Vous payez en espèces. • Vous avez acheté la voiture à crédit ? • Nous [avons] acheté la voiture à crédit.
Tes économies sont dans ta tirelire. • Tu as placé ton argent sur le compte d’épargne ? • Je [ai] placé mon argent sur le compte d’épargne.
Vous avez laissé le dossier sur la table. • Les employés ont vu les justificatifs ? • Les employés [ont] vu nos justificatifs.
Le centre d’appel a fermé à midi. • Tu as joint le service des cartes cet après-midi ? • Je [ai] joint le service des cartes cet après-midi.
Tes voisins gardent leur compte pour payer le loyer. • Ils ont fermé leur compte à Sion ? • Ils [ont] fermé leur compte à Sion.
Le paiement reste en attente. • Le propriétaire a reçu le loyer ? • Le propriétaire [a] reçu le loyer.
Les deux lignes de signature sont encore vides. • Les associés ont signé le contrat ? • Les associés [ont] signé le contrat.
Tu as glissé la carte du mauvais côté. • La machine a lu ta carte ? • La machine [a] lu ma carte.
Le site est en panne depuis hier. • Vous avez consulté le solde en ligne ce matin ? • Nous [avons] consulté le solde en ligne ce matin.
Le code est encore dans son enveloppe fermée. • Lina a changé son code personnel ? • Lina [a] changé son code personnel.
Tu dois attendre la réponse du vendeur. • Tu as annulé le paiement en ligne ? • Je [ai] annulé le paiement en ligne.
Les pièces sont interdites sur cet appareil. • Le distributeur a accepté la monnaie ? • Le distributeur [a] accepté la monnaie.
L’agence est fermée pour travaux. • Vous avez changé vos euros au guichet ? • Nous [avons] changé nos euros au guichet.
La cotisation reste au même prix cette année. • La direction a augmenté la cotisation ? • La direction [a] augmenté la cotisation.
Les documents sont toujours dans le coffre. • Le responsable a sorti les documents ? • Le responsable [a] sorti les documents.
Tu dois encore corriger le numéro du compte. • Tu as envoyé la facture au client ? • Je [ai] envoyé la facture au client.
Les clients ont versé le premier montant en janvier. Ils paient le reste en juin. • Ils ont remboursé tout le prêt en janvier ? • Ils [ont] remboursé tout le prêt en janvier.
Le plafond de retrait reste à 500 francs. • Votre banque a modifié la limite ? • Notre banque [a] modifié la limite.
La banque attend encore la demande de blocage. • Ta sœur a bloqué sa carte après sa perte ? • Elle [a] bloqué sa carte après sa perte.
La somme sur le lecteur est fausse. La vente est suspendue. • Les acheteurs ont validé le montant ? • Les acheteurs [ont] validé le montant.
Ton ami a oublié le reçu sur le comptoir. Il te demande de vérifier. • J’ai pris le reçu du retrait ? • Tu [as] pris le reçu du retrait.
Les bulletins de salaire manquent au dossier. • Les conseillers ont étudié la demande ? • Les conseillers [ont] étudié la demande.
Vous avez choisi les relevés sur papier. • Vous avez activé les relevés électroniques ? • Nous [avons] activé les relevés électroniques.
La banque attend la copie du bail. • La régie a transmis le contrat de location ? • La régie [a] transmis le contrat de location.
Il reste deux chiffres à écrire sur le formulaire du client. • J’ai fini de remplir le formulaire ? • Vous [avez] fini de remplir le formulaire.
Le nouveau tarif commence le mois prochain. • Les frais ont changé cette semaine ? • Les frais [ont] changé cette semaine.
Vous préférez payer chaque facture vous-mêmes. • Vous avez choisi le paiement automatique ? • Nous [avons] choisi le paiement automatique.
Ta mère cherche encore la bonne adresse. • Elle a posté la lettre de résiliation ? • Elle [a] posté la lettre de résiliation.
Ton ami a perdu le réseau. Son téléphone est resté silencieux. • J’ai reçu le message de sécurité ? • Tu [as] reçu le message de sécurité.
Les caissiers attendent le début de leur service. • Ils ont commencé leur travail ? • Les caissiers [ont] commencé leur travail.
Le retrait dépasse la limite du jour. • L’appareil a donné les billets ? • L’appareil [a] donné les billets.
Les parents veulent réfléchir jusqu’à lundi. • Ils ont accepté les conditions du prêt ? • Ils [ont] accepté les conditions du prêt.
Le client attend la lettre de la commune. Son adresse reste à déclarer. • J’ai déjà déclaré mon adresse à la banque ? • Vous [avez] déclaré votre adresse à la banque.
L’assurance attend le rapport de police. • Elle a remboursé la somme volée ? • Elle [a] remboursé la somme volée.
Tu as payé le repas en espèces. • Tu as utilisé ta carte de crédit ? • Je [ai] utilisé ma carte de crédit.
Les apprentis ont choisi le rendez-vous en agence. • Ils ont réservé la séance en ligne ? • Ils [ont] réservé la séance en ligne.
Tout l’argent des enfants est encore à la banque. • Ils ont dépensé leurs économies ? • Les enfants [ont] dépensé leurs économies.
`)

export const guichet = makeBank('banqueA2',
  'Au passé composé, placez n’ devant ai, as, a, avons, avez ou ont. Placez pas entre l’auxiliaire et le participe passé.',
  'Répondez par une phrase négative au passé composé.', operations.map(row=>{
    const [fait,question,phrase]=row.split(' • ')
    const auxiliaire=phrase.match(/\[([^\]]+)\]/)![1]
    const positive=phrase.replace('Je [','J’[').replace(/[\[\]]/g,'')
    const negative=phrase.replace('['+auxiliaire+']','[n’'+auxiliaire+' pas]')
    const autre=auxiliaire==='a'?'ont':'a'
    return task(negative,['n’'+auxiliaire,'n’'+autre+' pas'],positive,
      'Rectifiez cette information avec « ne … pas ».',fait+' '+question,fait,
      'La négation entoure « '+auxiliaire+' ». Le participe « '+phrase.split('] ')[1].split(' ')[0].replace(/\.$/,'')+' » vient après « pas ».')
  }),2)
