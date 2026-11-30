import type { LogistiqueUnit } from '../approved-banks'

type WordingById = Readonly<Partial<Record<string, readonly string[]>>>

const falcByModule: Readonly<Partial<Record<string, WordingById>>> = {
  '901': {
    'maths-fiche-1': [
      'Le projet commence par 2 jours d’analyse.',
      'Après l’analyse, il y a 4 jours de préparation, puis 3 jours de tests.',
      'Combien de jours faut-il en tout, sans compter la réserve ?',
    ],
    'maths-fiche-2': [
      'Le diagnostic dure 2 jours.',
      'Après le diagnostic, deux tâches commencent en même temps. La première dure 6 jours. La deuxième dure 4 jours.',
      'Quand les deux tâches sont terminées, le contrôle dure 2 jours.',
      'Au plus tôt, combien de jours dure le projet ?',
    ],
    'maths-fiche-3': [
      'Le budget est de CHF 14 000.',
      'Le projet a déjà coûté CHF 12 800. Une dépense de CHF 1 750 est encore engagée.',
      'Estimez le coût final. Calculez l’écart par rapport au budget.',
    ],
    'maths-fiche-4': [
      'Avant le changement, il faut 18 min par commande.',
      'L’essai donne 15 min par commande.',
      'De quel pourcentage le temps a-t-il diminué ? Arrondissez au dixième.',
    ],
    'maths-fiche-5': [
      'Un achat coûte CHF 9 000.',
      'Il permet d’économiser CHF 3 600 chaque année.',
      'Calculez le temps nécessaire pour récupérer la somme investie. Donnez le résultat en années, sans actualisation.',
    ],
    'maths-fiche-6': [
      'Le projet est prévu sur 16 jours.',
      'On ajoute une réserve de 12,5 % de cette durée.',
      'Quel délai annoncez-vous, avec la réserve ?',
    ],
    'maths-fiche-7': [
      'L’objectif est d’avoir 95 % de commandes sans erreur sur 240 commandes.',
      'Vous comptez 222 commandes sans erreur.',
      'Combien de commandes sans erreur manquent pour atteindre l’objectif ?',
    ],
    'verification-fiche-1': ['Nommez les quatre grandes étapes d’un projet logistique.'],
    'verification-fiche-2': [
      'Le mandat fixe les critères d’acceptation du résultat.',
      'À quoi servent ces critères ?',
    ],
    'verification-fiche-3': [
      'Donnez deux aspects à vérifier dans une étude de faisabilité.',
      'Pour chaque aspect, écrivez une question à poser.',
    ],
    'verification-fiche-4': [
      'Vous avez une liste des tâches du projet.',
      'Quelles informations ajoutez-vous pour en faire un planning utilisable ?',
    ],
    'verification-fiche-5': ['À quoi sert le chemin critique dans le planning ?'],
    'verification-fiche-6': ['Le projet est terminé. Quelles informations comparez-vous dans le bilan ?'],
    'situation-fiche-1': [
      'Le site veut déplacer la zone de réception.',
      'Le travail sur le site doit continuer pendant le changement.',
      'Expliquez ce que vous vérifiez dans une courte étude de faisabilité.',
    ],
    'situation-fiche-2': [
      'L’installation d’un rayonnage est en retard.',
      'Le test peut commencer seulement après l’installation.',
      'Comment adaptez-vous la suite du projet ?',
    ],
    'situation-fiche-3': [
      'Le projet est livré à l’heure.',
      'Le coût dépasse le budget. Le nombre d’erreurs reste au même niveau qu’au début.',
      'Quel bilan faites-vous du projet ?',
    ],
    'situation-fiche-4': [
      'Vous changez la méthode de préparation des commandes.',
      'Vous voulez comparer les résultats avant et après le changement sur une période assez longue.',
      'Que mesurez-vous ?',
    ],
    'verification-acquis-v008-1': ['Pourquoi faire un point de situation pendant le projet, en plus du bilan final ?'],
    'situation-acquis-v008-1': [
      'Le projet de quai respecte le budget.',
      'Depuis sa mise en service, le contrôle dure plus longtemps que prévu.',
      'Comment évaluez-vous les résultats du projet ?',
    ],
    'maths-acquis-v008-1': [
      'La préparation dure 8 jours. L’installation commence ensuite et dure 5 jours.',
      'La formation dure 3 jours. Elle commence en même temps que l’installation.',
      'Combien de jours faut-il en tout, sans autre attente ?',
    ],
    'choix-multiples-v011': [
      'Le projet doit réduire les erreurs de préparation en deux mois.',
      'Choisissez les informations utiles pour comparer le bilan à cet objectif.',
    ],
    'vrai-faux-v011': [
      'Vous comparez le budget et le coût réel.',
      'Vous pouvez retirer du coût réel des travaux prévus au budget sans le signaler.',
    ],
    'frise-projet-v015': [
      'Un dépôt prépare un nouveau plan de circulation.',
      'Dans la frise, écrivez le nom des étapes qui manquent.',
    ],
    'justifier-projet-v015': [
      'Le projet doit démarrer sous 20 jours.',
      'Le budget est de 8 000 CHF au maximum.',
      'Le mandant, la personne qui a demandé le projet, accepte un essai sur une partie du projet. Cet essai s’appelle un pilote.',
    ],
  },
  '902': {
    'maths-origine-1': [
      'Vous attendez 24 cartons de 15 pièces.',
      'À l’arrivée, 23 cartons sont complets. Le dernier contient 12 pièces.',
      'Calculez l’écart en pièces. Faites la quantité reçue moins la quantité attendue.',
    ],
    'maths-origine-2': [
      'Avant la réception, le stock utilisable est de 86 pièces.',
      'Vous recevez 357 pièces. Après le contrôle, vous mettez 5 de ces pièces de côté.',
      'Combien de pièces pouvez-vous utiliser maintenant ?',
    ],
    'maths-origine-3': [
      'Le stock physique contient 132 pièces.',
      'Parmi elles, 6 sont endommagées et 18 sont réservées. Les deux groupes sont séparés.',
      'Combien de pièces sont disponibles ?',
    ],
    'maths-origine-4': [
      'Vous avez 108 pièces disponibles.',
      'Vous prévoyez d’utiliser 24 pièces par jour pendant quatre jours.',
      'Vous voulez garder 20 pièces en stock de sécurité. Le fournisseur livre par lots de 20 pièces.',
      'Calculez la plus petite quantité à commander.',
    ],
    'maths-origine-5': [
      'La tournée part à 13 h 45. Le trajet dure 75 minutes.',
      'La livraison doit avoir lieu avant 15 h 15.',
      'Calculez l’heure d’arrivée. Combien de minutes reste-t-il avant l’heure limite ?',
    ],
    'maths-origine-6': [
      'Une prestation coûte 148 CHF pour le transport, 28 CHF pour la manutention et 14 CHF pour l’emballage.',
      'Ces coûts concernent 40 colis.',
      'Quel est le coût moyen par colis ?',
    ],
    'maths-origine-7': [
      'Vous avez prévu 125 livraisons.',
      'Parmi elles, 115 ont été faites à l’heure convenue ou avant.',
      'Quel pourcentage des livraisons est à l’heure ? Quel pourcentage est hors délai ?',
    ],
    'verification-origine-1': [
      'Vous lisez la commande puis le relevé de réception.',
      'Quelles informations différentes trouvez-vous dans ces deux documents ?',
    ],
    'verification-origine-2': [
      'Une pièce manque. Une autre pièce est arrivée, mais elle est endommagée.',
      'Pourquoi relevez-vous ces deux écarts séparément ?',
    ],
    'verification-origine-3': [
      'Vous devez choisir un transporteur.',
      'Donnez une contrainte impérative que l’offre doit respecter. Donnez aussi un critère pour comparer les offres possibles.',
    ],
    'verification-origine-4': [
      'Un arrivage est annoncé.',
      'Que vérifiez-vous avant de le compter dans la projection du stock ?',
    ],
    'verification-origine-5': [
      'Vous comparez les coûts moyens de distribution par colis.',
      'Écrivez la formule utilisée pour obtenir ce coût.',
    ],
    'verification-origine-6': [
      'Vous constatez un écart à la réception.',
      'Quelles informations transmettez-vous pour que votre collègue puisse continuer le suivi ?',
    ],
    'verification-origine-7': [
      'Vous comparez le taux de livraison à l’heure sur deux périodes.',
      'Quelles règles doivent rester les mêmes ?',
    ],
    'situation-origine-1': [
      'La commande indique 360 pièces. Vous en comptez 357.',
      'Sur ces 357 pièces, 5 sont endommagées.',
      'Avant la réception, le stock utilisable était de 86 pièces.',
      'Indiquez les deux écarts. Calculez le nouveau stock utilisable. Dites quelles informations vous transmettez.',
    ],
    'situation-origine-2': [
      'Vous avez 108 pièces disponibles. Vous prévoyez d’utiliser 24 pièces par jour pendant quatre jours.',
      'Vous voulez garder 20 pièces en stock de sécurité. Le fournisseur livre par lots de 20 pièces.',
      'Proposez l’action avec la plus petite quantité possible et indiquez un point à vérifier.',
    ],
    'situation-origine-3': [
      'Livrez 28 cartons en une seule tournée.',
      'Départ à 13 h 45. Arrivée au plus tard à 15 h 15.',
      'Offre A · capacité 32 cartons, trajet 75 min, prix 148 CHF.',
      'Offre B · capacité 32 cartons, trajet 100 min, prix 126 CHF.',
      'Offre C · capacité 26 cartons, trajet 85 min, prix 135 CHF.',
      'Choisissez une offre et expliquez votre choix.',
    ],
    'situation-origine-4': [
      'Vous changez de quai et la tournée prend du retard.',
      'Le client ne connaît pas la nouvelle heure d’arrivée.',
      'Quel premier message envoyez-vous ? Quel contrôle faites-vous avant de fermer le dossier ?',
    ],
    'situation-origine-5': [
      'Le système indique 80 cartons disponibles.',
      'Vous comptez 76 cartons sur le quai. Quatre cartons ne sont pas à l’emplacement prévu.',
      'Que vérifiez-vous pour trouver la cause de l’écart avant de modifier le stock ?',
    ],
    'situation-origine-6': [
      'La première tournée compte 95 livraisons à l’heure sur 100.',
      'La deuxième tournée compte 48 livraisons à l’heure sur 50.',
      'Comparez les taux. Indiquez une limite de cette comparaison.',
    ],
    'verification-acquis-v008-1': ['Pourquoi peut-on écarter une offre moins chère sans comparer son prix aux autres ?'],
    'situation-acquis-v008-1': [
      'Vous transmettez une décision de transport à l’équipe qui prend la relève.',
      'Vous avez appris le retard du second lot uniquement par téléphone.',
      'Quel message écrivez-vous pour que l’équipe puisse faire le suivi ?',
    ],
    'maths-acquis-v008-1': [
      'La commande indique 92 pièces.',
      'Vous comptez 5 cartons prévus pour 16 pièces chacun. L’un de ces cartons contient seulement 13 pièces.',
      'Vous comptez aussi 6 pièces hors des cartons.',
      'Quel est l’écart entre la quantité reçue et la quantité commandée ?',
    ],
    'qcm-v009': [
      'L’équipe a traité un écart de quantité.',
      'Choisissez le message qui permet à l’équipe suivante de vérifier le résultat.',
    ],
    'lignes-v009': [
      'Une partie seulement de la commande est arrivée.',
      'Donnez trois informations à transmettre à l’équipe suivante pour retrouver le dossier, comprendre la décision et vérifier la suite.',
    ],
    'ordonner-traitement-v009': [
      'Vous préparez le suivi d’un écart.',
      'Numérotez les actions de 1 à 4, dans l’ordre de la méthode du cours.',
    ],
  },
}

const decisionQuestions = [
  'Quelle solution respecte le délai et le budget ?',
  'Quelle condition empêche de choisir la solution A ?',
  'Quel résultat de l’essai présentez-vous à la personne qui a demandé le projet ?',
]

export function reviewLogistiqueProjectWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (!('prompt' in unit) || unit.wording) return unit
    const lines = falcByModule[unit.module]?.[unit.id.slice(`log-${unit.module}-`.length)]
    if (!lines) return unit

    const updated = { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } }
    if (unit.id !== 'log-901-justifier-projet-v015' || !unit.table?.questions) return updated

    const questions = unit.table.questions.map((question, index) => ({
      ...question,
      wording: { normal: question.prompt, falc: decisionQuestions[index]! },
    }))
    return { ...updated, table: { ...unit.table, questions } }
  })
}
