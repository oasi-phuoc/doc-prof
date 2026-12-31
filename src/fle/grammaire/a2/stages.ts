import { makeBank } from '../model'
import { lines,task,vowel } from '../a1/support'

// Les énoncés transmis au stagiaire et au candidat sont à rectifier.
// L’indice donne le sens voulu, y compris quand les trois formes sont grammaticales.
const pains=lines(`
J’ai changé de boulangerie./Je/travaille/plus/à la boulangerie du centre
Le grand batteur est réservé à la cheffe./Je/manie/jamais/le grand batteur
Tu es en congé ce matin./Tu/ouvres/pas/le magasin aujourd’hui
Le four est déjà vide./Le boulanger/cuit/plus/de baguettes à cette heure/des
La pâtissière prépare seulement les desserts./Elle/livre/jamais/le pain aux clients
Les croissants sont réservés./Nous/vendons/pas/ces croissants ce matin
La dernière brioche vient de partir./Vous/avez/plus/de brioche en vitrine/de la
Les apprentis travaillent toujours en binôme./Ils/restent/jamais/seuls près du four
La recette du jour est nature./Je/mets/pas/de chocolat dans cette brioche/du
La nouvelle machine mélange la pâte./Tu/utilises/plus/le batteur à main
Le pain doit refroidir avant la vente./Le vendeur/emballe/jamais/les pains chauds
Vous participez à la formation demain./Vous/préparez/pas/les tartes demain
La saison des fraises est terminée./La pâtisserie/propose/plus/de tarte aux fraises/une
Les clients choisissent les parfums en boutique./Nous/choisissons/jamais/les macarons à leur place
Le mardi est le jour de fermeture./Le magasin/ouvre/pas/ce mardi
Les pains au chocolat sont tous emballés./Les stagiaires/plient/plus/de sachets/des
Je suis toujours au laboratoire./Je/tiens/jamais/la caisse du magasin
Ton poste est au rayon des pâtisseries./Tu/ranges/pas/les pains aujourd’hui
L’équipe de nuit a pris le relais./Nous/surveillons/plus/la cuisson du pain
La livraison se fait uniquement sur commande./Le chauffeur/dépose/jamais/de colis sans adresse/des
La galette est prévue pour samedi./Elle/arrive/pas/ce soir
La confiture est maintenant faite sur place./Nous/achetons/plus/de confiture au marché/de la
Les apprenties apprennent avec la cheffe./Elles/décident/jamais/du prix des viennoiseries
Le client préfère une tarte./Il/prend/pas/de chausson aux pommes cette fois/un
Le stock est épuisé./Je/trouve/plus/de farine dans la réserve/de la
La caisse ferme avant mon arrivée./Je/encaisse/jamais/les ventes du soir
Vous avez une autre tâche ce midi./Vous/coupez/pas/les parts de galette
Le rayon du pain a changé de place./Les vendeuses/placent/plus/les baguettes près de la porte
Le boulanger utilise toujours une balance./Il/mesure/jamais/la farine avec une tasse
Aujourd’hui la commande est petite./Nous/remplissons/pas/le grand panier
Les clients commandent maintenant sur le site./Tu/notes/plus/les commandes sur papier
Le vendeur laisse cette tâche à la responsable./Il/modifie/jamais/le prix des brioches
Le stage commence lundi./Je/viens/pas/en cuisine ce dimanche
La machine a remplacé ce geste./Les boulangers/pétrissent/plus/la pâte à la main
La boutique vend uniquement du pain./Elle/prépare/jamais/de macarons/des
La livraison est reportée à demain./Vous/recevez/pas/le beurre ce soir
La cuisson est terminée./Nous/attendons/plus/la sonnerie du four
Ton atelier est réservé au pain./Tu/travailles/jamais/au rayon des desserts
Le cours du jour porte sur la vente./Les élèves/font/pas/de pâtisserie cet après-midi/de la
Le magasin a abandonné la vente au poids./Le vendeur/pèse/plus/les croissants
Je prépare les produits avant l’ouverture./Je/accueille/jamais/le premier client
Le boulanger a déjà préparé les sachets./Tu/cherches/pas/de sacs ce matin/des
Le café voisin a fermé./Nous/livrons/plus/de viennoiseries au café/des
La recette est sans sucre ajouté./Vous/ajoutez/jamais/de sucre à cette pâte/du
Les plateaux sont propres./Les apprentis/lavent/pas/les plateaux maintenant
Je termine désormais à midi./Je/ferme/plus/la boulangerie le soir
La vendeuse attend toujours la fin du service./Elle/vide/jamais/la caisse devant les clients
Tu formes le nouveau collègue demain./Tu/participes/pas/à la tournée demain
Le stage est terminé./Vous/portez/plus/le tablier des apprentis
La responsable contrôle chaque caisse./Nous/oublions/jamais/le contrôle de fin de journée
`)
const emploi=lines(`
Je réserve mes réponses aux entretiens individuels./Je/parle/jamais/de mon métier devant un jury
Le contrat porte sur les jours de semaine./Le contrat/prévoit/pas/de travail le samedi/du
Tu as trouvé une place./Tu/cherches/plus/de stage en entreprise/un
Les visites ont toujours lieu avec un responsable./Les candidats/entrent/jamais/seuls sur le chantier
La signature est reportée à demain./Nous/signons/pas/le contrat ce matin
Vous avez changé de région./Vous/travaillez/plus/dans cette usine
La formation a lieu en journée./Elle/commence/jamais/après dix-huit heures
Le magasin informatique est fermé./Je/passe/pas/à la boutique aujourd’hui
La cantine vient de fermer./Le personnel/sert/plus/de repas à cette heure/des
Le chauffeur de bus suit une ligne fixe./Il/change/jamais/de trajet sans prévenir
La caissière vous remplace ce soir./Vous/restez/pas/au magasin ce soir
Le garagiste travaille maintenant en ville./Il/ouvre/plus/son atelier au village
Mes trajets se font toujours à vélo./Je/prends/jamais/le bus pour le travail
Tu as un cours le lundi./Tu/acceptes/pas/cette mission lundi matin
Les ateliers ont déménagé./Les ouvriers/utilisent/plus/l’ancien vestiaire
Le secrétariat traite les demandes en ligne./Nous/recevons/jamais/de candidature par courrier/une
La responsable est à un salon./Elle/mène/pas/les entretiens cette semaine
J’ai envoyé mon dernier dossier./Je/réponds/plus/aux offres de stage
Le planning est écrit chaque semaine./Vous/improvisez/jamais/les horaires des employés
Le chef a déjà votre numéro./Vous/notez/pas/votre numéro sur cette fiche
Le poste vient d’être attribué./L’entreprise/recrute/plus/de caissier/un
Le choix appartient au chef de service./Tu/décides/jamais/du salaire des apprentis
Le train est annulé ce matin./Les candidats/arrivent/pas/par le train de huit heures
Nous sommes maintenant diplômés./Nous/suivons/plus/de cours à l’usine/des
Le magasin emploie seulement des adultes./Il/engage/jamais/de mineurs/des
L’essai a lieu à l’extérieur./Je/apporte/pas/mon ordinateur ce jour-là
Tu as rendu les clés./Tu/fermes/plus/le local de l’atelier
Les ouvriers commencent tous leur journée au dépôt./Ils/partent/jamais/directement de la maison
Le contrat est encore provisoire./Vous/connaissez/pas/la date de fin
Le magasin a changé ses horaires./La vendeuse/travaille/plus/le dimanche
La candidate vérifie chaque annonce./Elle/oublie/jamais/la date limite
Je préfère un autre poste./Je/pose/pas/ma candidature cette fois
Nous avons une nouvelle salle de pause./Nous/mangeons/plus/à la cantine
Tu respectes toujours les heures du rendez-vous./Tu/arrives/jamais/en retard à un entretien
Le programme prévoit une visite du garage./Les stagiaires/réparent/pas/de voiture aujourd’hui/une
Le nouveau chef prépare les devis./Le garagiste/rédige/plus/les devis
Les employés sont formés en équipe./Vous/apprenez/jamais/le métier sans aide
Mon stage est reporté au mois prochain./Je/commence/pas/mon stage cette semaine
Tu as obtenu un contrat fixe./Tu/multiplies/plus/les missions temporaires
Les apprentis sont toujours accompagnés./Le formateur/laisse/jamais/de débutant sans consigne/un
Une collègue gère la caisse./Nous/encaissons/pas/les achats cet après-midi
Le bus circule maintenant en ville./Le chauffeur/dessert/plus/le quartier de l’usine
Le bureau reste fermé le samedi./Les employés/viennent/jamais/le samedi au bureau
La formation est prévue le mois prochain./Vous/visitez/pas/le chantier vendredi
Mon stage est terminé./Je/porte/plus/le badge de stagiaire
Le contrat garantit des horaires de jour./Tu/travailles/jamais/la nuit
Les bureaux sont en travaux./Les recruteurs/utilisent/pas/la salle habituelle cette semaine
Nous avons reçu tous les dossiers./Nous/attendons/plus/de réponse des candidats/une
Le magasin livre uniquement des ordinateurs./Il/transporte/jamais/de meubles/des
La réponse arrive demain./Je/connais/pas/le résultat de mon entretien
`)

function stage(unit:string,rows:string[]){
  return makeBank(unit,'Ne … pas corrige une affirmation. Ne … plus indique que l’action est terminée. Ne … jamais indique que cela n’arrive à aucun moment.',
    'Rectifiez ce qui se dit sur votre travail.',rows.map(row=>{
      const [indice,qui,verbe,negation,fin,article]=row.split('/')
      const attaque=qui==='Je' && vowel(verbe)?'J’':qui+' '
      const ne=vowel(verbe)?'n’':'ne '
      const frequence=negation==='jamais'?' parfois ':negation==='plus'?' encore ':' '
      // L’article partitif ou indéfini disparaît dans la réponse. Les compléments
      // de « changer de trajet » et « parler de mon métier » restent inchangés.
      const source=attaque+verbe+frequence+(article?fin.replace(/^de /,article+' '):fin)+'.'
      const sens=negation==='jamais'?'À aucun moment':negation==='plus'?'C’est terminé':'Non, cette fois'
      return task(qui+' '+ne+verbe+' ['+negation+'] '+fin+'.',['pas','plus','jamais'].filter(x=>x!==negation),
        source,'Dites le contraire. '+sens+'.',indice+' '+source+' Comment rectifier cette affirmation ?',sens,
        sens+' → ne … '+negation+'.'+(article?' Après la négation, « '+article+' » devient « de ».':''))
    }),2)
}
export const stages=[stage('boulangerieA2',pains),stage('a2-l21',emploi)]
