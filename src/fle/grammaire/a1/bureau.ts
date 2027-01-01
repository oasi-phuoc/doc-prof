import { makeBank } from '../model'
import { lines,task } from '../a1/support'

const equipement=lines(`
Je pars travailler dans le train./J’ai/d’un/ordinateur portable léger
La salle de réunion est vide./Nous avons/d’un/écran pour la présentation
Le curseur ne bouge plus./Tu as/d’une/souris d’ordinateur
La stagiaire veut garder sa présentation./Elle a/d’une/clé USB pour sa copie
Trois postes sont sans clavier./Vous avez/de/claviers pour les nouveaux employés
L’accueil doit imprimer les badges./Le gardien a/d’une/imprimante à l’entrée
Le cours du soir est en ligne./J’ai/d’un/casque audio avec micro
La facture comporte plusieurs montants./Le comptable a/d’une/calculatrice pour le total
Les feuilles sont séparées./Nous avons/d’une/agrafeuse pour le dossier
La secrétaire trie les notes./Elle a/de/trombones pour les courriers
Le livreur note les signatures./Il a/d’une/tablette dans son fourgon
La prise est loin du bureau./Tu as/d’un/câble plus long
Les feuilles vont dans le classeur./Vous avez/d’une/perforatrice à deux trous
L’écran est trop haut./La formatrice a/d’une/télécommande adaptée
Ma batterie est vide./J’ai/d’un/chargeur pour mon téléphone
Les techniciens se déplacent souvent./Ils ont/de/portables pour les visites
Je compare deux graphiques./J’ai/d’un/second écran
La souris ne fonctionne plus./Le bureau a/de/piles pour la souris
Les collègues échangent des fichiers./Elles ont/de/clés USB pour la formation
Tu écris sur une tablette./Tu as/d’un/petit clavier sans fil
L’imprimante signale une erreur./Nous avons/de/papier pour le bac
La pièce est bruyante./Vous avez/de/casques audio pour les appels
Le client demande un devis./La vendeuse a/d’une/calculatrice au comptoir
L’agrafeuse du service est cassée./J’ai/d’une/nouvelle agrafeuse
Les deux reçus vont ensemble./Tu as/d’un/trombone pour les reçus
Les stagiaires travaillent dehors./Les stagiaires ont/de/tablettes avec une protection
Le bureau installe trois écrans./Il a/de/câbles pour les appareils
Vous préparez des dossiers ensemble./Vous avez/de/perforatrices pour les groupes
Le projecteur reste allumé./Elle a/d’une/télécommande pour l’éteindre
Les téléphones sont livrés sans accessoires./Le service a/de/chargeurs pour les téléphones
La formation a lieu dans une autre ville./Vous avez/d’un/ordinateur portable pour le cours
Les clients ne voient pas les prix./Nous avons/d’un/grand écran à la caisse
La petite souris me fait mal à la main./J’ai/d’une/souris plus large
Le nouveau collègue sauvegarde son contrat./Il a/d’une/clé USB vide
La touche du clavier est cassée./Tu as/d’un/clavier de rechange
L’équipe imprime des photos./Elle a/d’une/imprimante couleur
Les visiteurs suivent la même vidéo./Ils ont/de/casques à l’accueil
Je calcule le prix de chaque colis./J’ai/d’une/calculatrice de poche
La relieuse est occupée./Nous avons/d’une/agrafeuse pour les petits rapports
Les courriers doivent partir ensemble./Vous avez/de/trombones pour le tri
Le vendeur montre un catalogue en ligne./Il a/d’une/tablette pour les clients
Le câble du chargeur est usé./Les apprentis ont/d’un/raccord de rechange
Un apprenti prépare le classeur du mois./L’apprenti a/d’une/perforatrice à quatre trous
Les deux salles ont un écran./Elles ont/de/télécommandes pour les écrans
Je change de bureau aujourd’hui./J’ai/d’un/chargeur de secours
Le téléphone ne suffit pas pour rédiger le rapport./Elle a/d’un/ordinateur avec clavier
Le moniteur reste noir./Le directeur a/d’un/écran de secours
Vous travaillez sur six ordinateurs./Vous avez/de/souris pour chaque poste
Tu veux transférer une vidéo./Tu as/d’une/clé USB de grande capacité
La photocopieuse manque de papier./Le secrétariat a/de/feuilles blanches
`)

const projets=lines(`
Je dois parler du budget./Je/1/préparer la réunion de lundi
Le directeur attend ton CV./Tu/2/passer un entretien d’embauche
La machine est nouvelle./Le technicien/3/suivre une formation
Le cours commence à huit heures./Nous/4/ouvrir la salle informatique
Vous avez fini le dossier./Vous/5/quitter le bureau
Les ouvriers sont en pause./Ils/6/retourner à l’usine
Le chantier ouvre demain./Je/1/chercher mon casque
Le client attend un colis./Tu/2/téléphoner au magasin
Un visiteur arrive./La secrétaire/3/descendre à la réception
Notre table est cassée./Nous/4/demander une réparation à l’atelier
Les livres sont dans des cartons./Vous/5/monter une étagère
Un appel arrive au bureau./Mes collègues/6/décrocher le téléphone
Le groupe a besoin du planning./Je/1/écrire les horaires au tableau
L’annonce est en ligne./Tu/2/envoyer ta candidature
La période d’essai est terminée./Elle/3/signer le contrat
L’équipe est au complet./Nous/4/commencer la réunion
La candidate arrive bientôt./Vous/5/organiser son entretien
Plusieurs postes sont libres./Les apprentis/6/choisir une formation
Je termine le cours./Je/1/éteindre les ordinateurs
Un collègue arrive demain./Tu/2/libérer un bureau
Le camion est vide./La conductrice/3/charger le camion à l’usine
Le chantier est prêt./Nous/4/installer le panneau
La vente commence demain./Vous/5/ouvrir le magasin plus tôt
Les visiteurs quittent la salle./Ils/6/rendre les badges à la réception
La scie est en panne./Je/1/prévenir le responsable de l’atelier
Le bureau manque de place./Tu/2/vider la grande étagère
Le numéro change demain./Le chef/3/communiquer le numéro de téléphone
Le tableau est plein./Nous/4/effacer les anciens prix
Le poste vous intéresse./Vous/5/compléter votre dossier de candidature
Le contrat est prêt./Les deux responsables/6/relire les conditions
Il faut une salle pour vendredi./Je/1/réserver la salle de réunion
Le rendez-vous change de date./Tu/2/confirmer le nouvel entretien
Le cours est complet./Le service/3/proposer une formation en juin
Le Wi-Fi ne marche pas./Nous/4/vérifier le réseau de la salle informatique
Votre bureau est en travaux./Vous/5/travailler à la maison
Le produit est terminé./Les employés/6/visiter l’usine de montage
Le client demande une photo./Je/1/photographier le chantier
La vitrine est vide./Tu/2/présenter les produits du magasin
Il faut des renseignements./Il/3/poser une question à la réception
Le cours de bois commence./Nous/4/préparer les outils de l’atelier
Le stock est mal rangé./Vous/5/numéroter les étagères
Les clients laissent un message./Les vendeuses/6/rappeler les clients
Je présente mon projet./Je/1/dessiner un plan au tableau
Tu cherches une place de stage./Tu/2/écrire une lettre de candidature
Le salaire est incorrect./La directrice/3/modifier le contrat
La réunion se termine./Nous/4/noter les décisions du groupe
La nouvelle équipe arrive./Vous/5/expliquer le travail aux collègues
Une entreprise recrute./Elles/6/déposer leur CV à l’accueil
La formation commence demain./Je/1/lire le programme du cours
Le chef part en vacances./Tu/2/prendre ses appels au bureau
`)

const formes=['vais','vas','va','allons','allez','vont']
export const materielBureau=makeBank('outilsBureau','J’ai besoin d’un stylo, d’une clé ou de feuilles. Devant un et une, de devient d’.',
  'Demandez le matériel nécessaire.',equipement.map(row=>{
    const [contexte,debut,article,objet]=row.split('/')
    const source='« '+debut+' » • besoin • '+objet
    const raison=article==='de'?'Le matériel est au pluriel ou sans quantité précise.':
      article==='d’un'?'Le nom est masculin singulier.':'Le nom est féminin singulier.'
    return task(debut+' besoin ['+article+'] '+objet+'.',['de','d’un','d’une'].filter(c=>c!==article),source,
      'Complétez avec de, d’un ou d’une.',contexte+' '+source+'. Comment demander le matériel ?',undefined,
      raison+' On écrit « besoin '+article+' '+objet+' ».')
  }),2)
export const activites=makeBank('entreprise','Au futur proche, conjuguez aller au présent et gardez le verbe de la tâche à l’infinitif.',
  'Annoncez ce qui va se passer dans l’entreprise.',projets.map(row=>{
    const [contexte,sujet,personne,action]=row.split('/')
    const i=Number(personne)-1
    const reponse=formes[i]
    const source=sujet+' • '+action
    return task(sujet+' ['+reponse+'] '+action+'.',[formes[(i+3)%6],formes[(i+1)%6]],source,
      'Annoncez cette action au futur proche.',contexte+' '+source+'. Que va-t-il se passer ?',undefined,
      'Avec « '+sujet+' », utilisez « '+reponse+' ». Gardez « '+action.split(' ')[0]+' » à l’infinitif.')
  }),2)
export const bureau=[materielBureau,activites]
