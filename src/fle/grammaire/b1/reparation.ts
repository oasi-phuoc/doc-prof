import { lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Le devis fixe les montants. Les autres cartes précisent une information
// manquante ou un obstacle pour que le choix du ton dépende du destinataire.
const requests = lines(`
La pose figure sur le devis. Que demandez-vous pour le diagnostic ?/Dites-moi si le diagnostic est déduit/me dire si le diagnostic est déduit
Vous avez perdu votre reçu. Que demandez-vous à la caisse ?/Imprimez-moi un double du reçu/m’imprimer un double du reçu
Le technicien propose un écran plus cher. Comment comprendre cet écart ?/Expliquez-moi la différence de prix/m’expliquer la différence de prix
Le téléphone ne charge plus. Quel test demandez-vous en premier ?/Testez le chargeur avant de démonter le téléphone/tester le chargeur avant de démonter le téléphone
Vous travaillez le matin. Que demandez-vous pour le retrait ?/Fixez le rendez-vous après midi/fixer le rendez-vous après midi
Le prix annoncé change. Quelle trace écrite souhaitez-vous garder ?/Confirmez le nouveau montant par courriel/confirmer le nouveau montant par courriel
Votre collègue ira chercher le colis. Que demandez-vous à l’atelier ?/Remettez le colis à ma collègue/remettre le colis à ma collègue
L’écran se bloque parfois. Comment obtenir une preuve du problème ?/Notez la panne sur le bon de dépôt/noter la panne sur le bon de dépôt
Vous avez besoin de vos contacts. Quelle précaution demandez-vous ?/Sauvegardez mes contacts avant la réparation/sauvegarder mes contacts avant la réparation
Le devis concerne un autre modèle. Quelle information faut-il rectifier ?/Corrigez la référence du téléphone sur le devis/corriger la référence du téléphone sur le devis
Votre appareil est prêt mais la boutique est loin. Quel envoi demandez-vous ?/Expédiez le téléphone en recommandé/expédier le téléphone en recommandé
La facture mentionne des pièces inconnues. Comment vérifier le détail ?/Montrez-moi les pièces remplacées/me montrer les pièces remplacées
Le montant ne comprend pas le transport. Que demandez-vous au vendeur ?/Calculez les frais d’envoi/calculer les frais d’envoi
Le délai est trop long. Quelle aide serait utile entre-temps ?/Prêtez-moi un appareil de secours/me prêter un appareil de secours
Le téléphone appartient à votre entreprise. Comment obtenir la bonne facture ?/Adressez la facture à mon employeur/adresser la facture à mon employeur
Vous entendez mal le technicien. Que lui demandez-vous de répéter ?/Répétez la date de livraison/répéter la date de livraison
Vous ne voulez pas engager les travaux tout de suite. Quelle limite fixez-vous ?/Attendez mon accord avant de commander la batterie/attendre mon accord avant de commander la batterie
Le cadeau ne convient pas. Que demandez-vous à la place du remboursement ?/Échangez la coque contre une housse/échanger la coque contre une housse
Vous n’avez pas de carte. Comment vérifier le moyen de paiement ?/Acceptez les espèces/accepter les espèces
Votre écran est encore sous garantie. Quel document voulez-vous faire vérifier ?/Vérifiez mon certificat de garantie/vérifier mon certificat de garantie
Vous habitez à l’étage. Quelle précision demandez-vous pour la livraison ?/Prévenez-moi dix minutes avant votre arrivée/me prévenir dix minutes avant votre arrivée
Le devis reste sans réponse. Quel renseignement demandez-vous par téléphone ?/Donnez-moi le numéro du dossier/me donner le numéro du dossier
Deux lignes de la facture sont identiques. Quelle vérification demandez-vous ?/Contrôlez le nombre de câbles facturés/contrôler le nombre de câbles facturés
Le magasin ferme dans cinq minutes. Quel article voulez-vous réserver ?/Gardez-moi ce modèle jusqu’à demain/me garder ce modèle jusqu’à demain
Le nouveau clavier est différent. Quelle démonstration souhaitez-vous ?/Montrez-moi comment changer la langue/me montrer comment changer la langue
La pièce neuve est trop chère. Quelle autre pièce proposez-vous ?/Cherchons une pièce d’occasion/chercher une pièce d’occasion
Vous hésitez entre deux réparateurs. Que proposez-vous avant de signer ?/Comparons les délais des deux ateliers/comparer les délais des deux ateliers
La batterie ne tient plus. Comment éviter de remplacer tout l’appareil ?/Changeons seulement la batterie/changer seulement la batterie
Le service de livraison coûte trop cher. Quelle solution proposez-vous ?/Retirons la commande au comptoir/retirer la commande au comptoir
Le magasin ne répond pas. Quel autre contact proposez-vous ?/Écrivons au service après-vente/écrire au service après-vente
La réparation dépasse votre budget. Quel arrangement proposez-vous ?/Demandons un paiement en deux fois/demander un paiement en deux fois
L’écran neuf risque de se rayer. Quelle protection proposez-vous ?/Ajoutons un film de protection/ajouter un film de protection
La tablette reste noire. Comment montrer le défaut au vendeur à distance ?/Filmons la panne avec mon téléphone/filmer la panne avec mon téléphone
La garantie se termine bientôt. Quelle démarche proposez-vous cette semaine ?/Déposons l’appareil avant vendredi/déposer l’appareil avant vendredi
Votre sœur attend un outil. Comment éviter un achat pour un seul jour ?/Louons la perceuse pour samedi/louer la perceuse pour samedi
La boîte est abîmée. Quelle précaution proposez-vous à la réception ?/Photographions le carton avant de l’ouvrir/photographier le carton avant de l’ouvrir
Vous ne connaissez pas la taille de la pièce. Que proposez-vous d’apporter ?/Apportons le joint cassé au magasin/apporter le joint cassé au magasin
La vitre est fendue. Quel prix manque pour décider ?/Demandons un devis pour le remplacement de la vitre/demander un devis pour le remplacement de la vitre
Vous avez déjà le même câble. Quelle dépense proposez-vous de refuser ?/Retirons le câble du panier/retirer le câble du panier
La vis ne tient plus. Comment vérifier sa taille ?/Mesurons le diamètre avec cet outil/mesurer le diamètre avec cet outil
Les frais sont fixes par commande. Comment les partager ?/Regroupons nos achats sur une seule facture/regrouper nos achats sur une seule facture
Le chargeur chauffe. Quelle alternative proposez-vous au client ?/Échangeons le chargeur sous garantie/échanger le chargeur sous garantie
L’imprimante est lourde. Quel service à domicile suggérez-vous ?/Faisons venir le réparateur à la maison/faire venir le réparateur à la maison
Le modèle neuf coûte trop cher. Quelle offre voulez-vous examiner ?/Regardons les téléphones reconditionnés/regarder les téléphones reconditionnés
La panne revient après les travaux. Comment documenter le nouvel incident ?/Notons la date et le message d’erreur/noter la date et le message d’erreur
Vous partez en voyage. Comment éviter une livraison pendant votre absence ?/Reportons la livraison à notre retour/reporter la livraison à notre retour
Le meuble ne passe pas la porte. Que suggérez-vous aux livreurs ?/Enlevons les pieds de la table/enlever les pieds de la table
Le ticket devient illisible. Comment en garder une copie ?/Numérisons le ticket de caisse/numériser le ticket de caisse
Vous n’avez plus le mode d’emploi. Où chercher les instructions ?/Téléchargeons la notice du fabricant/télécharger la notice du fabricant
L’appareil de démonstration est en vente. Quel essai proposez-vous ?/Essayons les boutons avant de payer/essayer les boutons avant de payer
`).map((row,i):ExerciseCase => {
  const [cue,source,end]=row.split('/')
  const request=i<25
  const [answer,now,future]=request ? ['Pourriez-vous','Pouvez-vous','Pourrez-vous'] : ['On pourrait','On peut','On pourra']
  return [cue, '['+answer+'] '+end+(request?' ?':'.'), now, future, source+'.',
    request ? 'Posez une question polie avec « pouvoir » et « vous » au conditionnel.'
      : 'Faites une suggestion avec « on » et « pouvoir » au conditionnel.',
    request ? 'pouvoir, vous, conditionnel' : 'pouvoir, on, conditionnel',
    '« '+answer+' » '+(request?'adoucit la demande':'présente une solution possible')+'. « '+now+' » est au présent et « '+future+' » au futur.']
})

const handover = lines(`
Le réparateur/remet/la carte de garantie/la/aux clientes/leur/après le paiement
Je/montre/le devis/le/à la responsable/lui/avant les travaux
Nous/transmettons/les photos/les/au fabricant/lui/avec la déclaration de panne
La vendeuse/prête/le chargeur/le/aux touristes/leur/pour la journée
Vous/confiez/la tablette/la/au technicien/lui/avec sa housse
Le magasin/rembourse/les frais de port/les/aux acheteurs/leur/par virement
Le client/présente/le reçu/le/à la caissière/lui/pour un échange
Tu/demandes/la référence/la/aux vendeurs/leur/par téléphone
L’atelier/envoie/les pièces usées/les/à la cliente/lui/avec le rapport
On/explique/la procédure/la/à l’apprentie/lui/au comptoir
Le gérant/accorde/le rabais/le/aux habitués/leur/sur présentation de la carte
La boutique/réserve/les nouveaux modèles/les/aux abonnés/leur/jusqu’à samedi
Les livreurs/rapportent/la machine/la/à mon voisin/lui/en fin de journée
Nous/livrons/le meuble/le/aux propriétaires/leur/dans leur nouveau logement
Elle/remet/les clés du casier/les/au client/lui/contre une caution
La secrétaire/communique/la date de retrait/la/aux deux sœurs/leur/par message
Tu/retournes/le colis/le/au fournisseur/lui/dans son emballage
Le dépanneur/décrit/les dégâts/les/aux responsables/leur/sur place
Vous/proposez/la garantie prolongée/la/à la famille/lui/au moment de payer
La cliente/signale/le défaut/le/aux installateurs/leur/dès le premier essai
Je/rappelle/les conditions de vente/les/à mon collègue/lui/avant la signature
La caisse/verse/le remboursement/le/à la propriétaire/lui/sur son compte
Tu/adresses/la réclamation/la/aux deux magasins/leur/par courrier
Les clients/laissent/les appareils en panne/les/aux techniciennes/leur/pour le diagnostic
Le coursier/apporte/le double du contrat/le/à la gérante/lui/avant midi
Nous/réclamons/la notice/la/au vendeur/lui/en français
Vous/indiquez/les horaires de retrait/les/aux familles/leur/sur le bon de commande
Le réparateur/propose/le modèle de remplacement/le/aux étudiantes/leur/pour le week-end
La cliente/donne/la preuve du paiement/la/à la comptable/lui/en main propre
Le magasin/retourne/les outils réparés/les/à l’association/lui/par la poste
Le directeur/promet/la livraison gratuite/la/aux membres du club/leur/pour leur commande
Les techniciens/annoncent/le coût de la pose/le/au locataire/lui/avant leur arrivée
Je/rapporte/les écouteurs/les/aux vendeuses/leur/avec la boîte
Nous/montrons/la rayure/la/à l’assureur/lui/sur le parking
La vendeuse/conseille/le sac renforcé/le/aux voyageurs/leur/pour protéger la tablette
Vous/confiez/les montres/les/à l’horlogère/lui/pour changer les piles
Mon frère/demande/le numéro de suivi/le/à la livreuse/lui/à la sortie du dépôt
Le grossiste/facture/la pièce de rechange/la/aux garages/leur/au prix convenu
La technicienne/détaille/les tests prévus/les/aux clients/leur/pendant la visite
On/recommande/la housse étanche/la/au cycliste/lui/pour ses trajets
Tu/prêtes/le téléphone de secours/le/à ta collègue/lui/pendant la réparation
La cheffe de rayon/distribue/les bons de réduction/les/aux premiers clients/leur/à l’ouverture
Nous/confirmons/la réservation/la/aux organisateurs/leur/ce matin
Le fournisseur/réserve/le dernier exemplaire/le/à la boutique/lui/jusqu’à lundi
Le réparateur/présente/les options de paiement/les/à l’acheteuse/lui/sur son écran
La société/restitue/la caution/la/aux locataires/leur/après le contrôle
Les parents/offrent/le vélo réparé/le/à leur fille/lui/pour son anniversaire
Vous/retournez/les articles défectueux/les/aux fabricants/leur/avec une étiquette
Le vendeur/lit/la clause de garantie/la/à la cliente/lui/à voix haute
Je/donne/le code de retrait/le/aux voisins/leur/pour récupérer ma commande
`).map((row):ExerciseCase => {
  const [subject,verb,object,direct,to,person,detail]=row.split('/')
  const source=[subject,verb,object,to,detail].join(' ')+'.'
  return ['« '+source+' » Comment éviter les répétitions ?',
    subject+' ['+direct+' '+person+'] '+verb+' '+detail+'.',
    person+' '+direct, direct+' '+(person==='lui'?'leur':'lui'),
    source,'Remplacez la chose et le destinataire par deux pronoms.',undefined,
    '« '+direct+' » reprend « '+object+' ». « '+person+' » reprend « '+to+' ». Placez la chose avant le destinataire.']
})

export const reparation = [
  makeBank('b1-l05-1','« Pourriez-vous » adoucit une demande. « On pourrait » suggère une autre solution.',
    'Utilisez le conditionnel de pouvoir pour demander un service ou proposer une solution.', requests, 2),
  makeBank('b1-l05-2','Placez le, la ou les avant lui ou leur. Les deux pronoms précèdent le verbe.',
    'Reformulez le message de l’atelier avec deux pronoms.', handover, 2),
]
