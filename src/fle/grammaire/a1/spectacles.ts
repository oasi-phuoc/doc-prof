import { makeBank } from '../model'
import { lines, task, cap } from './support'

// Chaque affiche donne un nom et son article. Le public désigne une
// activité ou un instrument. La visite du musée se fait au fil des œuvres.
const programme=lines(`
le concert/commence vendredi soir/Musique au bord du lac
l’orchestre/joue en plein air/Concert dans le parc
la fanfare/traverse la vieille ville/Fête du quartier
les billets/donnent accès au balcon/Deux places à gagner
le spectacle/dure une heure/Marionnettes pour tous
la scène/se trouve au milieu de la place/Théâtre de rue
les instruments/viennent du monde entier/Atelier de découverte
le festival/propose trois soirées de musique/Nuits de juillet
l’événement/est gratuit pour les élèves/Entrée scolaire
la batterie/accompagne les danseurs/Rythmes du Brésil
les chansons/parlent de la montagne/Voix des Alpes
le micro/appartient au chanteur/Préparation du concert
la guitare/va servir au rappel/Dernier morceau
l’entrée/donne sur le jardin/Accès du public
les groupes de rock/répètent dans le garage/Scène des jeunes
le haut-parleur/est près de la porte/Essai du son
la flûte/ouvre le morceau/Musique classique
l’atelier de danse/commence lundi/Premiers pas
les places du fond/coûtent dix francs/Petit budget
la chanson/passe souvent à la radio/Nouveauté de la semaine
le programme/est disponible en ligne/Agenda du mois
l’ensemble/joue des airs de fête/Cuivres et tambours
la danse/se fait à deux/Soirée de bal
les chorales/chantent pour la paix/Chants du monde
le groupe/cherche une nouvelle voix/Appel aux musiciens
l’abonnement/comprend cinq concerts/Saison culturelle
les enfants du quartier/préparent une comédie/Spectacle des écoles
la répétition/est ouverte au public/Entrez dans les coulisses
le billet pour samedi/est sur ton téléphone/Invitation électronique
l’entracte/dure quinze minutes/Pause du soir
les applaudissements/annoncent le retour des artistes/Rappel du public
la salle/peut recevoir cent personnes/Petite scène
le duo/donne son premier concert/Début de carrière
l’opéra/raconte un voyage en mer/Conte musical
les violons/jouent après la pause/Orchestre des élèves
la comédie/fait rire toute la famille/Rendez-vous du dimanche
le chœur/répète chaque mardi/Inscription au club
l’horaire/change en hiver/Nouvelles heures
les musiciens/répondent aux questions du public/Rencontre après le concert
la représentation/est complète demain soir/Places épuisées
le tambour/donne le rythme du défilé/Carnaval
l’affiche/indique le nom des invités/Fête de la musique
les sièges rouges/sont libres pour le premier soir/Plan des places
la billetterie/ferme à midi le samedi/Vente sur place
le piano/reste sur scène/Préparation du récital
l’organisateur/distribue les invitations/Soirée des bénévoles
les concerts du matin/sont adaptés aux familles/Matinées musicales
la lumière/éclaire le centre du plateau/Essai avant la première
le passe/permet de revenir dimanche/Offre du festival
l’album/sort le jour du concert/Rencontre avec le groupe`)

const musee=lines(`
le musée/Nous visitons/avec la classe/Patrimoine régional
l’exposition/Je conseille/à mes amis/Peinture en Suisse
l’atelier/Le guide présente/aux visiteurs/Une heure de dessin
les portraits/Les élèves comparent/dans leur carnet/Visages du quartier
la visite guidée/On réserve/à la caisse/Départ toutes les heures
l’aquarelle/J’admire/aux couleurs claires/Reflets du lac
le dessin/Le professeur montre/au tableau/Étude au crayon
les céramiques/On protège/dans une vitrine/Collection fragile
l’objet/Le sculpteur transforme/en personnage/Art contemporain
la mosaïque/Nous regardons/de près/Sol d’une maison romaine
le chevalet/Le peintre installe/près de la fenêtre/Démonstration
les statues/Vous retrouvez/dans le jardin/Sculptures en plein air
la photographie/Je reconnais/en noir et blanc/La ville autrefois
le pinceau/L’artiste utilise/pour les petits détails/Travail de précision
l’autoportrait/La guide décrit/en français/L’artiste se représente
les cadres/Tu peux compter/sur le mur bleu/Jeu des enfants
la statuette/La famille prête/au musée/Collection privée
le tableau/On voit/depuis l’entrée/Paysage de montagne
l’espace/Vous traversez/avant le café/Galerie des sculptures
les peintures/Nous étudions/en cours d’art/Portraits de famille
la salle des miroirs/Les visiteurs aiment/pour ses reflets/Jeux de lumière
le carnet/Je garde/pour noter les titres/Ma première visite
l’escalier/Prenez/pour monter à l’étage/Suite du parcours
les œuvres du mois/Le musée expose/près de l’accueil/Nouveautés
la collection/On découvre/avec un audioguide/Visite en autonomie
le plan/Nous suivons/pour trouver la sortie/Repères dans le musée
l’audioguide/Vous rendez/après la visite/Retour du matériel
les affiches/Le public choisit/pour le festival/Concours de graphisme
la toile/La restauratrice nettoie/avec une brosse/Entretien des œuvres
le vase/Les enfants dessinent/sur leur feuille/Motif de fleurs
l’accès/Le gardien ouvre/aux groupes/Entrée des classes
les outils/Le guide nomme/un par un/Métier de sculpteur
la maquette/Tu peux toucher/avec les mains/La ville en miniature
le film/On regarde/dans la petite salle/La vie du peintre
l’album de photos/Je feuillette/à la bibliothèque/Archives du musée
les visiteurs/L’animatrice invite/à donner leur avis/Fin du parcours
la fresque/Vous photographiez/sans flash/Le mur du château
le personnage/L’élève cherche/dans le paysage/Jeu d’observation
l’éclairage/Le technicien règle/avant l’ouverture/Préparation de la galerie
les sculptures/Nous observons/sous plusieurs angles/Formes en bois
la peinture à l’huile/Je préfère/à la gravure/Mon choix de visite
le masque/Le groupe étudie/en papier/Fête traditionnelle
l’itinéraire/Vous trouvez/dans le dépliant/Promenade au musée
les pinceaux/Elle range/par taille/Fin de l’atelier
la carte postale/Mon frère achète/à la boutique/Souvenir de l’exposition
le ticket/Vous présentez/à l’entrée du musée/Contrôle des billets
l’original/La guide compare/avec une copie/Deux versions d’une œuvre
les salles du haut/Le musée ferme/pendant les travaux/Accès limité
la sculpture/Vous contournez/pour voir son dos/Visite des grandes œuvres
le livre/On emprunte/au centre de lecture/Art et histoire`)

function montrer(rows:string[],unit:string){
  const expo=unit==='musees'
  return makeBank(unit,
    'Au singulier, dites ce concert, cet atelier et cette affiche. Au pluriel, utilisez ces.',
    expo?'Montrez l’œuvre, l’outil ou le lieu de la visite.':'Montrez ce qui vous intéresse dans le programme.',
    rows.map((row,i)=>{
      const parts=row.split('/')
      const groupe=parts[0]
      const debut=expo?parts[1]+' ':''
      const fin=expo?parts[2]:parts[1]
      const legende=parts.at(-1)
      const article=groupe.match(/^(le |la |l’|les )/)![0]
      const nom=groupe.slice(article.length)
      const feminin=article==='la '||['l’entrée','l’affiche','l’exposition','l’aquarelle'].includes(groupe)
      const demo=article==='les '?'ces':feminin?'cette':article==='l’'?'cet':'ce'
      const forme=expo?demo:cap(demo)
      const choix=['ce','cet','cette','ces'].map(s=>expo?s:cap(s)).filter(s=>s!==forme)
      const source=debut+(expo?groupe:cap(groupe))+' '+fin+'.'
      const indice=article==='l’'?(feminin?'une ':'un ')+nom:groupe
      const pourquoi=demo==='ces'?'Le nom est au pluriel.':feminin?'Le nom est féminin singulier.':
        demo==='cet'?'Le nom masculin commence par une voyelle ou un h muet.':'Le nom masculin commence par une consonne.'
      return task(debut+'['+forme+'] '+nom+' '+fin+'.',[choix[i%3],choix[(i+1)%3]],source,
        'Remplacez l’article par une forme de ce.',
        legende+' • '+source+' Comment montrer « '+indice+' » ?',legende+' • '+indice,pourquoi+' Dites « '+demo+' '+nom+' ».')
    }),2)
}
export const spectacle=montrer(programme,'a1-l20')
export const affiches=[spectacle,montrer(musee,'musees')]
