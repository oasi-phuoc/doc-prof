import { makeBank } from '../model'
import { lines,task,vowel } from '../a1/support'

// Il s’agit de reformuler un besoin exprimé au cabinet ou à l’accueil.
// Les situations restent dans le cadre de la communication au cabinet.
const garde=lines(`
La réception demande mon identité./je/montrer/montre/ma carte d’assurance
Ton médecin a changé de cabinet./tu/vérifier/vérifies/la nouvelle adresse
Le cabinet ferme dans une heure./nous/prendre/prenions/rendez-vous maintenant
La patiente a une question sur son dossier./elle/parler/parle/au médecin de garde
La salle d’attente est pleine./vous/suivre/suiviez/les indications de la réception
Les parents accompagnent leur fils./ils/apporter/apportent/son carnet de santé
Le thermomètre indique un nombre différent./je/dire/dise/le résultat au médecin
L’assistante me demande quand la toux a commencé./je/préciser/précise/la date
Le médecin prépare la consultation./il/avoir/ait/le dossier du patient
La douleur dans le dos est nouvelle./tu/décrire/décrives/la douleur
Les étudiantes visitent la pharmacie./elles/poser/posent/leurs questions à la pharmacienne
Notre fille a de la fièvre./nous/expliquer/expliquions/la situation à l’accueil
La pharmacie de garde est loin./vous/chercher/cherchiez/le trajet en bus
La pommade porte deux noms./je/demander/demande/une explication au pharmacien
La réception signale un retard./tu/patienter/patientes/encore quelques minutes
Lucas lit la consigne à l’entrée du cabinet./il/mettre/mette/son masque avant de passer la porte
Le patient attend un appel de l’hôpital./il/garder/garde/son téléphone près de lui
Les infirmières changent d’équipe./elles/transmettre/transmettent/les messages au cabinet
Le formulaire est en français./nous/trouver/trouvions/une personne pour traduire
Une question concerne la seringue sur la table./vous/attendre/attendiez/la réponse de l’infirmière
J’ai oublié le nom de ma pharmacie./je/retrouver/retrouve/son adresse sur le reçu
Le rendez-vous de demain est annulé./tu/choisir/choisisses/une autre date
La patiente entend le numéro./elle/noter/note/le numéro du cabinet
Deux frères accompagnent leur grand-mère./ils/savoir/sachent/où se trouve l’accueil
La trousse de secours appartient au club./nous/prévenir/prévenions/la responsable du club
Le médecin demande votre liste de médicaments./vous/présenter/présentiez/votre pilulier
Le téléphone du cabinet sonne sans réponse./je/laisser/laisse/un message clair
La salle du médecin est à l’étage./tu/prendre/prennes/l’ascenseur à droite
Un médecin prépare une attestation./il/signer/signe/le document demandé
La patiente doit expliquer son mal de tête./elle/indiquer/indique/le moment de la journée
Les enfants attendent leur tour./ils/rester/restent/avec leur père
Les deux secrétaires organisent la garde./elles/finir/finissent/le planning du dimanche
Nous accompagnons une voisine à l’hôpital./nous/connaître/connaissions/le nom du service
Vos coordonnées ont changé./vous/remplir/remplissiez/une nouvelle fiche
Le médecin veut me revoir./je/revenir/revienne/demain au cabinet
La date du rendez-vous est mal écrite./tu/lire/lises/le message de confirmation
Le client cherche un médecin qui parle italien./il/appeler/appelle/le centre de garde
La secrétaire prépare une lettre./elle/écrire/écrive/le nom du médecin
Les parents ont deux cartes d’assurance./ils/donner/donnent/la carte de leur enfant
Nous recevons le courrier du cabinet./nous/classer/classions/les réponses des patients
La porte du cabinet est fermée./vous/sonner/sonniez/à l’entrée principale
J’ai besoin d’un interprète./je/organiser/organise/la traduction avant la visite
Le médecin te pose deux questions./tu/répondre/répondes/à la première question
Un patient reçoit un plan de l’hôpital./il/voir/voie/le plan avant de partir
La secrétaire reçoit le dossier du centre médical./elle/envoyer/envoie/la copie au bon service
Les visiteurs attendent le dernier bus./ils/partir/partent/avant la fermeture du hall
Les voisines aident à la permanence./elles/être/soient/à l’accueil à huit heures
Le prochain cabinet de garde change de rue./nous/aller/allions/à la nouvelle adresse
La demande se fait par téléphone./vous/épeler/épeliez/votre nom de famille
Je n’ai pas compris l’heure proposée./je/faire/fasse/répéter l’heure du rendez-vous
`)
const dents=lines(`
Mon premier rendez-vous approche./je/remplir/remplisse/le questionnaire du dentiste
Ta dent te gêne./tu/montrer/montres/la dent au dentiste
Le patient ne comprend pas la question./il/demander/demande/une explication
La dentiste veut regarder le fond de la bouche./elle/prendre/prenne/le miroir dentaire
La radiographie est encore dans l’autre cabinet./nous/obtenir/obtenions/une copie
La salle d’attente a changé./vous/suivre/suiviez/les panneaux bleus
Les enfants participent à un atelier./ils/apporter/apportent/une brosse à dents
Les assistantes reçoivent une classe./elles/préparer/préparent/la salle pour la visite
La dentiste me demande où se trouve la douleur./je/décrire/décrive/la sensation dans ma joue
Le cabinet propose deux horaires./tu/réserver/réserves/la visite du matin
Le dentier est dans sa boîte./il/ouvrir/ouvre/la boîte devant le dentiste
La patiente signale une gêne à la langue./elle/préciser/précise/le côté qui la gêne
La facture du cabinet arrive par courriel./nous/vérifier/vérifiions/le prix de la radiographie
La dentiste explique le rôle du fil dentaire./vous/écouter/écoutiez/la démonstration
Les parents inscrivent deux enfants./ils/donner/donnent/les dates de naissance
Les apprenties présentent les instruments./elles/nommer/nomment/les objets sur le plateau
J’ai une question sur mon dentifrice./je/parler/parle/de mon dentifrice au dentiste
La date du contrôle est proposée./tu/confirmer/confirmes/le prochain rendez-vous
Le dentiste cherche une image précise./il/regarder/regarde/la dernière radiographie
Une enfant vient sans sa carte./elle/dire/dise/le nom de son assurance
Le cabinet prépare notre dossier./nous/transmettre/transmettions/le courrier de l’assurance
Le nom de la rue a changé./vous/noter/notiez/le nouveau lieu de consultation
Les élèves cherchent un renseignement./ils/lire/lisent/la fiche sur l’hygiène
Les deux collègues installent le matériel./elles/essayer/essaient/le nouvel écran
Le dessin de la bouche est trop petit./je/voir/voie/le modèle de plus près
L’assistante demande comment tu te sens./tu/expliquer/expliques/ce qui te fait mal
Le patient a oublié le nom du comprimé./il/retrouver/retrouve/la boîte pour le médecin
Une personne souhaite un devis./elle/attendre/attende/le document à la réception
Le cabinet ferme pour les vacances./nous/choisir/choisissions/une date en septembre
Vous avez pris une photo de votre dent./vous/envoyer/envoyiez/la photo au cabinet
Les enfants découvrent les dents sur un modèle./ils/compter/comptent/les dents du haut
Deux écolières participent à l’atelier./elles/poser/posent/la brosse sur le modèle
Mon dernier contrôle date de deux ans./je/reprendre/reprenne/contact avec le secrétariat
La salle de soins est au premier étage./tu/monter/montes/avec l’assistante
Le dentiste reçoit une enfant inquiète./il/présenter/présente/le miroir avant la visite
Une patiente doit prévenir de son retard./elle/téléphoner/téléphone/au secrétariat
Nous préparons une sortie de classe./nous/organiser/organisions/la rencontre avec le dentiste
Votre dossier est presque prêt./vous/signer/signiez/le formulaire de contact
Les visiteurs veulent faire une photo./ils/avoir/aient/l’accord du cabinet
Les assistantes terminent la journée./elles/répondre/répondent/aux derniers messages
Mon rendez-vous vient de changer./je/aller/aille/au cabinet vendredi
Le dentiste te parle du prochain contrôle./tu/écrire/écrives/la date dans ton agenda
Le patient a deux questions sur sa facture./il/faire/fasse/une liste de ses questions
La responsable prépare un atelier d’hygiène./elle/trouver/trouve/des affiches pour les enfants
Le patient passe avant notre groupe./nous/rester/restions/dans la salle d’attente
L’assistante veut vous remettre un dossier./vous/venir/veniez/le prendre avant midi
Les deux enfants sortent de la consultation./ils/rejoindre/rejoignent/leur père dans le hall
Les deux praticiennes expliquent les tarifs./elles/être/soient/disponibles pour les questions
La facture sera envoyée à la maison./je/indiquer/indique/mon adresse actuelle
Le prochain atelier est déjà complet./tu/mettre/mettes/ton nom sur la liste d’attente
`)

function cabinet(unit:string,rows:string[]) {
  return makeBank(unit,'Après il faut que, utilisez le subjonctif. Devant il, elle, ils ou elles, écrivez qu’.',
    'Formulez une nécessité avec il faut que et le subjonctif.',
    rows.map(row=>{
      const [situation,qui,infinitif,verbe,fin]=row.split('/')
      const debut='Il faut qu'+(vowel(qui)?'’':'e ')+(qui==='je' && vowel(verbe)?'j’':qui+' ')
      const erreur=verbe.endsWith('iez')?verbe.slice(0,-3)+'ions':
        verbe.endsWith('ions')?verbe.slice(0,-4)+'iez':verbe==='soient'?'soit':verbe==='aient'?'ait':verbe.endsWith('ent')?verbe.slice(0,-2):
        verbe.endsWith('es')?verbe.slice(0,-1):verbe==='ait'?'aient':verbe+'s'
      const source=qui+' • '+infinitif+' '+fin
      return task(debut+'['+verbe+'] '+fin+'.',[infinitif,erreur],source,
        'Commencez par « Il faut que » et utilisez le subjonctif.',situation+' '+source+'. Quelle est la consigne ?',
        infinitif,'Après « Il faut que », avec « '+qui+' », utilisez « '+verbe+' » au subjonctif.')
    }),2)
}
export const consultations=[cabinet('gardeA2',garde),cabinet('a2-l15',dents)]
