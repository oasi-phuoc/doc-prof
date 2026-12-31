import {makeBank, type ExerciseCase} from '../model'

const accords={
  blanc:['blanc','blanche','blancs','blanches'],
  vert:['vert','verte','verts','vertes'],
  noir:['noir','noire','noirs','noires'],
  bleu:['bleu','bleue','bleus','bleues'],
  rouge:['rouge','rouge','rouges','rouges'],
  jaune:['jaune','jaune','jaunes','jaunes'],
} as const
type Couleur=keyof typeof accords
type Commande=[couleur:Couleur,genre:0|1|2|3,article:string,phrase:string,contexte:string]
const commandes:Commande[]=[
  ['vert',1,'robe','Pour la fête, Mila choisit une robe ….','La fête de l’association approche. Mila préfère le vert pour sa robe.'],
  ['blanc',2,'gants','Les serveurs préparent leurs gants ….','Le restaurant demande des gants de couleur blanche aux serveurs.'],
  ['bleu',0,'pull','Le pull … est en promotion.','Un pull de couleur bleue est moins cher cette semaine.'],
  ['rouge',3,'chaussettes','Tu cherches deux chaussettes … identiques.','Dans votre tiroir, une paire de chaussettes a la couleur des tomates.'],
  ['noir',1,'chemise','Cette chemise … va avec la cravate grise.','On conseille une chemise de couleur noire avec une cravate grise.'],
  ['jaune',2,'maillots','Les maillots … sont pour les gardiens.','Au stade, les gardiens jouent en jaune.'],
  ['blanc',1,'veste','Je réserve la veste … en taille M.','À la boutique, vous réservez une veste de couleur blanche en taille M.'],
  ['vert',3,'jupes','Ces jupes … arrivent demain.','Le magasin reçoit demain des jupes de couleur verte.'],
  ['rouge',0,'sac','Mon sac … est sous le banc.','Au vestiaire, votre sac de couleur rouge se trouve sous un banc.'],
  ['bleu',3,'chaussures','Les chaussures … sont trop petites.','Une cliente a besoin de chaussures de couleur bleue une taille plus grande.'],
  ['noir',2,'pantalons','Le groupe commande cinq pantalons ….','La chorale passe une commande de cinq pantalons de couleur noire.'],
  ['jaune',1,'casquette','Mettez votre casquette … pour la course.','Avant la course, on demande aux participants de mettre leur casquette de couleur jaune.'],
  ['vert',0,'tissu','Pour le costume, nous prenons le tissu ….','Vous préparez un déguisement en tissu de couleur verte avec une amie.'],
  ['blanc',3,'baskets','Mes baskets … sont pleines de terre.','Après la promenade, vos baskets de couleur blanche sont sales.'],
  ['bleu',1,'ceinture','Elle demande une ceinture … pour sa fille.','Une mère cherche une ceinture de couleur bleue pour son enfant.'],
  ['rouge',2,'boutons','On remplace les boutons … du manteau.','Le tailleur a reçu des boutons de couleur rouge pour réparer le manteau.'],
  ['jaune',0,'chapeau','Quel est le prix du chapeau … ?','Un client veut connaître le prix du chapeau de couleur jaune.'],
  ['noir',3,'bottes','Les bottes … restent à l’entrée.','Les élèves laissent à la porte leurs bottes de couleur noire.'],
  ['blanc',0,'tee-shirt','Je lave le tee-shirt … séparément.','Vous séparez votre tee-shirt de couleur blanche du reste du linge.'],
  ['bleu',2,'shorts','Les enfants essaient les shorts ….','Deux enfants choisissent des shorts de couleur bleue pour l’été.'],
  ['vert',1,'écharpe','Ton écharpe … dépasse de la valise.','La valise de votre amie ferme mal à cause de son écharpe de couleur verte.'],
  ['rouge',1,'cravate','Le directeur porte sa cravate … au dîner.','Au dîner, le directeur met une cravate de couleur rouge.'],
  ['noir',0,'manteau','Il manque un manteau … au vestiaire.','Une personne cherche son manteau de couleur noire après le spectacle.'],
  ['jaune',3,'sandales','Ces sandales … conviennent pour la plage.','Le vendeur conseille des sandales de couleur jaune pour les vacances.'],
  ['blanc',1,'blouse','La pharmacienne range sa blouse ….','À la fin du travail, la pharmacienne plie sa blouse de couleur blanche.'],
  ['vert',2,'foulards','Nous distribuons les foulards … aux guides.','Les guides reçoivent des foulards de couleur verte pour la visite.'],
  ['bleu',1,'jupe','La jupe … est plus longue que prévu.','Une cliente trouve sa nouvelle jupe de couleur bleue trop longue.'],
  ['noir',1,'paire','Une paire … coûte douze francs.','Au rayon des chaussettes, la paire de couleur noire vaut douze francs.'],
  ['rouge',3,'vestes','Les monitrices gardent leurs vestes ….','Les monitrices veulent garder leur veste de couleur rouge.'],
  ['jaune',2,'lacets','Le vendeur propose des lacets ….','Un enfant veut des lacets de couleur jaune à la place des anciens.'],
  ['vert',3,'chemises','Les chemises … sèchent sur le balcon.','Le linge est dehors. On cherche les chemises de couleur verte.'],
  ['blanc',2,'bonnets','Les bonnets … sont obligatoires à la piscine.','La piscine exige le port du bonnet de couleur blanche.'],
  ['bleu',0,'jean','Le jean … serre un peu à la taille.','Un client essaie un jean de couleur bleue trop serré.'],
  ['noir',3,'lunettes','Vous avez oublié vos lunettes … dans le bus.','Une passagère a laissé dans le bus ses lunettes de couleur noire.'],
  ['jaune',1,'poche','La poche … se voit de loin.','Sur le blouson, on repère facilement une poche de couleur jaune.'],
  ['rouge',0,'tablier','Un tablier … protège la robe.','La cuisinière met un tablier de couleur rouge sur sa robe.'],
  ['vert',2,'rubans','Elle ajoute des rubans … au panier.','Pour décorer le panier, la vendeuse coupe des rubans de couleur verte.'],
  ['blanc',3,'manches','Les manches … restent propres.','Après le repas, vous ne voyez aucune tache sur les manches de couleur blanche.'],
  ['bleu',3,'rayures','Je préfère les rayures … sur ce pyjama.','Pour un pyjama, vous aimez les rayures de couleur bleue.'],
  ['noir',0,'gilet','Ce gilet … est pour le concert.','On vous demande de venir au concert avec un gilet de couleur noire.'],
  ['jaune',0,'imperméable','On voit bien son imperméable … sous la pluie.','Sous la pluie, son imperméable de couleur jaune attire le regard.'],
  ['rouge',2,'chaussons','Les chaussons … sont sous le lit.','Un enfant range ses chaussons de couleur rouge avant de dormir.'],
  ['blanc',1,'tenue','Les joueurs choisissent une tenue ….','L’équipe joue demain avec une tenue de couleur blanche.'],
  ['vert',0,'col','Le col … est en coton.','Une cliente demande la matière du col de couleur verte.'],
  ['bleu',2,'vêtements','Les vêtements … vont dans ce carton.','Vous classez les dons par couleur. Ce carton est réservé au bleu.'],
  ['noir',2,'blousons','On vend les blousons … à moitié prix.','Le magasin réduit de moitié le prix des blousons de couleur noire.'],
  ['blanc',0,'voile','La mariée enlève son voile ….','À la sortie de la mairie, elle retire son voile de couleur blanche.'],
  ['vert',1,'combinaison','Tu prends une combinaison … pour le ski.','Votre ami choisit une combinaison de ski de couleur verte.'],
  ['bleu',3,'robes','Les robes … sont dans la cabine.','On attend deux robes de couleur bleue pour un essayage en cabine.'],
  ['noir',3,'chaussures','Le magasin échange mes chaussures ….','Vos chaussures de couleur noire ont un défaut. Le magasin les reprend.'],
]

function couleur([nom,g,article,phrase,contexte]:Commande):ExerciseCase {
  const couleur=accords[nom][g]
  const pluriel=g>=2
  const genre=g%2?'féminin':'masculin'
  const nombre=pluriel?'pluriel':'singulier'
  const meme=nom==='rouge' || nom==='jaune'
  const wrong=accords[nom][g^2]
  const other=meme?nom+'e':accords[nom][g^1]
  const explication=meme?'Le masculin et le féminin sont identiques. ':''
  return [contexte+' Comment écrire la phrase avec « '+nom+' » ?',phrase.replace('…','['+couleur+']'),
    wrong,other,phrase.replace(' …',''),'Ajoutez « '+nom+' » après « '+article+' ». Faites l’accord.',nom,
    'Le nom « '+article+' » est '+genre+' '+nombre+'. '+explication+'On écrit « '+couleur+' ».']
}
export const teintes=makeBank('couleurs',
  'Un pull vert, une robe verte, deux pulls verts et deux robes vertes. Blanc devient blanche. Rouge et jaune changent seulement au pluriel.',
  'Précisez la couleur du vêtement dans une phrase.',commandes.map(couleur),2)
