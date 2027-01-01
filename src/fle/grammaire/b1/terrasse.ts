import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// La consommation et le prix sont précisés quand ils justifient le choix.
// Le sens de la relation est annoncé pour éviter deux lectures possibles.
const lunch=lines(`
Nous réservons à la Terrasse/le repas coûte moins de vingt francs
Je choisis le plat de lentilles/le menu du jour contient du poisson
Le groupe change de restaurant/la salle du premier est complète
Les élèves partagent une carafe/le prix de l’eau en bouteille dépasse leur budget
Nous renonçons au dessert/le supplément coûte plus que prévu
Tu demandes une nouvelle addition/le serveur a compté quatre boissons au lieu de trois
Le comité préfère le buffet/les invités peuvent choisir les quantités
Les collègues restent au café/le service est continu cet après-midi
Je lis la composition de la salade au menu/je préfère une entrée sans fromage
La cliente commande un plat à emporter/sa pause ne dure que dix minutes
Le serveur apporte le menu en allemand/le visiteur a demandé une traduction allemande
Les parents commandent une petite portion/leur fille a déjà pris une soupe
L’équipe attend au comptoir/les tables ne sont pas encore prêtes
Je demande le prix du supplément/la carte annonce un changement de garniture
Nous arrivons à midi précis/la cuisine ferme à douze heures trente
Le groupe s’installe à l’intérieur/la terrasse est mouillée
Le cuisinier retire la quiche du menu/la livraison des œufs est en retard
Ma voisine refuse le menu unique/le plat principal contient de la viande
Les amis divisent l’addition en parts égales/tous ont choisi le même plat
Le restaurant garde une table près de la porte/le groupe arrive avec une poussette
Vous comparez les deux formules/le pain est facturé à part dans la première
Je garde mon ticket de caisse/mon employeur rembourse le repas
La gérante propose un autre jus/la boisson demandée est épuisée
Nous commandons le repas à l’avance/le groupe compte trente personnes
Les collègues reviennent chaque lundi/le restaurant propose ce jour-là un tarif réduit
Le plat et la boisson coûtent dix-huit francs/nous restons dans la limite prévue
Le menu du Port revient à vingt-trois francs/nous choisissons une autre adresse
La soupe contient du bouillon de viande/notre amie végétarienne commande des pâtes
La réservation est au nom de Fatima/le serveur cherche ce nom sur sa liste
Les tables de la cour sont au soleil/les clients demandent un parasol
La formule ne comprend pas la boisson/je vérifie le prix du jus
Le serveur a déjà rendu la monnaie/nous pouvons partir
Le restaurant ferme pendant les vacances/le comité reporte le repas
Le plat du jour est épuisé/tu regardes la carte des sandwichs
Le groupe dispose de bons de repas/le chef de groupe vérifie leur validité
La salle du fond est plus calme/les collègues y organisent leur déjeuner de travail
La carte propose une assiette sans viande ni poisson/tout le groupe peut manger sur place
Le seul terminal de paiement est en panne/le client passe au distributeur
La garniture est incluse dans le prix/le serveur retire le supplément de la note
Les deux plats ont le même prix/je choisis celui que je préfère
Le repas commence plus tard que prévu/nous décalons la visite du musée
Le cuisinier prépare les portions à la demande/les invités précisent la taille souhaitée
La cuisine n’ouvre que le soir/les randonneurs continuent jusqu’au village suivant
Le dessert est servi dans un grand plat/le serveur apporte plusieurs cuillères
Les boissons sont à volonté/le groupe se sert à la fontaine
Notre train part dans vingt minutes/nous prenons le menu express
Le prix de groupe commence à douze couverts/la responsable recompte les inscrits
La carte annonce des produits locaux/le visiteur demande le nom de la ferme
Le serveur offre le café à toute la table/le total baisse de huit francs
Le café ne prend pas de réservation/nous arrivons avant la foule
`).map((row,i):ExerciseCase=>{
  const [first,second]=row.split('/')
  const cause=i<25
  const link=cause?'parce que':'donc'
  const hint=cause?'cause':'conséquence'
  const source=first+'. '+cap(second)+'.'
  const intro=cause ? 'Quelle raison explique ce choix ?' : 'Quelle conséquence en tirez-vous ?'
  return [first+'. '+intro, first+(cause?' ':', ')+'['+link+'] '+second+'.',
    cause?'donc':'parce que', 'mais', source,
    'Reliez les deux faits en indiquant la '+hint+'.',hint,
    cause?'La seconde proposition explique la première. « Donc » marquerait une conséquence et « mais » une opposition.'
      :'La seconde proposition découle de la première. « Parce que » introduirait une cause et « mais » une opposition.']
})
const menus=makeBank('b1-l11-1','« Parce que » introduit une cause. « Donc » annonce une conséquence.',
    'Expliquez le lien entre les deux faits.',lunch,2)
export const terrasse={
  ...menus,
  cases:menus.cases.map(c=>({...c,production:c.source+' Reliez les deux faits par un lien de '+c.hint+'.'})),
}
