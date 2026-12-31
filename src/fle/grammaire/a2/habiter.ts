import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Une démarche à annoncer, une question à poser sur place ou une décision
// à prendre le jour du déménagement. La personne vient de la situation.
const logement=lines(`
La régie accepte les candidatures dès demain. • Je/vais/déposer mon dossier
Il manque une attestation de salaire. • Tu/vas/contacter ton employeur
Nos pièces d’identité sont dans la pochette. • Nous/allons/faire deux photocopies
Les candidats attendent dans le hall. • Ils/vont/remplir le formulaire de location
La ligne de la régie est occupée. • Vous/allez/rappeler la régie après le repas
Le propriétaire propose deux dates. • Mon frère/va/confirmer la visite de samedi
Les anciens locataires quittent le studio. • La régie/va/publier une annonce
J’ai un doute sur les charges. • Je/vais/relire le projet de bail
La banque ouvre à huit heures. • Nous/allons/verser la caution demain
Le pavillon donne sur une école. • Nos voisins/vont/visiter le pavillon à la récréation
La famille veut un jardin. • Elle/va/chercher une villa à la campagne
Le loyer dépasse votre budget. • Vous/allez/refuser cet appartement
Ton contrat finit en mars. • Tu/vas/demander un délai de départ
La propriétaire a reçu cinq dossiers. • Elle/va/choisir le prochain locataire
L’annonce ne donne pas l’étage. • On/va/envoyer une question au propriétaire
Deux appartements ont le même prix. • Nous/allons/comparer les surfaces
Les charges changent selon la saison. • Je/vais/demander le montant du chauffage en hiver
Ton dossier est trop lourd pour un courriel. • Tu/vas/apporter les documents en personne
La visite est prévue pour demain. • Le concierge/va/préparer les clés
Le bail est prêt. • Les colocataires/vont/signer le contrat ensemble
La régie demande une réponse écrite. • Vous/allez/rédiger une lettre de motivation
La petite chambre convient à ma fille. • Je/vais/mesurer la place pour son bureau
La date de remise des clés reste inconnue. • Nous/allons/vérifier la date avec le gérant
Le studio est meublé. • Tu/vas/demander la liste des meubles
Ma tante veut vivre plus près de son travail. • Elle/va/lire les offres du quartier
La résidence a une place libre au sous-sol. • Vous/allez/réserver une place de parc
L’annonce accepte les animaux. • Mes amis/vont/présenter leur chien à la propriétaire
Un voisin propose de m’aider. • Je/vais/lui montrer les annonces de la semaine
La maison est loin de la gare. • Le couple/va/calculer la durée du trajet
Le jardin donne sur la route. • Nous/allons/revenir à une heure de pointe
Ton adresse a changé. • Tu/vas/corriger les coordonnées sur le dossier
Le logement est au quatrième étage. • Vos parents/vont/vérifier la présence d’un ascenseur
Une visite de groupe débute à dix heures. • Vous/allez/rejoindre les autres candidats
La date ne convient plus. • Je/vais/déplacer mon rendez-vous à lundi
Le contrat comporte une erreur. • Le gérant/va/modifier la première page
Le quartier est nouveau pour nous. • Nous/allons/repérer les commerces près du logement
Le loyer semble très bas. • Tu/vas/contrôler le prix sur le site de la régie
Les dossiers sont complets. • Les employés/vont/appeler les personnes retenues
Le bailleur demande une garantie. • Ma banque/va/ouvrir un compte de garantie
La candidature est en ligne. • Vous/allez/joindre le certificat demandé
Une autre visite a été annulée. • Je/vais/accepter la place de demain soir
La cour est commune. • Les familles/vont/se renseigner sur les règles du jardin
Le propriétaire veut mon numéro. • Je/vais/laisser mes coordonnées à l’accueil
La date limite approche. • Nous/allons/terminer notre demande ce soir
Le logement est disponible début juin. • Tu/vas/annoncer ton arrivée pour le premier juin
L’école est à quinze minutes. • Ma sœur/va/faire le trajet à pied
Le local à vélos est fermé. • Vous/allez/chercher le concierge
Un étudiant cherche une chambre. • Il/va/répondre à une offre de colocation
L’agence a donné son accord. • Mes collègues/vont/fêter leur installation
Les démarches sont terminées. • Nous/allons/garder une copie du dossier
`)
const visite=lines(`
Le salon est sombre. • Est-ce que vous/allez/ajouter une lampe au salon
Il manque un appareil dans la cuisine. • Quand est-ce que le propriétaire/va/installer le four
Le garde-corps bouge. • Qui/va/réparer le balcon
Il manque une porte. • Est-ce que la chambre/va/rester ouverte
Il y a deux caves sans numéro. • Quelle cave est-ce que nous/allons/utiliser
Le radiateur est froid. • Quand est-ce que les techniciens/vont/remettre le chauffage en marche
Le placard est plein de cartons. • Est-ce que vous/allez/vider le placard avant lundi
Une prise est cassée. • Qui/va/changer la prise du salon
La clé tourne mal. • Quand est-ce que le serrurier/va/remplacer la serrure
La clôture penche. • Est-ce que les voisins/vont/redresser la clôture
Le portail grince. • Comment est-ce que vous/allez/régler le portail
Les volets sont abîmés. • Est-ce que le peintre/va/repeindre les volets
Le plancher craque. • Quand est-ce que l’équipe/va/contrôler le plancher
La cheminée est noire. • Qui/va/nettoyer la cheminée cet hiver
Le mur du couloir est humide. • Est-ce que la régie/va/traiter le mur
La douche n’a pas de rideau. • Où est-ce que je/vais/fixer la barre
Le balcon donne sur la rue. • Est-ce que les ouvriers/vont/poser des fenêtres isolantes
Le plafond a des taches. • Quand est-ce que vous/allez/refaire le plafond
La petite chambre est vide. • Où est-ce que tu/vas/placer ton lit
Deux personnes partagent la pièce. • Comment est-ce que nous/allons/séparer les espaces
La lumière du couloir reste allumée. • Est-ce que l’électricien/va/vérifier le bouton
Le frigo est très ancien. • Est-ce que vous/allez/garder ce réfrigérateur
La visite du grenier est prévue. • Quand est-ce que nous/allons/voir le grenier
Une étagère tient mal. • Qui/va/fixer les étagères
La porte de la cour est bloquée. • Comment est-ce que les enfants/vont/entrer dans la cour
Les meubles sont encore en place. • Quels meubles est-ce que vous/allez/laisser ici
Le plan est difficile à comprendre. • Est-ce que je/vais/recevoir un plan avec les mesures
Il reste un câble au plafond. • Quand est-ce que le concierge/va/enlever le câble
La baignoire est fissurée. • Qui/va/changer la baignoire
Le salon donne sur un chantier. • Combien de temps est-ce que les travaux/vont/durer
Il manque une poignée. • Est-ce que tu/vas/signaler la poignée cassée
Les robinets fuient. • Quand est-ce que le plombier/va/passer
La fenêtre ne s’ouvre plus. • Est-ce que la propriétaire/va/prévenir le menuisier
Le bureau est minuscule. • Où est-ce que nous/allons/ranger les livres
Le couloir est étroit. • Comment est-ce que vous/allez/faire passer le canapé
La buanderie est au sous-sol. • Quel jour est-ce que je/vais/pouvoir utiliser la machine
Les voisins montent un abri. • Est-ce qu’ils/vont/occuper tout le jardin
Une vitre est fendue. • Qui/va/payer la nouvelle vitre
Le parquet est rayé. • Qui/va/noter les rayures dans le rapport
Le couloir mène à deux portes. • Laquelle est-ce que tu/vas/ouvrir en premier
Le chauffage est collectif. • Comment est-ce que la régie/va/calculer les charges
Le jardin manque d’eau. • Qui/va/arroser les plantes
Nous hésitons entre deux étages. • Quel appartement est-ce que nous/allons/revoir demain
Les enfants ont des vélos. • Où est-ce qu’ils/vont/mettre les vélos
L’ascenseur est à l’arrêt. • Quand est-ce que les réparateurs/vont/revenir
Le garage est occupé. • Est-ce qu’une place/va/se libérer bientôt
Il reste des travaux de peinture. • Quelle couleur est-ce que tu/vas/choisir
Les portes ont plusieurs verrous. • Combien de clés est-ce que vous/allez/remettre au locataire
L’eau chaude est coupée. • Est-ce que je/vais/avoir de l’eau chaude ce soir
La visite touche à sa fin. • Quand est-ce que nous/allons/recevoir votre réponse
`)
const cartons=lines(`
Le miroir est fragile. • Nous/allons/protéger le miroir avec une couverture
La porte est trop étroite. • Je/!vais/forcer le passage du canapé
La commode a six tiroirs. • Tu/vas/retirer les tiroirs avant de la porter
Les voisins ont besoin du couloir. • Ils/!vont/bloquer le couloir avec les cartons
Le buffet est plus haut que la porte. • Les déménageurs/vont/incliner le buffet
Le poids dépasse la limite de la cabine. • Vous/!allez/prendre cet ascenseur
Le tapis prend trop de place. • Je/vais/rouler le grand tapis du salon
Le camion arrive dans une heure. • On/va/libérer la place de stationnement
Une vitre dépasse du carton. • Tu/!vas/fermer le carton comme ça
Le tabouret a un pied cassé. • Nous/!allons/monter sur le tabouret
Les vis du lit sont très petites. • Vous/allez/ranger les vis dans un sachet
Le fauteuil appartient à la régie. • Ma sœur/!va/emporter le fauteuil
L’armoire passe en plusieurs parties. • Mon père/va/démonter les portes de l’armoire
Il reste des affaires dans le salon. • Nous/!allons/rendre les clés ce matin
La vaisselle doit rester droite. • Les amis/vont/dessiner une flèche sur le carton
Le parquet est neuf. • Je/!vais/traîner la table sur le sol
Ton chat a peur du bruit. • Tu/vas/confier ton chat à une voisine
Le camion est déjà plein. • Les livreurs/!vont/ajouter la penderie
Un ami a un diable pour les charges lourdes. • Je/vais/emprunter son diable
Les cartons sont ouverts en bas. • Vous/!allez/remplir ces cartons de livres
Les coussins se salissent facilement. • Nous/allons/emballer les coussins dans des housses
Il pleut et le balcon est découvert. • On/!va/laisser les meubles dehors
Le lit doit passer par les escaliers. • Mes collègues/vont/porter le lit à deux
La fenêtre donne sur une cour très fréquentée. • Tu/!vas/lancer les sacs par la fenêtre
La table est en verre. • Vous/allez/séparer le plateau des pieds
Les valises sont très lourdes. • Je/!vais/descendre les deux valises en même temps
Le nouveau logement est au quatrième étage. • Nous/allons/réserver le monte-meubles
Un passage doit rester libre dans l’escalier. • Les voisins/!vont/poser les chaises sur les marches
Tu as besoin de tes médicaments ce soir. • Tu/vas/garder tes médicaments dans ton sac
Le local reste fermé toute la semaine. • Vous/!allez/déposer le vélo demain matin dans ce local
Les déménageurs doivent trouver chaque pièce. • Je/vais/noter la destination sur les cartons
Le sol de la cuisine est mouillé. • Nous/!allons/déplacer le frigo tout de suite
Le bureau ne rentre pas dans la voiture. • Le conducteur/va/revenir avec la camionnette
La lampe a une ampoule fragile. • Tu/!vas/mettre la lampe sous les outils
Le canapé a une tache ancienne. • Vous/allez/prendre une photo avant le départ
Il faut garder les papiers à portée de main. • Ils/!vont/charger les passeports dans le camion
Les clés des deux logements se ressemblent. • Je/vais/attacher un ruban aux anciennes clés
Le passage est réservé aux pompiers. • Le chauffeur/!va/garer le camion devant la sortie
Les plantes manquent d’eau. • Ma tante/va/arroser les plantes à l’arrivée
Le buffet est trop lourd pour une personne. • Je/!vais/soulever le buffet sans aide
La dernière caisse est fermée. • Nous/allons/faire le tour des pièces vides
Le four fonctionne encore. • Vous/!allez/jeter le four à la déchèterie
Le contrat prévoit une remise demain. • Tu/vas/préparer le dossier pour la remise des clés
Les cartons servent une deuxième fois. • Mes amis/!vont/déchirer les cartons
Le camion est vide. • Les employés/vont/rendre le véhicule au dépôt
Le voisin travaille de nuit et dort encore. • Nous/!allons/percer les murs maintenant
Le nouveau salon a une grande fenêtre. • Vous/allez/installer le fauteuil près de la fenêtre
Ton bail interdit les trous dans les portes. • Tu/!vas/visser un crochet sur la porte
Il y a un repas pour les bénévoles. • La locataire/va/remercier ses amis autour du repas
Le plafond est trop bas pour le grand lit. • Nous/!allons/installer le lit en hauteur
`)

function projet(unit:string,rows:string[]) {
  const question=unit==='visiteA2'
  const transfert=unit==='demenagementA2'
  const formes=['vais','vas','va','allons','allez','vont']
  const negation=(v:string)=>(v.startsWith('a')?'n’':'ne ')+v+' pas'
  return makeBank(unit,question?'Gardez le mot interrogatif. Accordez aller avec le sujet de la question puis ajoutez un infinitif.':
    transfert?'Pour refuser une action prévue, placez ne ou n’ et pas autour du verbe aller. Gardez l’infinitif.':
      'Pour annoncer une démarche prévue, conjuguez aller au présent et ajoutez un infinitif.',
    question?'Posez la question au futur proche.':'Écrivez la décision au futur proche.',
    rows.map((row,i)=>{
      const [indice,action]=row.split(' • ')
      const [debut,marque,infinitif]=action.split('/')
      const non=marque.startsWith('!')
      const verbe=marque.replace('!','')
      const sujet=debut.split(/est-ce qu(?:e |’)/i).pop()!
      const sens=non?'À éviter':'À faire'
      const answer=non?negation(verbe):verbe
      const choix=formes.filter(f=>f!==verbe)
      const erreur=choix[i%choix.length]
      const autre=transfert?(non?verbe:negation(verbe)):choix[(i+1)%choix.length]
      const source=debut+' • '+infinitif
      const change=question?'Posez la question au futur proche.':non?'Refusez cette idée au futur proche avec ne … pas.':'Présentez ce projet au futur proche.'
      return task(debut+' ['+answer+'] '+infinitif+(question?' ?':'.'),[non?negation(erreur):erreur,autre],source,
        change,indice+' '+(transfert?sens+' • ':'')+source+'. '+
          (question?'Quelle question posez-vous ?':transfert?'Quelle décision annoncez-vous ?':'Quelle démarche annoncez-vous ?'),transfert?sens:indice,
        'Avec « '+sujet+' », utilisez « '+verbe+' ». '+
          (non?'La négation entoure ce verbe.':question?'Le point d’interrogation termine la question.':'Le deuxième verbe reste à l’infinitif.'))
    }),2)
}
export const habiter=[projet('a2-l03',logement),projet('visiteA2',visite),projet('demenagementA2',cartons)]
