import {makeBank, type ExerciseCase} from '../model'

// Distinguer la demande d’un article et la demande d’autorisation.
// « Je voudrais essayer » existe aussi. La fiche précise le verbe attendu.
type Client='Je'|'Nous'
type Demande=[client:Client,besoin:string,requete:string]
const cabine:Demande[]=[
  ['Je','La veste en S est trop petite.','la même veste en M'],
  ['Nous','Vous cherchez deux cabines pour comparer des robes.','utiliser les cabines du fond ?'],
  ['Je','Le prix de la jupe est trop élevé.','une jupe à moins de trente francs'],
  ['Je','Vous aimez une chemise exposée en vitrine.','essayer la chemise de la vitrine ?'],
  ['Nous','Deux amis partent travailler dehors sous la pluie.','deux imperméables pour le travail'],
  ['Je','Les chaussures serrent au bout du pied.','marcher un peu avec ces chaussures ?'],
  ['Nous','Les joueurs de votre équipe ont besoin de vêtements identiques.','six tee-shirts blancs pour le club'],
  ['Nous','Les manches des manteaux sont trop longues.','faire raccourcir les manches des manteaux ?'],
  ['Je','Vous préparez un entretien pour demain.','une veste noire pour un entretien'],
  ['Je','Vous ne connaissez pas la bonne taille de pantalon.','comparer ces deux tailles de pantalon ?'],
  ['Nous','Votre groupe prépare une fête pour enfants.','des robes de fête pour les enfants'],
  ['Je','Vous hésitez entre deux pulls et votre sœur est à la maison.','envoyer une photo du pull à ma sœur ?'],
  ['Je','Vous préparez votre première sortie à la montagne.','un pull très chaud pour la montagne'],
  ['Nous','Vous retournez au magasin avec une commande trop grande.','échanger les chemises sans les étiquettes ?'],
  ['Je','Le pantalon glisse sans ceinture.','une ceinture pour ce pantalon'],
  ['Je','Votre manteau prend trop de place dans la cabine.','laisser mon manteau à la caisse ?'],
  ['Nous','Deux élèves cherchent des baskets pour les cours de sport.','des baskets pour la salle de sport'],
  ['Nous','La cabine est libre mais la porte est fermée.','ouvrir la porte de cette cabine ?'],
  ['Je','Votre enfant grandit vite.','un pantalon plus long pour mon fils'],
  ['Je','Vous voulez voir la robe dans un miroir plus grand.','sortir de la cabine avec cette robe ?'],
  ['Nous','Les membres de la chorale cherchent un haut facile à laver.','des chemises en coton pour la chorale'],
  ['Nous','La couleur paraît différente près de la fenêtre.','regarder les vestes à la lumière du jour ?'],
  ['Je','La fermeture de votre manteau est cassée.','un manteau avec des boutons'],
  ['Je','Votre sac ne ferme pas et vous voulez essayer une jupe.','garder mon sac dans la cabine ?'],
  ['Nous','Vous voulez la même taille pour deux personnes.','deux pantalons en taille L'],
  ['Nous','Il faut vérifier la largeur des vestes au niveau des épaules.','essayer les vestes sur nos pulls ?'],
  ['Je','Vous cherchez un tee-shirt pour un jour très chaud.','un tee-shirt sans manches'],
  ['Je','Votre pointure habituelle n’est plus en rayon.','commander ces baskets en trente-huit ?'],
  ['Nous','Le spectacle exige des jupes de la même couleur.','trois jupes rouges pour le spectacle'],
  ['Nous','La caisse ferme bientôt et vous êtes deux à essayer des habits.','payer nos vêtements ensemble ?'],
  ['Je','La pluie commence et vous n’avez pas de parapluie.','un imperméable avec une capuche'],
  ['Je','La robe est réservée à votre nom depuis ce matin.','récupérer ma robe à midi ?'],
  ['Nous','Des amis cherchent de quoi se protéger du vent.','des vestes légères contre le vent'],
  ['Nous','Vous comparez le prix de deux pantalons en promotion.','voir le prix des pantalons avant de choisir ?'],
  ['Je','Le col de votre chemise est trop serré.','une chemise avec un col plus large'],
  ['Je','Vous voulez montrer une veste à une amie qui vous accompagne.','retrouver mon amie devant les cabines ?'],
  ['Nous','Des enfants préparent un séjour au bord du lac.','des tee-shirts de plage pour nos enfants'],
  ['Nous','Les manteaux sont sur une étagère trop haute.','avoir de l’aide pour les manteaux ?'],
  ['Je','Le tissu de votre pull vous gratte.','un pull sans laine'],
  ['Je','Avant de payer, vous voulez vérifier la longueur du pantalon.','mesurer le pantalon avec ce mètre ?'],
  ['Nous','Deux personnes cherchent une tenue pour un mariage civil.','une robe simple et une veste claire'],
  ['Nous','Vous avez besoin de temps pour décider entre deux tailles.','revenir demain pour essayer ces tailles ?'],
  ['Je','Vous avez perdu votre preuve d’achat.','une copie du ticket pour mes baskets'],
  ['Je','Le pull convient, mais vous devez attendre votre salaire.','réserver ce pull jusqu’à vendredi ?'],
  ['Nous','Vous ne trouvez pas de cabine assez grande pour aider votre enfant.','la cabine familiale pour notre fille'],
  ['Nous','Vos deux achats sont des cadeaux.','avoir un emballage pour chaque chemise ?'],
  ['Je','Il manque une poche sur le modèle de la vitrine.','la jupe avec deux grandes poches'],
  ['Je','La caisse est libre mais votre carte est restée à la maison.','payer cette veste en espèces ?'],
  ['Nous','Votre boutique habituelle ferme et vous cherchez un autre point de vente.','la liste des magasins de vêtements'],
  ['Nous','Vous souhaitez rentrer en tenue de sport après l’achat.','partir avec nos nouvelles baskets ?'],
]
function demander([personne,besoin,requete]:Demande):ExerciseCase {
  const permission=requete.endsWith('?')
  const groupe=personne==='Nous'
  const verbe=permission?'pouvoir':'vouloir'
  const singulier=permission?'pourrais':'voudrais'
  const pluriel=permission?'pourrions':'voudrions'
  const answer=groupe?pluriel:singulier
  const wrong=groupe?singulier:pluriel
  const objet=permission?requete.slice(0,-2):requete
  const but=permission?'la permission de faire cette action':'le ou les articles'
  const source=personne+' '+(groupe?(permission?'pouvons':'voulons'):(permission?'peux':'veux'))+' '+requete+(permission?'':'.')
  const cue=besoin+' Demande • '+objet+'. Que dites-vous avec « '+personne.toLowerCase()+' » et « '+verbe+' » ?'
  return [cue,personne+' ['+answer+'] '+requete+(permission?'':'.'),wrong,permission?'pourrait':'voudrait',source,
    'Demandez '+but+' plus poliment. Gardez le même verbe.',verbe,
    (permission?'Pour demander la permission, gardez l’infinitif.':'Vous demandez un article.')+' Avec '+personne.toLowerCase()+', écrivez « '+answer+' ».']
}
export const essayage=makeBank('a1-l10',
  'Je voudrais une veste. Nous voudrions des pulls. Pour demander la permission, dites « Je pourrais essayer ? » ou « Nous pourrions regarder ? ».',
  'Adressez votre demande polie au personnel de la boutique.',cabine.map(demander),2)
