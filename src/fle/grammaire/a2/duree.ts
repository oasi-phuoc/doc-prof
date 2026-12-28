import { cap, lines, series, task } from '../a1/support'

// Chaque ligne donne l’action et son repère réel. Le temps du verbe et
// l’indice de situation permettent de départager les quatre marqueurs.
const menu = lines(`
Je mange sans viande/ma rentrée|Le four a chauffé/une heure|On a ajouté le curry/trois jours|Le buffet ouvrira/dix minutes|Le tofu marine/hier soir
La soupe a cuit/une demi-heure|Le chef a changé la carte/un mois|Tu goûteras les lentilles/un instant|Ce café propose un plat végétarien/son ouverture|Nous avons testé la recette/deux semaines
Elle a réservé sa table/une heure|Le pain sera prêt/un quart d’heure|Nous cultivons du basilic/le printemps|Le riz a reposé/dix minutes|Le prix du menu a baissé/huit jours
Les légumes arriveront/deux heures|Les enfants réclament des pâtes/ce matin|Le groupe a cuisiné/trois heures|On a retiré le lard de la salade/peu de temps|Nous servirons le plat/cinq minutes
Les haricots trempent/hier soir|La sauce a mijoté/tout l’après-midi|J’ai commandé le gratin/vingt minutes|Les élèves choisiront leur menu/deux jours|La file grandit/midi
La cuisinière a coupé des légumes/une heure|Vous avez reçu la liste des allergènes/une semaine|La dégustation commencera/un moment|Je cherche une alternative au lait/lundi|On a vendu des sandwichs végétariens/tout l’été
Nous avons découvert ce restaurant/un an|La carte changera/un mois|Le gâteau refroidit/sa sortie du four|Tu as fouetté les œufs/deux minutes|La serveuse a confirmé la commande/cinq minutes
Vous pourrez goûter le dessert/une heure|Le cuisinier prépare le repas/huit heures ce matin|Les clients ont attendu/un quart d’heure|Ils ont ouvert une cantine/six mois|La livraison partira/une demi-heure
On utilise de l’huile locale/le mois dernier|La pâte a levé/deux heures|J’ai trouvé une idée de salade/quelques jours|Les invités se mettront à table/peu de temps|Le jardin fournit les tomates/juillet
Elle a tenu le stand/trois jours|Le vendeur a livré le fromage/une heure|On affichera le menu/une semaine|Les amis discutent du choix des plats/le début du repas|Nous avons partagé la cuisine/un mois
`)
const lunch = lines(`
On attend une table/midi|On a déjeuné/une heure|Le serveur a pris la commande/dix minutes|Je repartirai au bureau/vingt minutes|La terrasse est ouverte/ce matin
Le chef a travaillé seul/tout le service|J’ai payé par carte/un instant|Le bus passera/sept minutes|Nous sommes en salle/onze heures|Vous avez discuté du menu/un quart d’heure
Les collègues sont arrivés/une demi-heure|Le plat du jour sera servi/cinq minutes|Elle patiente à la caisse/la fin du repas|Le poulet a rôti/une heure|La commande est partie en cuisine/deux minutes
Tu finiras ton assiette/un instant|Le livreur cherche la porte/midi moins dix|Nous avons marché jusqu’au café/dix minutes|La cuisine a fermé/une heure|Le train partira/un quart d’heure
Le client lit la carte/son arrivée|Le téléphone a sonné/une minute|Le groupe a demandé la note/cinq minutes|On apportera le café/un instant|La salle est pleine/midi et quart
Ils ont parlé du travail/tout le déjeuner|La serveuse a repris ma commande/une demi-heure|Votre taxi arrivera/dix minutes|Le bébé dort/le début du service|Nous avons fait la queue/vingt minutes
Mon chef a appelé/un quart d’heure|La réunion reprendra/trente minutes|Il manque un couvert/le début du repas|Le poisson a grillé/cinq minutes|J’ai renversé mon verre/un instant
Nous sortirons du restaurant/une minute|La machine est en panne/hier|Le personnel a nettoyé la salle/toute la pause|Le dessert est arrivé/deux minutes|Le magasin rouvrira/une demi-heure
Mon amie travaille ici/janvier|Nous avons profité du soleil/tout le repas|On a servi les derniers clients/un quart d’heure|Les portes fermeront/dix minutes|La soupe attend sur le comptoir/midi
La carte est restée sur la table/tout le repas|Le patron a offert les cafés/un instant|Vous retournerez en classe/quinze minutes|Je surveille ma montre/la commande|Elle a gardé une place/toute la pause
`)
function duration(unit: string, rows: string[]) {
  const words = ['depuis', 'pendant', 'il y a', 'dans']
  return series(
    unit,
    'Depuis • ça continue. Pendant • durée terminée. Il y a • moment passé. Dans • moment à venir. Je pars dans une heure.',
    'Faites une phrase avec le bon repère de temps.',
    rows,
    (row, i) => {
      const [fact, time] = row.split('/')
      const n = i % 4,
        word = words[n]
      const hint = ['Ça continue', 'Durée terminée', 'Moment passé', 'Moment à venir'][n]
      const source = fact + '. ' + hint + ' • ' + time + '.'
      return task(
        fact + ' [' + word + '] ' + time + '.',
        words.filter((w) => w !== word),
        source,
        'Ajoutez le repère de temps à la phrase.',
        source + ' Comment préciser le temps ?',
        hint,
        cap(hint) + '. Écrivez « ' + word + ' ' + time + ' ».',
      )
    },
  )
}
export const durations = [duration('menuVegetarienA2', menu), duration('a2-l11', lunch)]
