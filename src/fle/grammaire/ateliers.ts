import { parcoursA2 } from './a2/parcours'
import { atelierA1 } from './a1/ateliers'

type Atelier = [titre:string,consigne:string]
const ateliersA2:Record<string,Partial<Record<number,Atelier>>>={
  salsaA2:{
    4:['Éviter de répéter le lieu de danse','Choisissez le groupe verbal avec y qui remplace le lieu souligné.'],
    7:['Raconter une répétition de salsa','Remplacez le lieu par y. Gardez le temps du verbe et la négation.'],
    8:['Replacer y dans les messages du club','Le pronom est mal placé dans le groupe en gras. Réécrivez toute la phrase.'],
    16:['Parler des lieux du cours sans modèle','Reprenez le lieu souligné avec y et écrivez le groupe verbal manquant.'],
  },
  'a2-l07':{
    4:['Situer une rencontre du café des langues','Repérez le lieu souligné et choisissez le groupe verbal avec y.'],
    7:['Décrire les échanges du groupe','Complétez avec y et les verbes nécessaires. Gardez le sens de la phrase.'],
    8:['Relire les nouvelles du café','Corrigez la place du pronom dans le groupe en gras et recopiez la phrase.'],
    16:['Raconter une sortie du café des langues','Remplacez le lieu par y sans modèle. Vérifiez le temps et la place du pronom.'],
  },
  orientationA2:{
    4:['Compter les possibilités de formation','Choisissez le groupe avec en qui reprend le nom souligné et garde la quantité.'],
    7:['Préparer le bilan d’orientation','Reprenez le nom avec en. Indiquez combien de possibilités il y a.'],
    8:['Corriger les notes du conseiller','Rectifiez la place du pronom en dans le groupe en gras. Réécrivez la phrase avec la quantité.'],
    16:['Présenter ses choix de métier','Complétez sans modèle. Utilisez en et conservez le nombre ou la quantité.'],
  },
  'a2-l20':{
    4:['Parler des cours du soir','Choisissez le groupe verbal qui reprend le nom souligné avec en. Gardez la quantité.'],
    7:['Faire le point sur les inscriptions','Utilisez en devant le verbe qui convient et reportez la quantité à sa place.'],
    8:['Relire le bilan de la classe','Corrigez le groupe en gras. Recopiez la phrase avec en à la bonne place.'],
    16:['Indiquer des quantités sans répéter le nom','Complétez la phrase sans liste de réponses. Gardez la quantité après le verbe.'],
  },
  depotA2:{
    4:['Comparer le matériel du dépôt','Lisez les deux informations et choisissez le lien qui marque une différence.'],
    7:['Préciser une limite au quai','Complétez chaque constat. Respectez le point ou la virgule.'],
    8:['Corriger le rapport de visite','Le lien en gras change le sens du rapport. Rétablissez le contraste et réécrivez le texte.'],
    16:['Signaler une difficulté au dépôt','Utilisez mais ou en revanche sans modèle. Vérifiez le nombre de phrases.'],
  },
  'a2-l24':{
    4:['Négocier un changement d’horaire','Repérez ce qui change entre les deux horaires. Choisissez le lien d’opposition.'],
    7:['Comparer les disponibilités de l’équipe','Complétez en respectant le nombre de phrases annoncé.'],
    8:['Revoir une demande d’échange','Corrigez le lien en gras. Recopiez le message en gardant sa ponctuation.'],
    16:['Expliquer une contrainte de planning','Retrouvez le lien qui permet de présenter deux idées opposées en une ou deux phrases.'],
  },
  creationA2:{
    4:['Repérer les étapes de couture','Suivez les flèches et retrouvez le geste demandé. Choisissez d’abord, ensuite ou enfin.'],
    7:['Présenter une création à l’atelier','Lisez les trois gestes. Complétez la phrase selon la place du geste dans la série.'],
    8:['Corriger les étapes de fabrication','Le mot en gras place le geste au mauvais moment. Réécrivez la phrase avec le bon repère.'],
    16:['Raconter le travail de couture','Suivez les étapes et retrouvez le mot manquant sans liste de réponses.'],
  },
  'a2-l23':{
    4:['Lire une fiche de paie dans l’ordre','Lisez les opérations de gauche à droite. Choisissez le mot qui indique quand agir.'],
    7:['Expliquer ses calculs de salaire','Repérez l’opération dans la suite. Complétez avec d’abord, ensuite ou enfin.'],
    8:['Vérifier la chronologie des contrôles','Remplacez le repère en gras puis recopiez la phrase en respectant l’ordre des actions.'],
    16:['Expliquer ses démarches sans modèle','Retrouvez seul le mot qui situe la démarche dans la série.'],
  },
  candidatureA2:{
    4:['Expliquer une correction sur le CV','Lisez le motif. Choisissez le lien qui introduit le nom ou la phrase.'],
    7:['Justifier les choix du candidat','Reliez le fait et sa cause. Vérifiez les articles devant les noms.'],
    8:['Rectifier un problème dans le dossier','Corrigez le lien en gras et recopiez toute la phrase sur la candidature.'],
    16:['Expliquer les difficultés d’envoi','Complétez sans modèle. Pensez aux élisions et aux articles contractés.'],
  },
  'a2-l22':{
    4:['Expliquer un imprévu à l’accueil','Lisez le motif et choisissez le lien de cause qui convient.'],
    7:['Préciser les raisons du candidat','Reliez les informations avec parce que ou à cause de. Adaptez la forme si nécessaire.'],
    8:['Corriger les notes de la réception','Remplacez le lien en gras et réécrivez la phrase sur la ligne.'],
    16:['Justifier une décision à l’entretien','Indiquez la cause sans liste de réponses. Vérifiez le mot qui suit le lien.'],
  },
  boulangerieA2:{
    4:['Vérifier les nouvelles du fournil','Lisez la situation et les paroles du collègue. Choisissez pas, plus ou jamais pour le corriger.'],
    7:['Expliquer le travail des apprentis','Rectifiez ce que dit le collègue. Regardez si le travail est terminé ou si personne ne le fait.'],
    8:['Corriger le cahier de la boulangerie','Remplacez la négation en gras. Recopiez la phrase selon le sens indiqué.'],
    16:['Dire ce qui a changé à la boutique','Complétez la réponse sans modèle. Distinguez un refus, une fin et une habitude absente.'],
  },
  'a2-l21':{
    4:['Relire les notes d’entretien','Comparez les notes à la situation. Choisissez le mot qui rectifie chaque information.'],
    7:['Préciser les conditions de travail','Complétez la réponse avec pas, plus ou jamais selon les informations sur le poste.'],
    8:['Rectifier le compte rendu du stage','Le mot en gras change le sens. Corrigez la phrase et réécrivez-la en entier.'],
    16:['Parler de ses habitudes au travail','Complétez chaque réponse sans liste de mots. Respectez le sens indiqué.'],
  },
  pauseA2:{
    4:['Choisir ses mots avant de parler','Lisez la situation. Regardez le premier verbe et choisissez à, de ou d’.'],
    7:['Expliquer ses efforts pour parler calmement','Reliez les verbes avec la préposition qui convient. Vérifiez le début de l’infinitif.'],
    8:['Corriger une demande de pause','Rectifiez la préposition en gras et réécrivez la phrase complète.'],
    16:['Décrire comment reprendre la parole','Complétez chaque phrase sans modèle. Pensez à l’apostrophe si nécessaire.'],
  },
  'a2-l19':{
    4:['Chercher un endroit calme','Choisissez la préposition après le premier verbe pour préciser le besoin.'],
    7:['Formuler une demande pour travailler au calme','Complétez avec à, de ou d’ selon les deux verbes.'],
    8:['Revoir les demandes de la classe','Corrigez le lien en gras entre les verbes et recopiez la demande.'],
    16:['Expliquer un aménagement sans modèle','Retrouvez la préposition devant l’infinitif sans liste de réponses.'],
  },
  coursesA2:{
    4:['Comprendre les choix du panier','Relisez les deux idées. Choisissez pour si la deuxième exprime le but et donc si elle donne le résultat.'],
    7:['Expliquer ses choix au supermarché','Reliez les idées avec pour ou donc. Ajoutez une virgule avant donc.'],
    8:['Rétablir la logique des achats','Corrigez le mot en gras. Recopiez la phrase en ajoutant une virgule si nécessaire.'],
    16:['Justifier ses courses sans modèle','Exprimez le but ou la conséquence en un seul mot. Ajoutez la virgule si nécessaire.'],
  },
  'a2-l17':{
    4:['Choisir le lien entre la précaution et le plat','Lisez les deux informations sur le repas et choisissez le mot qui les relie.'],
    7:['Expliquer une décision au restaurant','Écrivez pour devant le but ou donc devant la conséquence. Ajoutez une virgule avant donc.'],
    8:['Corriger une explication sur le menu','Remplacez le mot en gras et recopiez la phrase complète avec sa ponctuation.'],
    16:['Relier la demande et la décision','Lisez les deux idées et ajoutez le bon mot de liaison avec la ponctuation nécessaire.'],
  },
  parcoursSanteA2:{
    4:['Retrouver les habitudes de course','Lisez ce qui a changé. Choisissez la forme de l’imparfait qui convient dans la deuxième colonne.'],
    7:['Raconter ses anciennes sorties au parc','Conjuguez le verbe indiqué à l’imparfait pour décrire la routine passée.'],
    8:['Corriger les souvenirs du parcours santé','Corrigez le verbe en gras et recopiez la phrase qui commence par « Avant ».'],
    16:['Évoquer le parcours sans modèle','Complétez à l’imparfait la colonne des anciennes habitudes.'],
  },
  'a2-l16':{
    4:['Comparer deux entraînements','À gauche, l’activité actuelle. À droite, choisissez le verbe qui exprime l’ancienne habitude.'],
    7:['Décrire un ancien rythme sportif','Dans la colonne de droite, mettez le verbe indiqué à l’imparfait.'],
    8:['Rectifier le carnet d’entraînement','Corrigez la forme en gras puis recopiez la phrase sur l’entraînement passé.'],
    16:['Raconter son ancien sport','Retrouvez l’imparfait du verbe sans liste de réponses.'],
  },
  gardeA2:{
    4:['Identifier une démarche au cabinet','Lisez la situation. Choisissez la forme du verbe après il faut que.'],
    7:['Préciser la démarche à l’accueil','Après il faut que, mettez le verbe proposé au subjonctif.'],
    8:['Relire les consignes de la permanence','Corrigez le verbe en gras après il faut que. Recopiez la phrase complète.'],
    16:['Dire ce qui est nécessaire au cabinet','Sans modèle, écrivez la forme du subjonctif qui correspond au sujet.'],
  },
  'a2-l15':{
    4:['Préparer une visite chez le dentiste','Regardez qui doit agir. Choisissez le verbe qui convient après il faut que.'],
    7:['Indiquer les besoins de la visite','Complétez la consigne avec le verbe proposé au subjonctif.'],
    8:['Corriger les consignes du cabinet dentaire','Vérifiez le sujet après il faut que. Corrigez le verbe en gras et réécrivez la phrase.'],
    16:['Exprimer une nécessité chez le dentiste','Retrouvez le subjonctif du verbe sans liste de réponses.'],
  },
  sentierA2:{
    4:['Décider du trajet selon la situation','Lisez la condition. Choisissez la forme du futur pour la suite du trajet.'],
    7:['Prévoir une solution pendant la randonnée','Gardez la condition au présent et conjuguez la décision au futur simple.'],
    8:['Vérifier les décisions du groupe','Corrigez le futur en gras puis recopiez toute la phrase en commençant par si.'],
    16:['Préparer le trajet sans modèle','Écrivez au futur simple le verbe de la décision.'],
  },
  'a2-l14':{
    4:['Adapter les vacances à la météo','Regardez les conditions météo et choisissez le verbe qui annonce la décision.'],
    7:['Prévoir une autre activité','Mettez la deuxième action au futur simple. Le verbe après si reste au présent.'],
    8:['Corriger les projets en cas de pluie','Accordez le verbe en gras avec le sujet du projet. Réécrivez la phrase complète.'],
    16:['Annoncer son programme selon le temps','Retrouvez le futur simple du projet sans liste de réponses.'],
  },
  saladeA2:{
    4:['Identifier le destinataire en cuisine','À qui va le plat ou l’outil ? Choisissez le pronom qui désigne cette personne ou ce groupe.'],
    7:['Partager le matériel du repas','Complétez avec lui ou leur. Comptez les personnes qui reçoivent quelque chose.'],
    8:['Rectifier le partage des ingrédients','Le pronom en gras désigne le mauvais nombre de personnes. Corrigez-le et recopiez la phrase.'],
    16:['Transmettre les demandes des cuisiniers','Retrouvez sans modèle le pronom qui remplace le destinataire.'],
  },
  'a2-l13':{
    4:['Choisir à qui proposer une sortie','Repérez la personne ou le groupe invité. Choisissez le pronom qui convient.'],
    7:['Parler des activités proposées','Complétez avec lui ou leur pour éviter de répéter le nom des personnes.'],
    8:['Corriger les propositions du club','Vérifiez à qui s’adresse la proposition. Corrigez le pronom en gras et recopiez la phrase.'],
    16:['Raconter les échanges du club','Écrivez le pronom qui désigne la personne ou le groupe sans répéter son nom.'],
  },
  poterieA2:{
    4:['Désigner les objets de la poterie','Lisez la question. Choisissez le pronom qui remplace l’objet dans la réponse.'],
    7:['Expliquer chaque geste du potier','Complétez les réponses avec le, la, l’ ou les. Vérifiez le début du verbe.'],
    8:['Corriger les conseils de poterie','Remplacez le pronom en gras et recopiez la réponse sans répéter le nom de l’objet.'],
    16:['Parler de sa pièce sans répéter son nom','Retrouvez sans modèle le pronom qui remplace l’objet avant le verbe.'],
  },
  'a2-l12':{
    4:['Reconnaître le matériel de peinture','Observez l’objet et lisez la question. Choisissez le bon pronom dans la réponse.'],
    7:['Expliquer comment utiliser les outils','Remplacez le nom du matériel par le, la, l’ ou les dans la réponse.'],
    8:['Rectifier les explications de l’artiste','Corrigez le pronom en gras et réécrivez la réponse complète.'],
    16:['Répondre à un camarade de l’atelier','Complétez les réponses sans modèle. Évitez de répéter le nom de l’outil ou de l’œuvre.'],
  },
  menuVegetarienA2:{
    4:['Choisir le repère de cuisson','Il est midi. Regardez les horaires et choisissez le repère de temps qui convient.'],
    7:['Préciser le temps de préparation','Complétez avec depuis, pendant, il y a ou dans. Vérifiez si la préparation continue.'],
    8:['Corriger les notes de cuisine','Regardez les heures. Corrigez le repère de temps en gras et recopiez la phrase.'],
    16:['Raconter le service en cuisine','Sans modèle, complétez la phrase avec le bon repère de temps.'],
  },
  'a2-l11':{
    4:['Situer les étapes du déjeuner','Regardez les horaires du service. Choisissez le bon repère pour chaque étape.'],
    7:['Indiquer un moment ou une durée au restaurant','Distinguez un moment précis et une durée. Complétez avec depuis, pendant, il y a ou dans.'],
    8:['Rétablir le déroulement de la pause','Comparez le repère en gras avec les heures indiquées. Recopiez la phrase corrigée.'],
    16:['Préciser le temps du déjeuner','Lisez les faits observés et complétez le repère de temps sans aide.'],
  },
  collecteA2:{
    4:['Identifier la démarche de chaque bénévole','Lisez le contexte. Choisissez la forme de se renseigner au passé composé.'],
    7:['Rapporter les démarches de tri','Complétez avec se renseigner au passé composé. Accordez le participe avec le sujet.'],
    8:['Rectifier les notes du vestiaire','Corrigez l’accord du groupe en gras. Recopiez le contexte et la phrase corrigée.'],
    16:['Préciser qui a cherché les informations','Sans modèle, conjuguez se renseigner au passé composé.'],
  },
  'a2-l10':{
    4:['Interroger les personnes qui font un don','Choisissez la forme de se renseigner au passé composé. Repérez à qui vous parlez.'],
    7:['Vérifier la démarche avant le don','Dans chaque question, conjuguez se renseigner au passé composé.'],
    8:['Corriger la question adressée au donateur','Rectifiez le groupe en gras. Recopiez le contexte et la question corrigée.'],
    16:['Poser une question au sujet du don','Retrouvez sans aide le passé composé de se renseigner. Vérifiez la personne et l’accord.'],
  },
  venteLivresA2:{
    4:['Identifier un livre ou un stand','Retrouvez le nom répété dans les deux phrases. Choisissez le pronom qui le remplace.'],
    7:['Relier les informations de la kermesse','Complétez avec qui, que ou qu’ pour éviter la répétition.'],
    8:['Rectifier la présentation des livres','Corrigez le pronom en gras puis recopiez la phrase qui réunit les deux informations.'],
    16:['Présenter la vente sans répétition','Retrouvez le pronom relatif qui relie les deux informations.'],
  },
  'a2-l09':{
    4:['Repérer le rôle de chaque mot de la classe','Qui fait la deuxième action ? Choisissez le pronom qui convient.'],
    7:['Préciser de quel matériel on parle','Reliez les deux phrases avec qui, que ou qu’.'],
    8:['Relire le travail de la classe','Remplacez le pronom en gras et réécrivez la phrase complète.'],
    16:['Expliquer les devoirs en une phrase','Complétez chaque phrase avec un pronom relatif, sans répéter le nom.'],
  },
  preparatifsA2:{
    4:['Répartir les préparatifs de la fête','Repérez la personne responsable et choisissez le verbe au futur simple.'],
    7:['Annoncer les tâches de chacun','Mettez chaque verbe au futur simple. Choisissez la terminaison qui convient au sujet.'],
    8:['Rectifier la liste des préparatifs','Corrigez le verbe en gras et réécrivez chaque tâche au futur simple.'],
    16:['Dire qui fera quoi le jour de la fête','Complétez chaque tâche au futur simple avec le verbe proposé.'],
  },
  'a2-l08':{
    4:['Préparer la réservation de la salle','Lisez la décision et choisissez la forme au futur simple.'],
    7:['Prévoir le matériel et les accès','Complétez les actions prévues avec le verbe indiqué au futur simple.'],
    8:['Corriger le programme de la réservation','Rectifiez la forme en gras et recopiez la décision au futur simple.'],
    16:['Annoncer les décisions au responsable','Retrouvez le futur simple des verbes sans modèle.'],
  },
  piqueNiqueA2:{
    4:['Inviter au pique-nique','Lisez à qui vous parlez et choisissez le début de la question.'],
    7:['Préparer le repas entre amis','Formez le début de chaque question avec le pronom et le verbe indiqués.'],
    8:['Relire les invitations avant le départ','Corrigez le début de la question en gras et réécrivez-la.'],
    16:['Poser les dernières questions du pique-nique','Sans modèle, conjuguez le verbe et placez tu ou vous au bon endroit.'],
  },
  'a2-l06':{
    4:['Choisir la bonne formule pour la fête','Identifiez le destinataire et choisissez la formule adaptée à la demande.'],
    7:['Écrire aux bénévoles et au comité','Complétez le début de chaque question. Avec vous, placez le verbe avant le pronom.'],
    8:['Corriger les demandes au comité','Corrigez la formule en gras. Pensez au trait d’union après le verbe devant vous.'],
    16:['Demander une précision sur la fête','Écrivez sans aide le début de la demande avec tu ou avec vous après le verbe.'],
  },
  reportageA2:{
    4:['Préparer le journal du marché','Repérez qui fait l’action et choisissez le participe passé qui convient.'],
    7:['Terminer les nouvelles du marché','Mettez le verbe entre parenthèses au participe passé et accordez-le avec le sujet.'],
    8:['Relire le reportage avant diffusion','L’accord en gras est faux. Corrigez-le et réécrivez la phrase.'],
    16:['Passer des notes au reportage','Complétez chaque phrase du reportage avec le participe passé accordé.'],
  },
  'a2-l05':{
    4:['Suivre les déplacements au musée','Lisez le fait observé et choisissez le participe qui s’accorde avec le sujet.'],
    7:['Compléter le récit de la visite','Utilisez le verbe entre parenthèses. Ajoutez le participe passé avec la bonne terminaison.'],
    8:['Corriger le compte rendu du musée','Observez le genre et le nombre du sujet. Corrigez le mot en gras et recopiez la phrase.'],
    16:['Raconter le changement de lieu','Complétez chaque déplacement. Accordez le participe passé sans modèle.'],
  },
  'a2-l03':{
    4:['Annoncer une démarche de location','Repérez qui prépare le dossier. Choisissez la forme du verbe aller.'],
    7:['Planifier la candidature','Complétez chaque projet au futur proche.'],
    8:['Rectifier le projet du locataire','Corrigez le verbe en gras et recopiez la phrase.'],
    16:['Préparer les prochaines démarches','Sans modèle, complétez chaque démarche au futur proche.'],
  },
  visiteA2:{
    4:['Choisir une question pendant la visite','Lisez le problème. Choisissez la forme du verbe aller qui convient dans la question.'],
    7:['Interroger le propriétaire','Complétez les questions au futur proche. Repérez le sujet de chaque question.'],
    8:['Corriger les questions sur le logement','Corrigez le verbe en gras puis réécrivez chaque question.'],
    16:['Poser ses questions sur place','Sans modèle, complétez la question au futur proche.'],
  },
  demenagementA2:{
    4:['Décider quoi faire des meubles','Lisez chaque décision. Choisissez la forme affirmative ou négative qui convient.'],
    7:['Préciser les consignes du déménagement','Complétez au futur proche. Pour une action à éviter, placez la négation autour du verbe aller.'],
    8:['Rétablir le plan de déménagement','La phrase dit le contraire de la décision. Corrigez le groupe en gras et réécrivez la phrase.'],
    16:['Annoncer une décision sans aide','Complétez au futur proche. Suivez le repère « À faire » ou « À éviter ».'],
  },
  autoA2:{
    4:['Décrire l’incident sur la route','Lisez les indices. Choisissez la forme de venir et ajoutez de ou d’.'],
    7:['Expliquer ce qui vient de se passer','Complétez le récit au passé récent. Regardez le sujet et le début de l’infinitif.'],
    8:['Rectifier le constat','Corrigez le groupe en gras. Réécrivez la phrase du conducteur.'],
    16:['Rapporter un incident sans aide','Annoncez chaque incident au passé récent.'],
  },
  'a2-l02':{
    4:['Choisir une annonce de transport','Lisez les informations du trajet. Choisissez la forme au passé récent.'],
    7:['Relayer le message des voyageurs','Complétez chaque message avec venir de ou venir d’ au présent.'],
    8:['Corriger les messages de la gare','Rétablissez le groupe en gras et réécrivez la phrase au passé récent.'],
    16:['Annoncer les nouvelles du trajet','Complétez le message pour annoncer ce qui vient de se passer.'],
  },
  locationAutoA2:{
    4:['Distinguer le projet et la démarche terminée','Lisez le repère de temps. Choisissez entre le passé récent et le futur proche.'],
    7:['Préparer ou rendre le véhicule','Complétez avec venir de pour une action récente ou aller pour une action prévue.'],
    8:['Corriger le dossier de location','Gardez le moment indiqué. Corrigez le groupe en gras et recopiez la phrase.'],
    16:['Raconter la location sans aide','Terminez chaque phrase au temps indiqué par la situation.'],
  },
  'a2-l01':{
    4:['Comparer les deux modèles','Repérez le prix payé. Écrivez la taille, le nom et la couleur du modèle acheté.'],
    7:['Décrire l’appareil choisi','Repérez le modèle grâce au prix. Accordez la taille et la couleur avec le nom.'],
    8:['Corriger la commande','Lisez le prix payé. Corrigez le groupe en gras et réécrivez la phrase.'],
    16:['Noter le modèle acheté','Retrouvez le modèle au prix indiqué. Complétez avec le nom, la taille et la couleur dans le bon ordre.'],
  },
  savA2:{
    4:['Demander un remplacement','Lisez chaque problème. Choisissez nouveau, nouvel ou nouvelle.'],
    7:['Proposer une solution au client','Complétez la solution avec la forme de nouveau qui convient au nom.'],
    8:['Corriger le bon de retour','Réécrivez la solution. Corrigez la forme en gras.'],
    16:['Compléter les échanges sans aide','Ajoutez la forme de nouveau qui convient. Vérifiez le genre et le premier son du nom.'],
  },
  achatA2:{
    4:['Lire les étiquettes','Choisissez l’adjectif qui convient à chaque article. Recopiez-le sur le trait.'],
    7:['Compléter les descriptions','Accordez l’adjectif avec le nom de l’article.'],
    8:['Corriger les étiquettes du magasin','Corrigez l’adjectif en gras. Réécrivez la description.'],
    16:['Décrire les articles sans aide','Adaptez l’adjectif au genre et au nombre de l’article.'],
  },
  paiementA2:{
    4:['Choisir le mot du paiement','Lisez chaque opération. Choisissez et écrivez la forme qui convient.'],
    7:['Préciser les opérations de caisse','Relisez le nom dans la phrase. Accordez l’adjectif du paiement.'],
    8:['Rectifier le journal de caisse','Réécrivez chaque opération en corrigeant le mot en gras.'],
    16:['Vérifier les paiements sans aide','Complétez les opérations. Vérifiez le genre et le nombre du nom.'],
  },
  livraisonA2:{
    4:['Lire les notes de livraison','Lisez le message du livreur. Écrivez la forme correcte de l’adjectif.'],
    7:['Décrire la réception du colis','Complétez les notes de réception. Accordez l’adjectif.'],
    8:['Corriger les rapports de livraison','L’accord en gras est incorrect. Réécrivez la note du livreur.'],
    16:['Compléter le rapport sans aide','Complétez le rapport en accordant le mot proposé.'],
  },
  'a2-l04':{
    4:['Classer les notes du guichet','Lisez les notes au présent. Choisissez la forme au passé composé qui convient.'],
    7:['Raconter le passage à la commune','Transformez les verbes des notes au passé composé avec avoir.'],
    8:['Corriger le registre des arrivées','Corrigez l’auxiliaire en gras. Réécrivez la phrase au passé composé.'],
    16:['Remplir le compte rendu sans aide','Complétez le compte rendu au passé composé. Consultez les notes de la commune.'],
  },
  forfaitA2:{
    4:['Choisir la suite du récit','Lisez le début de chaque récit. Retrouvez la forme du verbe au passé composé.'],
    7:['Raconter le choix du forfait','Utilisez le verbe indiqué au passé composé. Gardez le mot de liaison.'],
    8:['Rectifier le récit d’un client','Corrigez le groupe en gras. Réécrivez la deuxième phrase au passé composé.'],
    16:['Conjuguer sans la liste des formes','Complétez le récit de chaque client au passé composé, sans la liste de réponses.'],
  },
  sejourA2:{
    4:['Associer les participes aux démarches','Choisissez le participe. Ajoutez le verbe avoir au présent pour compléter la phrase.'],
    7:['Raconter le renouvellement du permis','Mettez le verbe indiqué au passé composé. Écrivez les deux mots.'],
    8:['Corriger les déclarations du dossier','Remplacez l’infinitif par le participe passé. Réécrivez la phrase complète.'],
    16:['Retrouver les démarches accomplies','Lisez les indices. Complétez avec recevoir, faire ou envoyer au passé composé.'],
  },
  banqueA2:{
    4:['Choisir la réponse au guichet','Lisez chaque situation. Complétez les réponses avec les formes proposées. Une forme peut servir plusieurs fois.'],
    7:['Répondre au conseiller','Complétez chaque réponse à la forme négative. Placez la négation autour de l’auxiliaire.'],
    8:['Rectifier les réponses à la banque','La négation est incomplète. Corrigez le groupe en gras et réécrivez la réponse.'],
    16:['Répondre sans aide à la banque','Lisez chaque échange. Complétez la réponse au passé composé négatif.'],
  },
  loyersA2:{
    4:['Lire deux annonces','Lisez les deux offres. Choisissez plus, moins ou aussi.'],
    7:['Comparer les logements','Lisez les prix et les mesures. Complétez la comparaison.'],
    8:['Corriger le descriptif','Le mot en gras est faux. Réécrivez la phrase en respectant les deux offres.'],
    16:['Vérifier le logement choisi','Comparez les offres sans la liste de mots. Gardez le même ordre.'],
  },
  'a2-l18':{
    4:['Lire les temps de trajet','Comparez les durées. Choisissez plus, moins ou aussi.'],
    7:['Expliquer une différence de durée','Lisez les minutes. Complétez la phrase en tenant compte de l’adjectif.'],
    8:['Rectifier un conseil de trajet','Vérifiez les temps de trajet. Corrigez le mot en gras et réécrivez la phrase.'],
    16:['Comparer deux parcours sans aide','Lisez les deux durées. Complétez chaque phrase sans la liste de mots.'],
  },
}

export function atelierGrammaire(unit:string,id:number,revision=2,edite=false):Atelier|undefined {
  const etape=parcoursA2[unit]?.[id]
  if (etape) return [etape[0],etape[1]]
  if (ateliersA2[unit]) return revision===2 && !edite ? ateliersA2[unit][id] : undefined
  return atelierA1(unit,id,revision,edite)
}
