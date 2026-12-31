import {makeBank, type ExerciseCase} from '../model'

// L’étiquette appartient à la boutique. Le client formule la question,
// la personne au comptoir répond avec le prix total, sans calcul à faire.
type Étiquette=[situation:string,objet:string,total?:number]
const boutique:Étiquette[]=[
  ['Votre sœur veut lire l’heure pendant son cours de sport.','la montre de sport'],
  ['Le coffret de deux bijoux est en promotion.','les deux bracelets',18],
  ['Pour un mariage, vous cherchez un bijou assorti à une robe rouge.','ce collier rouge'],
  ['Une cliente montre une bague dans la vitrine.','la bague en argent',45],
  ['Le prix manque sur une paire de bijoux pour les oreilles.','ces boucles d’oreilles'],
  ['Un enfant choisit un cadeau pour garder ses premières pièces.','le petit porte-monnaie',12],
  ['Vous voulez protéger vos enfants du soleil pendant la sortie.','les casquettes du club'],
  ['Une voyageuse préfère le modèle noir au modèle brun.','le sac à main noir',39],
  ['Vous essayez des lunettes avant de partir au lac.','les lunettes de soleil'],
  ['Une classe a commandé des sacs pour une nuit en montagne.','les sacs à dos bleus',96],
  ['Vous voulez offrir une cravate à votre père pour son premier jour de travail.','la cravate grise'],
  ['Le client demande le tarif des deux paquets de la confiserie.','les boîtes de chocolats',24],
  ['Vous cherchez un souvenir du carnaval pour une amie.','le chapeau à fleurs'],
  ['Une étudiante veut offrir un livre à son professeur.','ce livre de photos',32],
  ['Un enfant a choisi deux porte-monnaie en forme de chat.','les porte-monnaie en cuir'],
  ['Au stand du musée, un groupe choisit des foulards imprimés.','ces trois foulards',60],
  ['Les cadeaux sont prêts. Vous avez besoin de plusieurs sacs pour les emballer.','les sacs en papier'],
  ['La vendeuse vous demande de rappeler le prix du cadeau exposé.','la montre du milieu',70],
  ['Vous aimez un bijou qui porte la première lettre de votre prénom.','ce bracelet avec une lettre'],
  ['Un couple prépare ses alliances.','les bagues de mariage',190],
  ['Votre collègue préfère les petites perles aux grandes.','les colliers de petites perles'],
  ['Un client choisit du chocolat suisse pour ses invités.','la boîte de chocolats au lait',16],
  ['Vous achetez un foulard pour le départ à la retraite de votre voisine.','le foulard jaune'],
  ['Le client hésite entre une cravate unie et un modèle à rayures.','les cravates à rayures',42],
  ['Vous avez dix francs pour un cadeau de classe.','le livre en promotion'],
  ['Une mère demande le prix des lunettes pour ses deux fils.','les lunettes pour enfants',28],
  ['Votre amie adore les bijoux en forme de cœur.','la petite bague en forme de cœur'],
  ['Le club de football commande des casquettes avec son logo.','les casquettes avec le logo',84],
  ['Pour deux personnes qui voyagent, vous cherchez des montres avec une alarme.','ces montres de voyage'],
  ['Un visiteur veut rapporter un souvenir de la ville à sa sœur.','le bracelet de Genève',15],
  ['Vous cherchez un cadeau pour une lectrice qui aime les histoires courtes.','les livres de nouvelles'],
  ['Une enfant demande le prix d’un bijou dans son budget.','la paire de boucles bleues',9],
  ['Vous hésitez entre un cadeau emballé et un cadeau sans papier.','ce cadeau avec le paquet'],
  ['Un client veut un chapeau pour une randonnée en juillet.','le chapeau de soleil',25],
  ['Vous offrez un sac imperméable à une amie qui se déplace à vélo.','le sac de vélo'],
  ['Un touriste prend un souvenir pour chaque enfant.','les quatre petits cadeaux',36],
  ['Votre frère a perdu sa montre. Vous cherchez le même modèle en noir.','la montre noire à gauche'],
  ['Au rayon des bijoux, une cliente demande le total de deux articles.','le collier et le bracelet',55],
  ['Deux collègues veulent la même couleur pour leur fête.','les deux cravates vertes'],
  ['Un jeune homme montre un sac de sport pour sa partenaire.','ce grand sac de sport',38],
  ['Vous cherchez un petit bijou pour un bébé.','le bracelet pour bébé'],
  ['Vos clients préparent une soirée au théâtre.','les sacs à main de soirée',76],
  ['Un groupe organise un cadeau collectif avec une carte.','le cadeau et la carte'],
  ['Une visiteuse prend une casquette comme souvenir du festival.','la casquette du festival',17],
  ['Vous comparez le tissu de deux foulards dans une boutique.','ces foulards en soie'],
  ['Une cliente aime la même bague dans deux couleurs.','les bagues rouges et bleues',50],
  ['Vous cherchez une protection pour vos lunettes.','la boîte à lunettes'],
  ['Deux visiteurs veulent la même illustration sur leurs chapeaux.','les chapeaux de la fête',44],
  ['Votre club cherche un prix pour le gagnant de la course.','cette montre bleue'],
  ['Un enfant veut une histoire avant de dormir.','le livre du soir',11],
]

function prix([situation,objet,total]:Étiquette):ExerciseCase {
  const pluriel=/^(les|ces) /.test(objet) || objet.includes(' et le ') || objet.includes(' et la ')
  const verbe=pluriel?'coûtent':'coûte'
  const sujet=objet.charAt(0).toUpperCase()+objet.slice(1)
  const question='Combien ['+verbe+'] '+objet+' ?'
  const phrase=total ? sujet+' ['+verbe+'] '+total+' francs.' : question
  const instruction='Posez la question avec « combien » et « coûter ».'
  const cue=total?situation+' Prix total • '+total+' francs. Quel prix annoncez-vous pour « '+objet+' » ?'
    :situation+' Quelle question poser pour connaître le prix de « '+objet+' » ?'
  const source=total?question.replace(/[\[\]]/g,''):sujet+' • prix inconnu'
  return [cue,phrase,pluriel?'coûte':'coûtent','coûtez',source,
    total?'Répondez avec le nom du cadeau. Total • '+total+' francs.':instruction,
    undefined,'Le sujet est « '+objet+' ». '+(pluriel?'Au pluriel, écrivez « coûtent ».':'Au singulier, écrivez « coûte ».')]
}
export const cadeaux=makeBank('cadeaux',
  'Combien coûte le collier ? Combien coûtent les bagues ? Regardez le sujet, même quand il suit le verbe.',
  'Utilisez coûter au présent. Gardez le nom du cadeau.',boutique.map(prix),2)
