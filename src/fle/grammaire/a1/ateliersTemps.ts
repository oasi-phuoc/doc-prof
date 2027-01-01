type Atelier=[titre:string,consigne:string]
export const ateliersTemps:Record<string,Partial<Record<number,Atelier>>>={
  dateInvitation:{
    4:['Un jour ou une habitude ?','Lisez chaque note. Entourez le groupe qui convient pour une seule fois, une habitude ou une date. Recopiez la phrase.'],
    6:['Reconstituer une page d’agenda','Remettez les groupes dans l’ordre. Écrivez chaque phrase avec le jour à la fin.'],
    7:['Ajouter le jour au calendrier','Complétez avec le jour indiqué. Ajoutez « le » pour une habitude. Pour une date, suivez le modèle « le jeudi 6 ».'],
    8:['Vérifier le calendrier','Comparez la note et la phrase. Corrigez le groupe en gras et réécrivez la phrase.'],
    11:['Changer la fréquence ou préciser la date','Transformez la phrase selon l’indication. Gardez le même jour de la semaine.'],
    16:['Rédiger les notes de la semaine','Utilisez les deux indications pour écrire une phrase. Placez le jour à la fin.'],
  },
  mois:{
    4:['Un mois ou une date ?','Entourez « en » ou « le », puis recopiez la phrase. Regardez si le jour est indiqué.'],
    6:['Remettre les annonces dans l’ordre','Remettez les groupes dans l’ordre. Terminez chaque annonce par le mois ou la date.'],
    7:['Compléter les dates des annonces','Complétez les phrases avec « en » ou « le ».'],
    8:['Rectifier les dates','Corrigez le mot en gras devant le mois ou la date. Réécrivez chaque phrase.'],
    11:['Ajouter ou retirer le jour','Réécrivez l’annonce selon l’indication. Changez le mot devant le mois ou la date.'],
    16:['Annoncer un événement','Écrivez une phrase avec les deux informations. Indiquez le mois ou la date à la fin.'],
  },
  saisons:{
    4:['Une saison ou une fête ?','Entourez la préposition qui convient pour situer chaque événement dans l’année. Recopiez la phrase.'],
    6:['Retrouver les phrases des quatre saisons','Remettez les groupes dans l’ordre. Placez la saison ou la fête à la fin.'],
    7:['Compléter le calendrier des fêtes','Complétez les phrases avec « au », « en » ou « à ».'],
    8:['Relire le programme de l’année','Corrigez la préposition en gras. Réécrivez la phrase entière.'],
    11:['Changer de saison ou de fête','Remplacez le moment indiqué dans chaque phrase. Utilisez la bonne préposition.'],
    16:['Situer les activités dans l’année','Écrivez une phrase avec chaque activité. Ajoutez la saison ou la fête avec sa préposition.'],
  },
  heureInvitation:{
    4:['Heure actuelle ou horaire ?','Entourez « il est » pour donner l’heure ou « à » pour indiquer l’horaire d’une activité. Recopiez la réponse.'],
    6:['Reconstituer les horaires','Remettez les groupes dans l’ordre. S’il y a deux phrases, commencez par l’heure actuelle.'],
    7:['Il est ou à ?','Complétez avec « Il est » ou « à ». Observez la place de l’action.'],
    8:['Corriger les indications horaires','Remplacez le groupe en gras par « Il est » ou « à ». Recopiez le texte corrigé.'],
    11:['Passer de l’heure à l’horaire','Transformez chaque exemple. Gardez la même heure et la même action.'],
    16:['Écrire l’heure dans un message','Écrivez une phrase pour un horaire. Pour « Maintenant », donnez l’heure, puis écrivez l’action dans une deuxième phrase.'],
  },
}
