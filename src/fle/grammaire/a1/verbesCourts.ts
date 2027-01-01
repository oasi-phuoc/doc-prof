import { makeBank } from '../model'
import { lines, task } from './support'

// Les fiches courtes utilisent le verbe demandé par la leçon. Chaque ligne
// décrit la situation, puis la personne et la suite de la phrase.
const present=lines(`
Premier jour au cours/Je/suisse et je parle français
Carte des pays/Tu/italien et tu connais Rome
Nouveau voisin/Mon voisin/portugais
Deux étudiants de Séoul/Nous/coréens
Inscription du couple/Vous/de nationalité française
Club de quartier/Les deux amies/espagnoles
Passage au guichet/Je/originaire de Lausanne
Cours du soir/La nouvelle élève/allemande
Rendez-vous devant l’école/Tu/dans le bon bâtiment
Invitation à une fête/Mes parents/marocains
Première rencontre/Vous/nouveau dans cette classe
Présentation des sœurs/Nous/brésiliennes et nous vivons à Sion
Service de la commune/Je/ici pour mon permis
Stage à Genève/Le stagiaire/de nationalité belge
Deux voisins de palier/Ils/grecs et ils travaillent ensemble
Conversation dans le train/Tu/de quelle nationalité
Cours de langue/Elle/anglaise et elle apprend l’italien
Tournoi de football/Les joueurs du club/canadiens
Nationalité sur la fiche/Je/tunisien
Accueil des visiteurs/Vous/les premiers du groupe
Habiter en Suisse/Nous/à Fribourg depuis avril
Rencontre au café/Ma collègue/originaire de Dakar
Première visite/Tu/à la bonne adresse
Arrivée à l’aéroport/Les voyageuses/japonaises
Atelier de conversation/Je/le seul débutant
Présentation d’une équipe/Notre entraîneur/argentin
Photo du séjour/Vous/à gauche du guide
Nouveaux habitants/Nous/une famille de Neuchâtel
Demande de carte/La cliente/de nationalité égyptienne
Discussion entre amis/Tu/chez moi pour la première fois
Rentrée du groupe/Les étudiantes/polonaises
Entretien d’accueil/Je/française et j’habite en Valais
Formulaire de séjour/Mon père/citoyen de deux pays
Fête des voisins/Nous/les voisins du troisième étage
Question du secrétariat/Vous/originaire de quel pays
Mariage en été/Les témoins/autrichiens
Groupe du matin/Tu/avec les élèves de mon frère
Nouvelle inscription/La jeune femme/de nationalité vietnamienne
Café des langues/Je/ici pour parler allemand
Famille en voyage/Les enfants/au club de français
Accueil à l’hôtel/Vous/les invités de ce soir
Séjour chez des amis/Nous/en vacances au Portugal
Début du stage/Mon amie/italienne et elle parle trois langues
Photo de l’équipe/Tu/au milieu du groupe
Invités du festival/Les musiciens/sénégalais
Porte ouverte/Je/responsable des inscriptions
Correspondance à l’étranger/Mon correspondant/irlandais
Repas d’accueil/Nous/à la table des nouveaux élèves
Présentation des voisins/Les deux frères/d’origine espagnole
Première réunion/Vous/la personne à contacter`)

const metiers=lines(`
Dans le fournil/Le boulanger/un nouveau four
Prise de poste/J’/un badge avec mon prénom
Au restaurant/Tu/deux tables à servir
Apprentissage de mécanique/Nous/un cours au garage
Rendez-vous au salon/Vous/une cliente à onze heures
Chantier du centre/Les maçons/des gants de travail
Au comptoir/La vendeuse/une caisse près de la porte
Livraison en ville/J’/quatre colis dans mon camion
À la réception/Tu/le numéro de la chambre
Visite de l’atelier/Les menuisiers/un projet de table en bois
Équipe de nuit/Nous/une pause à minuit
Salon de coiffure/Elle/des ciseaux dans le tiroir
Première journée/Vous/un casier pour vos affaires
À la ferme/L’agriculteur/trois vaches et deux chèvres
Candidature/J’/une année d’expérience en cuisine
Au cabinet médical/Les assistantes/un agenda pour les visites
Marché du matin/Tu/des légumes à vendre
Dossier du client/La secrétaire/une lettre à envoyer
Magasin de sport/Nous/des chaussures en promotion
Service de nettoyage/Vous/les clés des bureaux
Travail au jardin/Le jardinier/une brouette rouge
Séance photo/J’/un appareil et deux objectifs
Téléphone de l’entreprise/Tu/un message du directeur
Garage du quartier/Les mécaniciennes/une voiture à réparer
Travail au bureau/Nous/une réunion dans la matinée
Dépôt de la poste/Le facteur/des paquets pour le village
École professionnelle/Vous/un diplôme de pâtissier
Sécurité du bâtiment/Les agents/une radio pour communiquer
Entretien d’embauche/J’/vingt ans et je cherche un stage
Chez la fleuriste/La patronne/une commande de roses
Au supermarché/Tu/un tablier pour le service
Retour de tournée/Nous/un rapport à écrire
Travaux de peinture/Les peintres/des pinceaux propres
Transport public/Le chauffeur/un horaire de nuit
Première cliente/J’/un rendez-vous à domicile
Équipe du soir/Vous/trois nouvelles collègues
Préparation du repas/La cuisinière/un menu végétarien
Cours de français/Tu/un manuel pour le travail
À la crèche/Les éducateurs/un groupe de petits enfants
Clinique vétérinaire/Nous/deux chats à examiner
Réparation urgente/L’électricien/un outil pour vérifier la prise
Au théâtre/J’/un costume pour le spectacle
Réunion du personnel/Vous/une question sur les vacances
Projet de couture/La couturière/du tissu pour une robe
Nouveau contrat/Tu/une période d’essai de trois mois
À la bibliothèque/Les bibliothécaires/des livres à classer
Devant l’école/Nous/un bus pour la sortie
Courrier du matin/J’/une facture à imprimer
Magasin de vélos/Mon collègue/une roue à changer
Fin du service/Les serveurs/des pourboires à partager`)

function presenter(rows:string[],unit:string) {
  const etre=unit==='etreA1'
  const formes=etre?['suis','es','est','sommes','êtes','sont']:['ai','as','a','avons','avez','ont']
  const verbe=etre?'être':'avoir'
  return makeBank(unit,
    etre?'Je suis, tu es, il est, nous sommes, vous êtes, elles sont.':'J’ai, tu as, il a, nous avons, vous avez, elles ont.',
    etre?'Présentez une personne avec être.':'Parlez du travail avec avoir.',
    rows.map((row,i)=>{
      const [situation,sujet,detail]=row.split('/')
      const index=sujet==='Je'||sujet==='J’'?0:sujet==='Tu'?1:sujet==='Nous'?3:sujet==='Vous'?4:/^(Les |Mes |Ils|Elles)/.test(sujet)?5:2
      const debut=sujet==='J’'?sujet:sujet+' '
      const fin=detail+(detail.includes('quel')?' ?':'.')
      const forme=formes[index]
      const choix=formes.filter(v=>v!==forme)
      const source=(sujet==='J’'?'Je':sujet)+' ('+verbe+') '+fin
      return task(debut+'['+forme+'] '+fin,[choix[i%5],choix[(i+2)%5]],source,
        'Mettez '+verbe+' au présent.',situation+' • '+source+' Quelle forme du verbe '+verbe+' convient ?',situation,
        'Au présent, écrivez « '+debut+forme+' ».')
    }),2)
}

export const presentations=[presenter(present,'etreA1'),presenter(metiers,'avoirA1')]
