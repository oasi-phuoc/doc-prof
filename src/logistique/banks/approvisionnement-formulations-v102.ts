import type { LogistiquePromptReview } from './relecture-formulations'

export const procurementPromptReview: LogistiquePromptReview = {
  'log-301-maths-acquis-v008-1': [
    'Le premier poste a besoin de 2 lots. Les trois postes suivants ont besoin chacun de 1 lot.',
    'Il y a déjà deux lots disponibles pour ces postes.',
    'Combien de lots faut-il encore acheter ?',
  ],
  'log-301-maths-fiche-1': [
    'Vous avez besoin de 120 pièces.',
    'Le stock contient 85 pièces utilisables.',
    'Calculez le besoin net, c’est-à-dire le nombre de pièces qui manquent.',
  ],
  'log-301-maths-fiche-2': [
    'Pour fabriquer une pièce, il faut payer la matière, 9 CHF, et le travail, 13,60 CHF.',
    'Ajoutez 7,30 CHF de consommables et 8 CHF pour les installations.',
    'Calculez le coût de fabrication d’une pièce.',
  ],
  'log-301-maths-fiche-3': [
    'Vous achetez 200 pièces à 24 CHF l’unité.',
    'Le transport coûte 560 CHF pour toute la commande.',
    'Calculez le coût d’achat livré pour une pièce.',
  ],
  'log-301-maths-fiche-4': [
    'L’article doit être prêt à être utilisé vendredi.',
    'Le fournisseur livre en 4 jours. Le contrôle prend encore 1 jour.',
    'Comptez tous les jours. Quel est le dernier jour pour passer la commande ?',
  ],
  'log-301-maths-fiche-5': [
    'Fabriquer une pièce coûte 37,90 CHF. L’acheter avec la livraison coûte 26,72 CHF.',
    'Calculez le pourcentage économisé par rapport au coût de fabrication.',
    'Arrondissez au centième.',
  ],
  'log-301-maths-fiche-6': [
    'Le prix d’une pièce est de 24 CHF. Il augmente de 25 %.',
    'Les frais de livraison restent de 2,80 CHF par pièce.',
    'Quel est le nouveau coût pour une pièce livrée ?',
  ],
  'log-301-maths-v004-01': [
    'L’atelier doit fabriquer 60 caisses.',
    'Pour chaque caisse, il paie CHF 12 de matière et CHF 9 de main-d’œuvre.',
    'Préparer le poste coûte CHF 180 pour tout le lot.',
    'Calculez le coût de fabrication d’une caisse.',
  ],
  'log-301-maths-v004-02': [
    'L’atelier doit assembler 71 caisses. Chaque caisse a besoin d’une fermeture.',
    'Il reste 14 fermetures utilisables. Le fournisseur vend des boîtes de 16.',
    'Combien de boîtes faut-il commander ? Combien de fermetures resteront en trop ?',
  ],
  'log-301-maths-v004-03': [
    'Les composants doivent être prêts à 15 h 30.',
    'Après la commande, les étapes se suivent. La préparation prend 40 min, le transport 3 h 20 et la réception 35 min.',
    'Jusqu’à quelle heure pouvez-vous passer la commande ?',
  ],
  'log-301-maths-v004-04': [
    'Vous confiez le contrôle à un prestataire. Il facture CHF 230 pour démarrer, puis CHF 2,80 par caisse.',
    'Le contrat couvre 150 caisses pour ce lot.',
    'Calculez le coût total du contrôle.',
  ],
  'log-301-maths-v004-05': [
    'L’emplacement peut contenir 90 pièces. Il contient déjà 34 pièces.',
    'Vous commandez des boîtes de 20 pièces. Aucune pièce ne sort avant la livraison.',
    'Combien de boîtes au maximum pouvez-vous commander ?',
  ],
  'log-301-maths-v004-06': [
    'Pour fabriquer un lot, le lancement coûte CHF 1 800. Chaque pièce coûte ensuite CHF 22.',
    'À l’achat, une pièce livrée coûte CHF 34.',
    'Pour combien de pièces les deux coûts sont-ils égaux ?',
    'Pour 180 pièces, choisissez l’option la moins chère.',
  ],
  'log-301-maths-v005-fabriquer-5': [
    'Le budget pour l’exercice est de CHF 9655.',
    'CHF 480 de ce budget concernent un autre poste.',
    'Le reste sert à fabriquer 320 caisses.',
    'Calculez le coût moyen d’une caisse. Arrondissez au centime.',
  ],
  'log-301-situation-acquis-v008-1': [
    'La commande habituelle résout le manque de pièces sur le moment.',
    'Depuis cinq semaines, le même atelier demande plus que prévu.',
    'Quelles informations transmettez-vous à l’équipe qui planifie les commandes ?',
  ],
  'log-301-situation-fiche-1': [
    'Acheter coûte moins cher que fabriquer sur place.',
    'Après l’achat, le contrôle prend deux jours de plus.',
    'Quelles informations donnez-vous pour aider l’équipe à décider ?',
  ],
  'log-301-situation-fiche-2': [
    'Le dépôt a 40 pièces libres. Il a aussi 30 pièces réservées.',
    'L’atelier demande 60 pièces pour aujourd’hui.',
    'Qu’annoncez-vous à l’atelier ?',
  ],
  'log-301-situation-fiche-3': [
    'Un client prévoit de commander deux fois plus le mois prochain.',
    'Quels éléments vérifiez-vous avant de confirmer ?',
  ],
  'log-301-situation-fiche-4': [
    'Le prestataire peut faire le travail. Il ne présente aucune preuve du contrôle qualité.',
    'Que fixez-vous avec lui avant d’accepter son offre ?',
  ],
  'log-301-situation-v004-01': [
    'La production demande plus de pièces que prévu.',
    'Le stock affiché comprend un lot bloqué.',
    'Comment déterminez-vous combien de pièces commander ?',
  ],
  'log-301-situation-v004-02': [
    'Le fournisseur livre uniquement des lots complets. Le magasin manque de place.',
    'Quels éléments contrôlez-vous avant de confirmer la quantité à commander ?',
  ],
  'log-301-situation-v004-03': [
    'Le prestataire annonce qu’il arrête son activité la semaine prochaine.',
    'Quels documents ou informations consultez-vous pour assurer la suite de l’approvisionnement ?',
  ],
  'log-301-situation-v004-04': [
    'Deux offres coûtent presque le même prix.',
    'La première propose une livraison rapide. La deuxième permet de mieux suivre l’origine et le parcours des produits.',
    'Quels critères comparez-vous avant de choisir ?',
  ],
  'log-301-verification-acquis-v008-1': [
    'Une personne définit les critères pour choisir un fournisseur. Une autre envoie la commande.',
    'Ces deux tâches relèvent-elles du même niveau de décision ?',
  ],
  'log-301-verification-fiche-1': [
    'Le besoin brut et le besoin net servent à préparer une commande.',
    'Expliquez la différence entre ces deux besoins.',
  ],
  'log-301-verification-fiche-2': [
    'Dans le cours, on utilise la règle des six bons.',
    'À quoi sert cette règle ?',
  ],
  'log-301-verification-fiche-3': [
    'Une entreprise hésite entre fabriquer un produit et l’acheter.',
    'Citez deux critères pour prendre cette décision.',
  ],
  'log-301-verification-fiche-4': [
    'Une entreprise peut faire un achat ponctuel ou externaliser une activité.',
    'Expliquez la différence entre ces deux décisions.',
  ],
  'log-301-verification-fiche-5': [
    'Vous suivez le stock avec la méthode du point de commande.',
    'Quel événement déclenche une nouvelle commande ?',
  ],
  'log-301-verification-fiche-6': [
    'Dans l’approvisionnement, citez une tâche opérationnelle du quotidien.',
    'Citez aussi une tâche stratégique qui concerne l’organisation à plus long terme.',
  ],
  'log-301-verification-v004-01': [
    'Les articles livrés sont les bons. Ils arrivent deux jours après la date convenue.',
    'Dans la règle des 6B, quels critères sont concernés ?',
  ],
  'log-301-verification-v004-02': [
    'Dans l’approvisionnement, donnez un exemple de décision stratégique.',
    'Donnez ensuite un exemple de tâche opérationnelle qui permet de l’appliquer.',
  ],
  'log-301-verification-v004-03': [
    'L’atelier pense fabriquer une pièce plutôt que l’acheter.',
    'En plus du coût, quels éléments doit-il vérifier avant de décider ?',
  ],
  'log-301-verification-v004-04': [
    'L’entreprise confie une activité à un prestataire. C’est une externalisation.',
    'Pourquoi faut-il prévoir dans le contrat comment reprendre cette activité ?',
  ],
  'log-301-verification-v004-05': [
    'Le fournisseur annonce la date à laquelle la marchandise part.',
    'Pourquoi cette date ne suffit-elle pas à savoir quand la marchandise sera prête à être utilisée ?',
  ],
  'log-302-maths-acquis-v008-1': [
    'Au prix de 16 CHF par unité, trois ateliers demandent 17, 24 et 9 unités.',
    'Après la hausse du prix, le deuxième atelier n’en demande plus que 15. Les autres gardent la même quantité.',
    'De combien d’unités la demande totale baisse-t-elle ?',
  ],
  'log-302-maths-fiche-1': [
    'Le fournisseur propose 72 pièces à 5,40 CHF par pièce.',
    'Calculez le prix des pièces avant les autres frais.',
  ],
  'log-302-maths-fiche-2': [
    'Le prix de départ est de 640 CHF. Le fournisseur accorde un rabais de 12 %.',
    'Quel est le prix après le rabais ?',
  ],
  'log-302-maths-fiche-3': [
    'Vous avez commandé 120 unités.',
    'Le fournisseur en livre 50 dans un premier lot, puis 45 dans un second lot.',
    'Combien d’unités reste-t-il à livrer ?',
  ],
  'log-302-maths-fiche-4': [
    'Le devis prévoit 2,5 kg à 18 CHF par kg.',
    'La livraison coûte 12 CHF.',
    'Calculez le prix total avec la livraison.',
  ],
  'log-302-maths-fiche-5': [
    'La première offre propose 75 pièces à 11 CHF par pièce, frais inclus.',
    'La deuxième propose 75 pièces à 10,40 CHF par pièce, plus 52 CHF pour le transport.',
    'Calculez et comparez les deux prix totaux.',
  ],
  'log-302-maths-fiche-6': [
    'Le prix d’un lot augmente. Il passe de 480 à 528 CHF.',
    'De quel pourcentage le prix augmente-t-il ?',
  ],
  'log-302-maths-v004-01': [
    'Sur un marché fictif, on vend et on achète des bacs.',
    'À CHF 8, l’offre est de 60 bacs et la demande de 100.',
    'À CHF 10, l’offre est de 80 bacs et la demande de 80.',
    'À CHF 12, l’offre est de 105 bacs et la demande de 55.',
    'Trouvez le prix et la quantité à l’équilibre.',
  ],
  'log-302-maths-v004-02': [
    'Le prix est de CHF 12 par bac. Trois fournisseurs proposent 38, 27 et 25 bacs.',
    'Les acheteurs en demandent 74.',
    'Calculez l’offre totale et le nombre de bacs offerts en trop à ce prix.',
  ],
  'log-302-maths-v004-03': [
    'Vous achetez 50 bacs à CHF 18 par bac. La livraison coûte CHF 40.',
    'Le rabais de 10 % s’applique seulement aux bacs.',
    'Calculez le prix total avec la livraison.',
  ],
  'log-302-maths-v004-04': [
    'Vous commandez 72 bacs bleus et 48 bacs gris.',
    'Le fournisseur confirme 60 bleus et 60 gris.',
    'Quel écart signalez-vous pour chaque couleur ?',
  ],
  'log-302-maths-v004-05': [
    'La facture hors TVA indique CHF 480 pour les marchandises et CHF 30 pour la livraison.',
    'Dans cet exercice, la TVA est de 8,1 % sur les deux montants.',
    'Calculez la TVA. Calculez ensuite le total à payer.',
  ],
  'log-302-maths-v004-06': [
    'Les bacs et les délais sont les mêmes dans les deux offres.',
    'L’offre A coûte CHF 15 par bac et CHF 90 pour la livraison.',
    'L’offre B coûte CHF 16,50 par bac, livraison comprise.',
    'À partir de combien de bacs l’offre A coûte-t-elle moins cher que l’offre B ?',
  ],
  'log-302-processus-confirmation-v019': [
    'Votre commande indique une livraison mardi. Le fournisseur confirme une livraison jeudi.',
    'Traitez cette différence dans le processus de confirmation.',
  ],
  'log-302-situation-acquis-v008-1': [
    'Un collègue a déjà commandé. Il souhaite changer le lieu de livraison.',
    'Quelle confirmation écrite faut-il obtenir avant de réserver le quai ?',
  ],
  'log-302-situation-fiche-1': [
    'L’offre n’est valable que jusqu’à aujourd’hui. Les conditions de livraison manquent de précision.',
    'Quelle démarche proposez-vous avant de prendre une décision ?',
  ],
  'log-302-situation-fiche-2': [
    'Vous avez commandé 60 pièces. Le fournisseur en confirme 48.',
    'Que faites-vous en constatant cette différence ?',
  ],
  'log-302-situation-fiche-3': [
    'La facture indique 12,20 CHF par unité. La commande indique 11,80 CHF.',
    'Comment vérifiez-vous cette différence ?',
  ],
  'log-302-situation-fiche-4': [
    'Deux fournisseurs proposent des garanties de service différentes.',
    'Comment vérifiez-vous quelle offre correspond le mieux à vos besoins ?',
  ],
  'log-302-situation-v004-01': [
    'Le fournisseur le moins cher propose un bac qui contient moins de marchandises.',
    'Quels éléments devez-vous comparer pour savoir si son offre convient ?',
  ],
  'log-302-situation-v004-02': [
    'Le délai annoncé dans la confirmation est plus long que le délai de l’offre choisie.',
    'Que faites-vous avant d’accepter la confirmation ?',
  ],
  'log-302-situation-v004-03': [
    'La facture indique toutes les unités commandées. Une partie seulement est arrivée.',
    'Quelles pièces ou informations réunissez-vous pour traiter le dossier ?',
  ],
  'log-302-situation-v004-04': [
    'Le prix de l’offre n’est plus garanti à la date prévue pour la commande.',
    'Un vendeur annonce qu’il pourrait manquer des produits.',
    'Que faites-vous pour obtenir une comparaison fiable ?',
  ],
  'log-302-verification-acquis-v008-1': [
    'Les étapes à classer sont la facture, la réception, l’offre, la confirmation et la commande.',
    'Placez-les dans l’ordre.',
  ],
  'log-302-verification-fiche-1': [
    'Vous demandez une offre à un fournisseur.',
    'Quelles informations mettez-vous dans votre demande pour qu’il puisse répondre ?',
  ],
  'log-302-verification-fiche-2': [
    'Le fournisseur vous envoie sa confirmation de commande.',
    'Quelles informations devez-vous vérifier ?',
  ],
  'log-302-verification-fiche-3': [
    'L’offre indique une période de validité.',
    'À quoi sert cette période ?',
  ],
  'log-302-verification-fiche-4': [
    'Vous cherchez le point d’équilibre d’un marché.',
    'Quelles deux quantités comparez-vous pour chaque prix ?',
  ],
  'log-302-verification-fiche-5': [
    'Vous recevez une facture que vous n’attendiez pas.',
    'Avec quel document la comparez-vous en premier ?',
  ],
  'log-302-verification-fiche-6': [
    'Une offre propose un prix plus bas par pièce.',
    'Cela garantit-il un prix total moins élevé après la livraison ?',
  ],
  'log-302-verification-v004-01': [
    'Vous avez choisi une offre. Le fournisseur envoie la confirmation de commande.',
    'Quel écart cherchez-vous en comparant ces deux documents ?',
  ],
  'log-302-verification-v004-02': [
    'Le prix reste le même.',
    'Expliquez la différence entre la quantité offerte et la quantité demandée à ce prix.',
  ],
  'log-302-verification-v004-03': [
    'Vous demandez une offre à plusieurs fournisseurs.',
    'Que leur communiquez-vous de la même façon pour pouvoir comparer leurs réponses ?',
  ],
  'log-302-verification-v004-04': [
    'Vous avez envoyé une commande.',
    'Quel document reçu permet de vérifier ce que le fournisseur accepte de livrer ?',
  ],
  'log-302-verification-v004-05': [
    'Une facture doit être transmise pour paiement.',
    'Quelles informations comparez-vous avant de l’envoyer ?',
  ],
  'log-303-choix-multiples-v011': [
    'Le fournisseur annonce quatre caisses pour 10 h.',
    'Quelles informations permettent de préparer le poste avant l’arrivée ?',
  ],
  'log-303-lignes-v009': [
    'On vous annonce une arrivée imprévue.',
    'Indiquez ce que vous vérifiez dans le dossier et ce que vous vérifiez pour la disponibilité du quai.',
  ],
  'log-303-lire-bulletin-v012': [
    'Vous recevez des marchandises au quai.',
    'Comparez les quantités du bulletin de livraison avec celles que l’équipe a comptées.',
  ],
  'log-303-maths-acquis-v008-1': [
    'La première réception est prévue de 8 h 05 à 8 h 32.',
    'Pour la suivante, il faut d’abord libérer et préparer le quai. Cela prend 6 minutes.',
    'Il faut ensuite 18 minutes pour traiter l’arrivée imprévue. À quelle heure le second traitement se termine-t-il ?',
  ],
  'log-303-maths-fiche-1': [
    'Trois fournisseurs apportent 25, 18 et 36 colis.',
    'Combien de colis attendez-vous en tout ?',
  ],
  'log-303-maths-fiche-2': [
    'Vous attendez 72 colis. Vous en recevez 69.',
    'Combien de colis manquent ?',
  ],
  'log-303-maths-fiche-3': [
    'Le quai est réservé de 7 h 45 à 9 h.',
    'Quelle est la durée du créneau en minutes ?',
  ],
  'log-303-maths-fiche-4': [
    'Vous contrôlez six lots. Le contrôle prend 12 minutes par lot.',
    'Calculez la durée totale, sans pause entre les lots.',
  ],
  'log-303-maths-fiche-5': [
    'Il y a 144 colis au total. Parmi eux, 12 sont encore en contrôle.',
    'Calculez le pourcentage de colis disponibles.',
    'Arrondissez au dixième.',
  ],
  'log-303-maths-fiche-6': [
    'Le quai est libre pendant deux créneaux de 70 min.',
    'Une réception dure 26 min et doit se faire en entier dans un même créneau.',
    'Combien de réceptions pouvez-vous planifier en tout ?',
  ],
  'log-303-maths-v004-01': [
    'Le camion est attendu à 9 h 20. Le chauffeur annonce 25 min de retard.',
    'La réception prend 30 min. Il faut libérer le quai à 10 h 10.',
    'De combien de minutes la réception dépassera-t-elle l’heure de libération prévue du quai ?',
  ],
  'log-303-maths-v004-02': [
    'La zone d’attente est vide au départ.',
    'Trois livraisons apportent 27, 18 puis 22 palettes. Entre la deuxième et la troisième, 15 palettes vont en stock.',
    'Chaque palette occupe une place. Combien de places sont occupées après la dernière livraison ?',
  ],
  'log-303-maths-v004-03': [
    'Le montant convenu est de CHF 246,50. Le client paie au comptant et vous donne CHF 250.',
    'Après avoir vérifié le montant convenu, calculez combien il faut lui rendre.',
  ],
  'log-303-maths-v004-04': [
    'Le contrat prévoit un paiement 20 jours calendaires après la livraison.',
    'Vous recevez la marchandise le 8 juin. Comptez cette date comme jour zéro.',
    'La facture indique le 23 juin. Donnez la date prévue au contrat et calculez l’écart en jours.',
  ],
  'log-303-maths-v004-05': [
    'Vous recevez 30 cartons. Chaque carton contient 8 pièces.',
    'Après contrôle, 3 cartons entiers restent en attente de décision. Les autres sont libérés.',
    'Calculez le nombre de pièces pour chaque statut.',
  ],
  'log-303-maths-v004-06': [
    'Un quai est libre de 13 h 35 à 14 h 20.',
    'Identifier une livraison imprévue prend 8 min. Le traitement prend ensuite 3 min par palette.',
    'En tenant compte seulement du temps disponible, combien de palettes pouvez-vous traiter au maximum ?',
  ],
  'log-303-ordonner-reception-v009': [
    'Au site, vous vérifiez d’abord le créneau. Puis vous contrôlez les colis avant d’enregistrer la réception.',
    'Numérotez les trois actions de 1 à 3.',
  ],
  'log-303-processus-quai-v017': [
    'Une livraison est prévue.',
    'Complétez les étapes du parcours de la livraison au quai.',
  ],
  'log-303-qcm-v009': [
    'Un camion arrive sans créneau confirmé. Le quai est occupé.',
    'Quelle décision prenez-vous en premier selon la procédure du site ?',
  ],
  'log-303-situation-acquis-v008-1': [
    'Le chauffeur demande une signature. L’acheteur est absent et la référence n’est pas celle attendue.',
    'Expliquez la différence entre enregistrer l’arrivée des marchandises et accepter la marchandise.',
  ],
  'log-303-situation-fiche-1': [
    'Le véhicule arrive avant l’heure prévue. Le quai est déjà occupé.',
    'Quelles informations transmettez-vous et à qui ?',
  ],
  'log-303-situation-fiche-2': [
    'Vous recevez 18 colis. Deux colis restent au contrôle qualité.',
    'Comment enregistrez-vous les quantités dans le système ?',
  ],
  'log-303-situation-fiche-3': [
    'Vous comparez le bon de livraison et la commande.',
    'Les deux documents indiquent des références différentes. Quelles mesures prenez-vous ?',
  ],
  'log-303-situation-fiche-4': [
    'Un camion arrive sans annonce. La zone de réception est pleine.',
    'Expliquez ce que vous faites à l’arrivée et ensuite.',
  ],
  'log-303-situation-v004-01': [
    'Un véhicule arrive sans créneau réservé. La zone d’attente est occupée.',
    'Décrivez vos premiers contrôles et ce que vous faites ensuite.',
  ],
  'log-303-situation-v004-02': [
    'Vous devez payer la livraison au comptant. Le montant demandé diffère du montant convenu.',
    'Que faites-vous avant de payer ?',
  ],
  'log-303-situation-v004-03': [
    'Le système affiche tout le lot comme disponible. Une palette est encore au contrôle.',
    'Comment corrigez-vous l’enregistrement du lot ?',
  ],
  'log-303-situation-v004-04': [
    'Deux camions arrivent à la même heure. Un seul quai est libre.',
    'Quelles informations utilisez-vous pour réorganiser leurs réceptions ?',
  ],
  'log-303-verification-acquis-v008-1': [
    'Vous recevez des marchandises à payer sur facture.',
    'Dans quel document trouvez-vous le délai de paiement à contrôler ?',
  ],
  'log-303-verification-fiche-1': [
    'Vous prévoyez une réception de marchandises.',
    'Quelles informations vous aident à la préparer ?',
  ],
  'log-303-verification-fiche-2': [
    'Une marchandise peut être livrée ou disponible.',
    'Expliquez la différence entre ces deux statuts.',
  ],
  'log-303-verification-fiche-3': [
    'Vous comptez les marchandises au quai.',
    'Pourquoi faut-il noter la quantité réellement constatée ?',
  ],
  'log-303-verification-fiche-4': [
    'Un véhicule se présente au quai.',
    'Dans quel cas sa réception est-elle considérée comme imprévue ?',
  ],
  'log-303-verification-fiche-5': [
    'Vous confirmez qu’une marchandise est arrivée.',
    'Quels flux sont reliés par cette confirmation de réception ?',
  ],
  'log-303-verification-fiche-6': [
    'Avant d’accepter une livraison, vous contrôlez quel rôle l’entreprise joue dans la livraison.',
    'Pourquoi ce contrôle est-il nécessaire ?',
  ],
  'log-303-verification-v004-01': [
    'Vous recevez une marchandise qui sera payée sur facture.',
    'Quelles informations contrôlez-vous avant d’enregistrer l’entrée ?',
  ],
  'log-303-verification-v004-02': [
    'Vous utilisez une liste de contrôle à la réception.',
    'Expliquez comment cette liste aide à effectuer le travail.',
  ],
  'log-303-verification-v004-03': [
    'L’arrivée d’un camion est planifiée.',
    'Indiquez deux ressources que l’équipe doit préparer avant la livraison.',
  ],
  'log-303-verification-v004-04': [
    'Le chauffeur annonce un retard.',
    'Quelle information modifiez-vous dans le planning de réception ?',
  ],
  'log-303-verification-v004-05': [
    'Des marchandises sont encore en cours de contrôle.',
    'Pourquoi faut-il leur attribuer un statut dans le système ?',
  ],
  'log-303-vrai-faux-v011': [
    'Une livraison est planifiée. L’annonce prévoit quatre caisses.',
    'Dès cette annonce, vous pouvez enregistrer quatre caisses comme reçues.',
  ],
  'log-304-maths-acquis-v008-1': [
    'Le bulletin indique 12 colis pour 3 références.',
    'Le détail indique 5, 4 et 2 colis.',
    'Combien de colis devez-vous faire préciser avant de valider le total ?',
  ],
  'log-304-maths-fiche-1': [
    'Trois palettes portent 24, 18 et 20 colis. Le document en annonce 64.',
    'Additionnez les colis comptés. Retirez la quantité annoncée de cette somme pour trouver l’écart.',
  ],
  'log-304-maths-fiche-2': [
    'Le lot A compte 5 cartons de 12 pièces. Le lot B compte 6 cartons de 8 pièces.',
    'Combien y a-t-il de pièces dans les deux lots ?',
  ],
  'log-304-maths-fiche-3': [
    'Vous avez 120 étiquettes. Neuf demandent un contrôle manuel.',
    'Combien pouvez-vous traiter directement ?',
  ],
  'log-304-maths-fiche-4': [
    'Le contrôle dure 4 minutes par référence. Vous vérifiez 11 références à la suite.',
    'Calculez la durée totale du contrôle.',
  ],
  'log-304-maths-fiche-5': [
    'Vous avez reçu 160 colis. Une réserve a été notée pour huit d’entre eux.',
    'Quel pourcentage des colis a fait l’objet d’une réserve ?',
  ],
  'log-304-maths-fiche-6': [
    'La palette vide pèse 22 kg. C’est la tare.',
    'Avec la marchandise, la masse brute est de 358 kg.',
    'La marchandise est répartie dans huit colis de même masse.',
    'Quelle est la masse de marchandise par colis ?',
  ],
  'log-304-maths-v004-01': [
    'Le document annonce 3 palettes et 5 colis isolés.',
    'Au quai, vous comptez 2 palettes et 6 colis isolés.',
    'Notez séparément l’écart pour les palettes et l’écart pour les colis isolés.',
  ],
  'log-304-maths-v004-02': [
    'Pour la référence A, le bon annonce 36 pièces. Vous en comptez 40.',
    'Pour la référence B, le bon annonce 24 pièces. Vous en comptez 20.',
    'Calculez l’écart pour chaque référence, puis l’écart pour les deux références ensemble.',
  ],
  'log-304-maths-v004-03': [
    'Vous préparez quatre dossiers papier. Il faut trois originaux par dossier.',
    'Combien d’originaux faut-il préparer au total ?',
    'Il y en a neuf sur la table. Combien en manque-t-il ?',
  ],
  'log-304-maths-v004-04': [
    'La lettre de voiture annonce une masse de 1 480 kg.',
    'Pour les mêmes marchandises, les trois unités contrôlées pèsent 460, 525 et 510 kg.',
    'Calculez l’écart en retirant la masse annoncée de la masse totale mesurée.',
  ],
  'log-304-maths-v004-05': [
    'Dans le lot A, quatre colis sont écrasés. Dans le lot B, deux colis sont écrasés.',
    'Un des colis déjà comptés dans le lot A est aussi mouillé.',
    'Combien de colis différents signalez-vous dans la réserve ?',
  ],
  'log-304-maths-v004-06': [
    'Pour une référence, le bulletin indique 12 cartons de 18 pièces.',
    'Vous comptez 9 cartons intacts de 18 pièces.',
    'Vous comptez aussi 2 cartons ouverts. Ils contiennent 12 et 14 pièces.',
    'Combien de pièces manquent par rapport au bulletin ?',
  ],
  'log-304-situation-acquis-v008-1': [
    'Le destinataire indiqué sur le camion est le bon.',
    'À l’ouverture contrôlée, vous voyez que des palettes sont inclinées.',
    'Quelles informations transmettez-vous avant le déchargement ?',
  ],
  'log-304-situation-fiche-1': [
    'Un camion se présente au bon dépôt, mais l’envoi doit aller sur un autre site.',
    'Que faites-vous avec cet envoi ?',
  ],
  'log-304-situation-fiche-2': [
    'Deux colis portent la même étiquette. Le dossier indique des références différentes pour leur contenu.',
    'Que faites-vous devant cette différence ?',
  ],
  'log-304-situation-fiche-3': [
    'Vous voyez un carton écrasé. Le contrôle de son contenu aura lieu plus tard.',
    'Que notez-vous dès maintenant ?',
  ],
  'log-304-situation-fiche-4': [
    'La lettre de voiture et le bon de livraison indiquent des nombres d’unités différents.',
    'Comment vérifiez-vous l’origine de cette différence ?',
  ],
  'log-304-situation-v004-01': [
    'Le numéro du scellé ne correspond pas au numéro annoncé.',
    'Que notez-vous ? À qui demandez-vous la conduite à suivre ?',
  ],
  'log-304-situation-v004-02': [
    'Le nombre total de colis est correct. La référence sur deux cartons diffère de celle du bulletin.',
    'Que faites-vous avec ces cartons ?',
  ],
  'log-304-situation-v004-03': [
    'Le transporteur demande une signature. Vous n’avez pas encore noté les dommages visibles.',
    'Que préparez-vous avant de signer ?',
  ],
  'log-304-situation-v004-04': [
    'Vous recevez un colis international. Le bulletin correspond au colis, mais la lettre de voiture indique un autre destinataire.',
    'Quelles informations transmettez-vous ?',
  ],
  'log-304-verification-acquis-v008-1': [
    'Vous avez un bon de transport et une liste interne de stock.',
    'Expliquez à quoi servent ces deux documents.',
  ],
  'log-304-verification-fiche-1': [
    'Au quai, vous faites une identification globale de la livraison.',
    'À quelle question ce contrôle doit-il répondre ?',
  ],
  'log-304-verification-fiche-2': [
    'Vous passez à l’identification détaillée de la livraison.',
    'Quelles informations comparez-vous ?',
  ],
  'log-304-verification-fiche-3': [
    'Vous avez une lettre de voiture et un bon de livraison.',
    'Ces documents servent-ils à la même chose ? Expliquez.',
  ],
  'log-304-verification-fiche-4': [
    'Vous inscrivez une réserve sur le document.',
    'Pourquoi indiquer la date et décrire précisément ce que vous avez constaté ?',
  ],
  'log-304-verification-fiche-5': [
    'Vous ne pouvez pas lire le code d’un colis.',
    'Comment vérifiez-vous son identité avant de l’enregistrer ?',
  ],
  'log-304-verification-fiche-6': ['Identifiez le texte applicable à la vente internationale et celui applicable au transport routier international, dans les cas qu’ils couvrent.'],
  'log-304-verification-v004-01': [
    'Vous faites l’identification globale sans ouvrir les colis.',
    'Quels éléments observez-vous à ce stade ?',
  ],
  'log-304-verification-v004-02': [
    'À la réception, vous faites une identification globale et une identification détaillée.',
    'Expliquez ce qui les distingue.',
  ],
  'log-304-verification-v004-03': [
    'Vous contrôlez les marchandises à l’entrée.',
    'À quoi sert le bulletin de livraison pendant ce contrôle ?',
  ],
  'log-304-verification-v004-04': ['Dans quel type de transport utilise-t-on une lettre de voiture CMR ?'],
  'log-304-verification-v004-05': [
    'Le camion repart après la livraison.',
    'Quelles informations notez-vous dans la réserve pour qu’une autre personne puisse la comprendre ?',
  ],
  'log-305-maths-acquis-v008-1': [
    'La limite du pont est de 1 700 kg.',
    'L’engin avec son conducteur pèse 900 kg. Le support pèse 40 kg. La marchandise pèse 735 kg.',
    'Quelle marge de masse reste-t-il sous la limite indiquée ?',
  ],
  'log-305-maths-fiche-1': [
    'Au quai, vous recevez deux lots de 18 colis et un lot de 12 colis.',
    'Calculez le nombre total de colis.',
  ],
  'log-305-maths-fiche-2': [
    'L’opération s’arrête à 9 h 18 et reprend à 9 h 45.',
    'Combien de minutes dure l’arrêt ?',
  ],
  'log-305-maths-fiche-3': [
    'Le créneau dure 50 minutes. Le premier contrôle prend 8 minutes. La clôture prend 6 minutes.',
    'Combien de minutes restent entre le contrôle et la clôture ?',
  ],
  'log-305-maths-fiche-4': [
    'Sur le plan fictif, le trajet autorisé fait 45 m dans un sens.',
    'Vous faites six allers-retours.',
    'Calculez la distance totale parcourue.',
  ],
  'log-305-maths-fiche-5': [
    'Vous avez fait 80 inspections de matériel. Six inspections entraînent un retrait du matériel.',
    'Calculez le pourcentage d’inspections qui entraînent un retrait.',
  ],
  'log-305-maths-fiche-6': [
    'Quatre quais sont prévus pendant 90 min. Un des quatre ferme pendant 30 min.',
    'Additionnez les temps où chaque quai est disponible.',
  ],
  'log-305-maths-v004-01': [
    'Le plan du quai demande une largeur libre de 1,20 m sur la voie des piétons.',
    'La voie mesure 1,38 m. Un emballage occupe 24 cm de cette largeur.',
    'Calculez la largeur encore libre. Calculez ensuite l’écart avec la largeur demandée.',
  ],
  'log-305-maths-v004-02': [
    'Le monte-charge est réservé aux marchandises. La charge utile indiquée est de 750 kg.',
    'Le chariot non accompagné pèse 285 kg. Le colis emballé pèse 520 kg.',
    'Calculez leur masse totale et l’écart avec la limite.',
  ],
  'log-305-maths-v004-03': [
    'La fiche d’exercice indique une limite de 650 kg pour cet engin à la position de charge prévue.',
    'La marchandise pèse 610 kg. Le support pèse 52 kg.',
    'De combien la masse totale dépasse-t-elle cette limite ?',
  ],
  'log-305-maths-v004-04': [
    'Le créneau commence à 8 h 10.',
    'Comptez d’abord 7 min pour immobiliser le véhicule, puis 6 min pour contrôler le pont de liaison.',
    'Si les contrôles sont satisfaisants, à quelle heure au plus tôt le travail peut-il commencer ?',
  ],
  'log-305-maths-v004-05': [
    'Le plan de balisage prévoit de fermer une ouverture de 3,6 m et une autre de 2,8 m.',
    'Chaque élément de barrière mesure 1 m. Un élément ne peut pas servir pour les deux ouvertures.',
    'Combien d’éléments de barrière faut-il prévoir en tout ?',
  ],
  'log-305-maths-v004-06': [
    'Le passage mesure 1,48 m. Gardez 15 cm libres de chaque côté.',
    'En charge, A mesure 1,22 m de large et B mesure 1,14 m.',
    'La charge pèse 780 kg. A accepte 900 kg et B accepte 750 kg.',
    'Un engin respecte-t-il les deux limites ?',
  ],
  'log-305-situation-acquis-v008-1': [
    'Un bac est bloqué dans le stockage automatisé.',
    'Un collègue veut entrer dans l’installation alors que l’arrêt n’a pas été autorisé.',
    'Quelle décision prenez-vous ?',
  ],
  'log-305-situation-fiche-1': [
    'Le départ n’est pas encore confirmé. Une personne va s’engager sur la liaison de quai.',
    'Que faites-vous immédiatement ?',
  ],
  'log-305-situation-fiche-2': [
    'Un piéton attend dans la zone réservée au véhicule.',
    'Comment intervenez-vous avant le prochain mouvement ?',
  ],
  'log-305-situation-fiche-3': [
    'Vous ne pouvez plus lire la plaque du pont de chargement.',
    'Quelle décision prenez-vous avant d’utiliser le pont ?',
  ],
  'log-305-situation-fiche-4': [
    'Le créneau a pris du retard. Une installation signale un défaut.',
    'Que faites-vous pour tenir compte du défaut et du retard ?',
  ],
  'log-305-situation-v004-01': [
    'Le camion se met en place. La voie des piétons est encombrée.',
    'Que faites-vous avant de poursuivre ?',
  ],
  'log-305-situation-v004-02': [
    'L’appareil qui immobilise le véhicule n’affiche pas la confirmation attendue.',
    'Quelles mesures prenez-vous ?',
  ],
  'log-305-situation-v004-03': [
    'La masse inscrite sur le document ne comprend pas le support.',
    'Que contrôlez-vous avant de choisir l’engin ?',
  ],
  'log-305-situation-v004-04': [
    'La livraison change de quai. Le nouveau trajet est plus étroit.',
    'Le premier engin ne convient plus. Quelles informations réunissez-vous pour choisir la suite ?',
  ],
  'log-305-verification-acquis-v008-1': [
    'Vous préparez le passage entre le quai et le véhicule.',
    'À quoi sert le pont de liaison ?',
  ],
  'log-305-verification-fiche-1': [
    'L’équipe va commencer une opération au quai.',
    'Quels éléments faut-il vérifier avant de commencer ?',
  ],
  'log-305-verification-fiche-2': [
    'Il y a un espace entre le quai et le véhicule.',
    'À quoi sert un moyen de liaison à cet endroit ?',
  ],
  'log-305-verification-fiche-3': [
    'Vous remarquez que le pont présente un dommage.',
    'À quel moment signalez-vous ce dommage ?',
  ],
  'log-305-verification-fiche-4': [
    'Le plan prévoit une voie séparée pour les piétons.',
    'Pourquoi faut-il séparer cette voie de celle des véhicules ?',
  ],
  'log-305-verification-fiche-5': [
    'Un collègue veut utiliser un engin.',
    'Comment vérifiez-vous qu’il est autorisé à l’utiliser ?',
  ],
  'log-305-verification-fiche-6': [
    'Vous devez donner l’alerte après un problème au quai.',
    'Quelles informations transmettez-vous ?',
  ],
  'log-305-verification-v004-01': [
    'Le déchargement va commencer.',
    'Pourquoi vérifier que les voies de circulation sont dégagées avant l’opération ?',
  ],
  'log-305-verification-v004-02': [
    'Un véhicule est à quai et l’équipe prépare le déchargement.',
    'À quoi sert le dispositif d’immobilisation ?',
  ],
  'log-305-verification-v004-03': [
    'Vous choisissez un engin pour déplacer une charge.',
    'Indiquez deux critères à vérifier avant ce choix.',
  ],
  'log-305-verification-v004-04': [
    'Le monte-charge indique une charge utile.',
    'Pourquoi comparer la masse totale à transporter avec cette valeur ?',
  ],
  'log-305-verification-v004-05': [
    'Pendant une opération, le site réserve l’accès d’une zone à certaines personnes.',
    'À quoi sert cette zone d’accès restreint ?',
  ],
  'log-306-associations-v013': ['Pour chaque mode d’échange, choisissez le document ou l’enregistrement qui garde la trace de la livraison.'],
  'log-306-comparer-echange-v009': [
    'Deux livraisons suivent des accords d’échange différents.',
    'Complétez le tableau pour transmettre au quai les décisions et le suivi prévu.',
  ],
  'log-306-lignes-v009': [
    'Vous échangez des supports pièce contre pièce.',
    'Quel contrôle faites-vous sur leur nombre ? Quel contrôle faites-vous sur leur état ?',
  ],
  'log-306-maths-acquis-v008-1': [
    'La cuve sur palette contient 720 L.',
    'Vous retirez d’abord 135 L, puis 95 L, puis 160 L.',
    'Vous devez encore servir 300 L.',
    'Combien de litres resteront après ce dernier service ?',
  ],
  'log-306-maths-fiche-1': [
    'Le transporteur apporte 27 palettes et en reprend 21.',
    'L’accord prévoit un échange à l’unité.',
    'Combien de palettes lui devez-vous encore ?',
  ],
  'log-306-maths-fiche-2': [
    'La palette seule pèse 22 kg. Avec la marchandise, elle pèse 382 kg.',
    'Calculez la masse de la marchandise seule.',
  ],
  'log-306-maths-fiche-3': [
    'La palette mesure 1,20 m de long et 0,80 m de large.',
    'Calculez la surface de la palette d’après ces dimensions.',
  ],
  'log-306-maths-fiche-4': [
    'Vous devez ranger 43 caisses.',
    'Chaque unité fictive de l’exercice peut recevoir six caisses au maximum.',
    'Combien d’unités faut-il au minimum ?',
  ],
  'log-306-maths-fiche-5': [
    'Vous contrôlez 250 supports. Vous en écartez 17.',
    'Quel pourcentage de supports avez-vous écarté ?',
  ],
  'log-306-maths-fiche-6': [
    'Au départ, vous devez rendre 13 supports.',
    'Vous en rendez 17. Puis vous en recevez cinq que vous ajoutez au compte des supports dus.',
    'Combien de supports devez-vous rendre à la fin ?',
  ],
  'log-306-maths-v004-01': [
    'Une palette EPAL 2 mesure 1,20 m × 1,00 m au sol. Une EPAL 6 mesure 0,80 m × 0,60 m.',
    'Il n’y a pas d’empilage. Comparez la surface au sol de 5 EPAL 2 et de 10 EPAL 6.',
    'Ne comptez pas les allées.',
  ],
  'log-306-maths-v004-02': [
    'Une charge mesure 840 mm de haut. Elle peut être placée sur une EPAL 2 de 162 mm ou sur une EPAL 3 de 144 mm.',
    'L’emplacement accepte un ensemble de 990 mm de haut au maximum.',
    'Quel ensemble respecte cette limite ?',
  ],
  'log-306-maths-v004-03': [
    'Le camion apporte 18 palettes EUR. Le contrôle écarte 3 palettes non échangeables.',
    'L’accord permet seulement l’échange des palettes EUR acceptées.',
    'Combien de palettes équivalentes devez-vous rendre ?',
  ],
  'log-306-maths-v004-04': [
    'Vous recevez 23 palettes EUR échangeables et en rendez 16 tout de suite.',
    'Plus tard, le transporteur utilise le bon pour en reprendre 4.',
    'Combien de palettes devez-vous encore lui rendre ?',
  ],
  'log-306-maths-v004-05': [
    'Avant la collecte, il y a 26 palettes CHEP et 9 palettes EUR dans la zone.',
    'Le prestataire emporte 18 palettes CHEP.',
    'Combien reste-t-il de palettes de chaque circuit ? Les deux groupes doivent rester séparés.',
  ],
  'log-306-maths-v004-06': [
    'Le compte indique 12 palettes EUR à rendre au départ.',
    'Vous recevez 28 palettes. Parmi elles, 5 ne sont pas échangeables.',
    'Vous rendez 31 palettes. Seules les palettes reçues et acceptées augmentent la dette.',
    'Quel solde reportez-vous ?',
  ],
  'log-306-qcm-v009': [
    'Le transporteur livre deux palettes qui respectent l’accord d’échange standard.',
    'Quel mouvement permet de terminer l’échange tout de suite au quai ?',
  ],
  'log-306-situation-acquis-v008-1': [
    'Au quai, vous devez déplacer des fûts couchés, aérer des fruits et distribuer un liquide au robinet.',
    'Pour chaque demande, proposez un support et indiquez un contrôle à effectuer.',
  ],
  'log-306-situation-acquis-v008-2': [
    'Le magasin veut charger un rollcontainer comme s’il s’agissait d’une palette fixe.',
    'Quelles différences prenez-vous en compte dans la préparation du chargement ?',
  ],
  'log-306-situation-fiche-1': [
    'Vous constatez qu’une palette est cassée à son arrivée.',
    'Que faites-vous avant de l’utiliser ou de l’échanger ?',
  ],
  'log-306-situation-fiche-2': [
    'Deux supports relèvent de circuits différents.',
    'Quelles précautions prenez-vous quand vous préparez leur échange ?',
  ],
  'log-306-situation-fiche-3': [
    'Le document annonce 18 supports. Le retour contient 16 supports.',
    'Quelles quantités et quel écart notez-vous ?',
  ],
  'log-306-situation-fiche-4': [
    'Vous sortez une caisse de la zone de réemploi.',
    'Que vérifiez-vous avant de l’attribuer à nouveau ?',
  ],
  'log-306-situation-v004-01': [
    'Une palette porte le marquage EUR, mais il lui manque une planche.',
    'Comment traitez-vous cette palette au moment de l’échange ?',
  ],
  'log-306-situation-v004-02': [
    'Les palettes EUR et CHEP occupent la même surface au sol.',
    'Comment les préparez-vous pour leur retour dans le bon circuit ?',
  ],
  'log-306-situation-v004-03': [
    'Une charge arrive sur un support spécial. Ce support ne peut pas être placé dans le rayonnage.',
    'Que préparez-vous avant de ranger la charge ?',
  ],
  'log-306-situation-v004-04': [
    'Le bon du transporteur indique un solde. Votre compte courant indique un autre solde.',
    'Quelles informations vérifiez-vous pour confirmer le nombre de palettes dues ?',
  ],
  'log-306-tableaux-formats-v007': [
    'Le tableau reprend les trois formats du cours.',
    'Complétez les mesures qui manquent. Les valeurs sont en millimètres.',
  ],
  'log-306-tableaux-pooleurs-v007': [
    'Pour chaque circuit, indiquez le type de pool de palettes.',
    'Notez aussi la règle à suivre pour rendre les palettes.',
  ],
  'log-306-tableaux-support-pieces-v007': [
    'Lisez la fonction dans chaque ligne du tableau.',
    'Pour chaque fonction, choisissez l’accessoire adapté entre le cadre et le couvercle.',
  ],
  'log-306-tableaux-supports-v007': [
    'Chaque poste a besoin d’un support.',
    'Dans chaque ligne, choisissez la box-palette ou la palette synthétique.',
  ],
  'log-306-trous-v006-7': [
    'La palette EUR 1 a une empreinte au sol de 1 200 × ___ mm.',
    'Les ___ maintiennent le plateau au-dessus du sol. Les fourches passent dans cet espace.',
  ],
  'log-306-trous-v006-8': [
    'CHEP utilise un pool ___. Le prestataire reste propriétaire des supports.',
    'Pour le retour des supports, appliquez les règles de ___.',
  ],
  'log-306-trous-v006-9': [
    'Les parois d’une ___ empêchent les copeaux en vrac de tomber.',
    'Une ___ a un plateau plat. Il est possible de le laver si le modèle le permet.',
  ],
  'log-306-verification-acquis-v008-1': [
    'Une box à claire-voie et un cadre grillagé sur palette ont des usages différents.',
    'Expliquez pourquoi la box à claire-voie convient au transport des pommes.',
    'Indiquez à quoi sert le cadre grillagé.',
  ],
  'log-306-verification-acquis-v008-2': [
    'Vous devez distinguer une palette INKA emboîtable et une Pal-Box sur plots.',
    'À quels signes reconnaissez-vous chacun de ces supports ?',
  ],
  'log-306-verification-acquis-v008-3': [
    'Le Varitainer est un exemple de palette-réservoir.',
    'À quoi sert son robinet ? Quels points vérifiez-vous avant de choisir une cuve ?',
  ],
  'log-306-verification-fiche-1': [
    'Au dépôt, les marchandises sont placées sur un support de charge.',
    'À quoi sert ce support ?',
  ],
  'log-306-verification-fiche-2': [
    'Vous allez échanger des supports.',
    'Pourquoi vérifier leur état avant l’échange ?',
  ],
  'log-306-verification-fiche-3': [
    'Les palettes peuvent appartenir à un circuit fermé ou faire partie d’un échange ouvert.',
    'Expliquez la différence entre ces deux systèmes.',
  ],
  'log-306-verification-fiche-4': [
    'La fiche d’une palette indique sa tare.',
    'Que signifie cette information ?',
  ],
  'log-306-verification-fiche-5': [
    'Vous tenez un compte de palettes.',
    'Indiquez deux informations à y enregistrer.',
  ],
  'log-306-verification-fiche-6': [
    'Vous devez connaître la charge admissible d’un support précis.',
    'Quel document consultez-vous pour la vérifier ?',
  ],
  'log-306-verification-v004-01': [
    'Vous voulez ranger un support vide dans un emplacement.',
    'Quelles dimensions comparez-vous avant de le mettre en place ?',
  ],
  'log-306-verification-v004-02': [
    'Vous vérifiez le marquage et l’état d’une palette avant de l’échanger.',
    'Pourquoi ces deux contrôles sont-ils nécessaires ?',
  ],
  'log-306-verification-v004-03': [
    'Il reste des palettes à rendre. Vous établissez un bon de palettes.',
    'Quelle information principale devez-vous y inscrire ?',
  ],
  'log-306-verification-v004-04': [
    'Une palette CHEP et une palette EUR d’un pool ouvert suivent des circuits différents.',
    'Expliquez comment vous distinguez les deux circuits.',
  ],
  'log-306-verification-v004-05': [
    'Des cadres et des couvercles sont livrés avec les palettes.',
    'Quel contrôle ajoutez-vous pour ces accessoires ?',
  ],
  'log-307-maths-acquis-v008-1': [
    'Vous contrôlez 36 colis. Parmi eux, 6 colis sont signalés par un indicateur de choc.',
    'Dans ce groupe, 2 colis présentent un dommage confirmé.',
    'Quel pourcentage des colis signalés est endommagé ? Arrondissez au pourcent.',
  ],
  'log-307-maths-fiche-1': [
    'Vous contrôlez 64 colis. Sept présentent un dommage visible.',
    'Combien de colis semblent intacts au premier contrôle ?',
  ],
  'log-307-maths-fiche-2': [
    'Une livraison contient 14 cartons de 12 articles. On place 19 articles en contrôle.',
    'Combien d’articles ne sont pas concernés par ce contrôle ?',
  ],
  'log-307-maths-fiche-3': [
    'Vous examinez 150 dossiers. Pour 12, vous devez faire une réserve.',
    'Calculez le pourcentage de dossiers avec une réserve.',
  ],
  'log-307-maths-fiche-4': [
    'Vous traitez quatre dossiers. Ils demandent 2, 3, 5 et 6 jours.',
    'Calculez la durée moyenne de traitement d’un dossier.',
  ],
  'log-307-maths-fiche-5': [
    'Le taux de dossiers avec dommage passe de 4,0 % à 2,5 %.',
    'Calculez la baisse en points de pourcentage.',
    'Calculez aussi la baisse en pourcentage par rapport au taux de départ.',
  ],
  'log-307-maths-fiche-6': [
    'La zone A traite 60 colis et relève 6 dommages. La zone B traite 140 colis et relève 7 dommages.',
    'Calculez le taux de dommages pour les deux zones ensemble.',
  ],
  'log-307-maths-v004-01': [
    'Un fournisseur effectue 160 livraisons. Il y a 7 livraisons en retard et 5 avec une erreur de référence.',
    'Deux livraisons ont les deux problèmes.',
    'Quel pourcentage des livraisons présente au moins un problème ?',
  ],
  'log-307-maths-v004-02': [
    'Vous attendiez cinq livraisons avant 10 h.',
    'Elles arrivent à 9 h 45, 9 h 50, 10 h 05, 10 h 12 et 10 h 20.',
    'Pour les seules livraisons en retard, calculez le retard moyen.',
  ],
  'log-307-maths-v004-03': [
    'Pour ce lot, la température limite est de 8 °C.',
    'L’enregistreur relève 7,6 °C, puis 8,2 °C, 8,9 °C et 7,4 °C.',
    'Combien de relevés dépassent la limite ? Quel est le plus grand dépassement ?',
  ],
  'log-307-maths-v004-04': [
    'Pour la référence A, le bulletin indique 8 cartons de 12 pièces.',
    'Sept cartons contiennent 12 pièces chacun. Le dernier en contient 9.',
    'Quel écart notez-vous dans le constat ?',
  ],
  'log-307-maths-v004-05': [
    'Vous relevez 5 cartons écrasés de 6 pièces et 2 autres cartons mouillés de 8 pièces.',
    'Toutes leurs pièces restent en attente. Un carton n’est compté que dans un groupe.',
    'Combien de pièces notez-vous dans le protocole ?',
  ],
  'log-307-maths-v004-06': [
    'L’accord accepte au maximum 1,8 % de livraisons avec une erreur.',
    'Sur 430 livraisons, vous en comptez 9 avec une erreur.',
    'Combien de livraisons avec erreur peut-on accepter au maximum ?',
    'De combien de livraisons dépassez-vous ce maximum ?',
  ],
  'log-307-processus-dommage-v017': [
    'Vous recevez une caisse écrasée par camion.',
    'Complétez les étapes du schéma de traitement du dommage.',
  ],
  'log-307-situation-acquis-v008-1': [
    'Vous recevez une référence proche de celle commandée. La livraison est bien destinée à votre site.',
    'Comment évitez-vous que les préparateurs voient cet article comme disponible ?',
  ],
  'log-307-situation-fiche-1': [
    'Avant d’ouvrir un carton, vous voyez qu’il est déchiré.',
    'Quelle information notez-vous dans le constat ?',
  ],
  'log-307-situation-fiche-2': [
    'Le fournisseur dit que le dommage est arrivé dans votre dépôt. Vous ne connaissez pas sa cause.',
    'Quelles informations pouvez-vous transmettre ?',
  ],
  'log-307-situation-fiche-3': [
    'Vous recevez un produit fragile. Le transporteur repart.',
    'Que faites-vous du dossier de réception pour conserver les éléments constatés ?',
  ],
  'log-307-situation-fiche-4': [
    'Vous constatez plusieurs fois des écarts avec le même type d’emballage.',
    'Quel suivi proposez-vous ?',
  ],
  'log-307-situation-v004-01': [
    'À l’arrivée, vous voyez qu’un coin de la palette est mouillé.',
    'Quelles preuves ou informations relevez-vous avant de décider du sort du lot ?',
  ],
  'log-307-situation-v004-02': [
    'Vous mesurez une température dans la plage autorisée.',
    'L’enregistreur montre pourtant un dépassement plus tôt.',
    'Comment traitez-vous cette livraison ?',
  ],
  'log-307-situation-v004-03': [
    'Vous découvrez un dommage après le départ du transporteur.',
    'Quelles mesures prenez-vous à partir de ce constat ?',
  ],
  'log-307-situation-v004-04': [
    'Vous observez plus d’erreurs dans les livraisons d’un fournisseur.',
    'Quelles données rassemblez-vous avant de discuter d’une amélioration ?',
  ],
  'log-307-verification-acquis-v008-1': [
    'Vous voyez qu’un carton est déchiré.',
    'Pourquoi noter séparément l’état du carton et l’état des articles à l’intérieur ?',
  ],
  'log-307-verification-fiche-1': [
    'Un contrôle peut révéler un article manquant ou un dommage apparent.',
    'Expliquez la différence entre les deux.',
  ],
  'log-307-verification-fiche-2': [
    'Vous prenez une photo lors d’un constat.',
    'Qu’est-ce que cette photo permet de prouver ?',
  ],
  'log-307-verification-fiche-3': [
    'Vous disposez d’une mesure de température et de l’historique des températures.',
    'Pourquoi faut-il distinguer ces deux informations ?',
  ],
  'log-307-verification-fiche-4': [
    'Vous remarquez qu’un indicateur de choc a changé.',
    'Quels contrôles ou actions faites-vous ensuite ?',
  ],
  'log-307-verification-fiche-5': [
    'Vous observez le suremballage, la couche qui regroupe ou protège les produits.',
    'Que pouvez-vous savoir sur l’état de la marchandise à partir de cet élément ?',
  ],
  'log-307-verification-fiche-6': [
    'Vous relevez les marques et les références des colis pendant le contrôle.',
    'Pourquoi les notez-vous ?',
  ],
  'log-307-verification-v004-01': [
    'L’étiquette visible indique un autre destinataire.',
    'À quelle étape du contrôle pouvez-vous repérer cette erreur ?',
  ],
  'log-307-verification-v004-02': [
    'Une même livraison présente deux erreurs.',
    'Pourquoi la comptez-vous une seule fois pour calculer le taux de livraisons avec erreur ?',
  ],
  'log-307-verification-v004-03': [
    'L’indicateur de choc d’un colis s’est déclenché.',
    'Quelle conclusion pouvez-vous tirer de ce seul signal ?',
  ],
  'log-307-verification-v004-04': [
    'Vous utilisez un relevé infrarouge et un enregistreur de température.',
    'Quelle information chacun apporte-t-il au dossier de dommage ?',
  ],
  'log-307-verification-v004-05': [
    'Vous devez remplir un protocole de dégâts.',
    'Citez trois informations utiles à y noter.',
  ],
  'log-308-associations-v013': [
    'Pour chaque notion, repérez ce que la balance mesure dans l’exemple.',
    'Reliez la notion à la bonne mesure.',
  ],
  'log-308-maths-acquis-v008-1': [
    'Quatre récipients jaugés contiennent 0,75 L chacun.',
    'Il faut 2 400 mL pour le contrôle.',
    'De combien de millilitres la quantité préparée dépasse-t-elle le volume demandé ?',
  ],
  'log-308-maths-origine-1': [
    'La palette compte quatre couches. Chaque couche a six cartons. Chaque carton contient douze pièces.',
    'Combien de pièces y a-t-il sur toute la palette ?',
  ],
  'log-308-maths-source-1': [
    'Vous recevez six fûts. Chaque fût contient 158,8 L d’huile.',
    'Dans l’exercice, vous prélevez 0,1 % de l’huile de chaque fût.',
    'Pour chaque fût, vous avez une bouteille de 250 mL et une étiquette.',
    'Vérifiez que la bouteille est assez grande. Calculez le nombre de bouteilles et d’étiquettes nécessaires.',
  ],
  'log-308-maths-source-2': [
    'Dix boulons de référence pèsent 136,16 g.',
    'Le lot pèse 6,5 kg avec son emballage. L’emballage pèse 700 g.',
    'Estimez combien de boulons contient le lot. Arrondissez à l’unité la plus proche.',
  ],
  'log-308-maths-source-3': [
    'Le bulletin annonce des écrans de 22, 24 et 15 pouces.',
    'Dans le même ordre, les mesures donnent des diagonales de 55,88 cm, 60,96 cm et 38,10 cm.',
    'Utilisez 1 pouce = 2,54 cm pour comparer les mesures au bulletin.',
  ],
  'log-308-maths-source-4': [
    'L’envoi pèse 7 600 kg avec l’emballage. C’est sa masse brute.',
    'L’emballage représente 7 % de cette masse.',
    'Calculez la masse de l’emballage, appelée tare, puis la masse nette.',
  ],
  'log-308-maths-v004-01': [
    'Le document annonce une longueur de 3 pieds. La mesure donne 0,91 m.',
    'Convertissez la longueur annoncée en mètres avec 1 pied = 0,3048 m.',
    'Calculez ensuite l’écart en millimètres.',
  ],
  'log-308-maths-v004-02': [
    'Le scanner mesure un carton rectangulaire de 50 × 40 × 30 cm.',
    'Calculez le volume extérieur du carton en litres.',
    'Utilisez 1 L = 1 000 cm³.',
  ],
  'log-308-maths-v004-03': [
    'La fiche annonce 125 kg de contenu.',
    'Vous pesez le contenu avec le contenant et obtenez 143 kg. Le contenant vide pèse 22 kg.',
    'Calculez la masse nette et l’écart avec la masse annoncée.',
  ],
  'log-308-maths-v004-04': [
    'Vingt pièces de référence identiques pèsent 160 g.',
    'Les pièces du lot pèsent 1 248 g sans emballage.',
    'Estimez leur nombre avant le comptage de contrôle.',
  ],
  'log-308-maths-v004-05': [
    'La masse de référence est de 1 000 g. La balance affiche 997 g.',
    'Pour calculer l’erreur, retirez la valeur de référence de la valeur affichée.',
    'L’erreur maximale admise est de 2 g. Vérifiez si la mesure respecte cette limite.',
  ],
  'log-308-maths-v004-06': [
    'La balance affiche 2,85 kg pour les pièces et leur emballage. L’emballage seul pèse 150 g.',
    'Vingt pièces de référence pèsent 225 g. Le bulletin annonce 244 pièces.',
    'Estimez l’écart avec le bulletin avant le comptage manuel.',
  ],
  'log-308-maths-v005-instruments-1': [
    'Vous vérifiez une cote en millimètres. La dimension cible est de 45 mm.',
    'La tolérance est de ± 0,25 mm.',
    'Donnez la plus petite et la plus grande mesure acceptées.',
  ],
  'log-308-maths-v005-instruments-2': [
    'Vous mesurez 44,68 mm. La cible est de 45 mm.',
    'Calculez mesure moins cible. Gardez le signe du résultat.',
  ],
  'log-308-maths-v005-instruments-3': [
    'Le plan accepte les mesures de 44,75 à 45,25 mm. Ces deux limites sont acceptées.',
    'Vous relevez 44,68, 45,19 et 45,25 mm.',
    'Combien de relevés ne sont pas dans l’intervalle ?',
  ],
  'log-308-maths-v005-instruments-4': [
    'Vous mesurez deux fois le même format. Vous relevez 45,19 mm et 45,25 mm.',
    'Calculez l’écart sans signe. Donnez le résultat en centimètres, au millième près.',
  ],
  'log-308-situation-acquis-v008-1': [
    'Vous contrôlez une pièce longue. Le crochet de votre mètre est tordu.',
    'Quelle mesure pouvez-vous transmettre au contrôle qualité ?',
  ],
  'log-308-situation-origine-1': [
    'La palette est prévue pour quatre couches de huit cartons. Dans une couche ouverte, trois cartons ont été retirés.',
    'Calculez combien de cartons vous recevez. Expliquez ce que vous notez sur le bon.',
  ],
  'log-308-situation-origine-2': [
    'Vous utilisez une balance au comptoir. Son marquage de vérification est abîmé.',
    'Quelle mesure prenez-vous ? Quelles informations notez-vous ?',
  ],
  'log-308-situation-source-1': [
    'Vous devez mesurer le diamètre d’une vis, compter des sachets et relever le volume d’eau dans un petit récipient.',
    'Choisissez un instrument adapté à chaque tâche.',
  ],
  'log-308-situation-source-2': [
    'Le plan demande un diamètre de 8,00 mm. La tolérance est de ±0,05 mm.',
    'Vous mesurez 8,07 mm.',
    'Calculez les limites acceptées. Expliquez ensuite quelle décision prendre.',
  ],
  'log-308-situation-source-3': [
    'Vous comptez des vis identiques avec une balance compteuse.',
    'Expliquez comment préparer la balance et choisir l’échantillon de référence.',
    'Indiquez aussi comment vérifier le résultat.',
  ],
  'log-308-situation-source-4': [
    'Le fût est cylindrique. Son rayon intérieur est le même à toutes les hauteurs.',
    'Le liquide atteint les deux tiers de la hauteur utile.',
    'Expliquez comment déterminer la quantité qui manque pour remplir le fût.',
  ],
  'log-308-situation-v004-01': [
    'Vous recevez deux modèles de vis mélangés. Les deux modèles ont des masses différentes.',
    'Comment contrôlez-vous les quantités ?',
  ],
  'log-308-situation-v004-02': [
    'La fiche indique la masse nette. La pesée du lot comprend aussi l’emballage.',
    'Que vérifiez-vous avant de signaler un écart ?',
  ],
  'log-308-situation-v004-03': [
    'La mesure obtenue est proche de la limite. Le ruban utilisé manque de précision.',
    'Que faites-vous avant de valider la mesure ?',
  ],
  'log-308-situation-v004-04': [
    'Vous utilisez une balance pour une transaction. Le contrôle réalisé avec une masse de référence donne un résultat douteux.',
    'Quelles mesures prenez-vous pour cette réception ?',
  ],
  'log-308-tableaux-groupes-v007': [
    'Calculez le nombre de pièces de chaque groupe et inscrivez-le dans le tableau.',
    'Quel est le nombre total de pièces ?',
  ],
  'log-308-tableaux-longueurs-v007': [
    'Calculez les écarts en mm et notez-les dans le tableau. Faites mesure moins cible.',
    'Quelle pièce est la plus courte par rapport à la dimension attendue ?',
  ],
  'log-308-tableaux-reception-v007': [
    'Complétez le tableau. Pour chaque écart, faites quantité reçue moins quantité prévue.',
    'Quel est l’écart pour toute la livraison ?',
  ],
  'log-308-tableaux-tare-v007': [
    'Complétez les masses en kg dans le tableau.',
    'Quelle est la masse nette totale que vous avez reçue ?',
  ],
  'log-308-trous-v006-10': [
    'La masse ___ inclut la marchandise et son emballage.',
    'Pour calculer la masse ___, soustrayez la ___.',
  ],
  'log-308-trous-v006-11': [
    'Pour estimer le nombre de pièces par pesage, divisez la masse nette du lot par la masse ___ d’une pièce.',
    'Notez ensuite le ___ du contrôle.',
  ],
  'log-308-trous-v006-12': [
    'Vous mesurez la dimension d’une pièce avec le ___.',
    'Vous comparez le résultat aux limites de la ___.',
  ],
  'log-308-verification-acquis-v008-1': [
    'Vous devez peser une palette complète et un petit échantillon.',
    'Pourquoi ces deux tâches peuvent-elles nécessiter deux balances différentes ?',
  ],
  'log-308-verification-origine-1': [
    'Vous préparez une pesée avec un contenant.',
    'Expliquez la différence entre mettre la balance à zéro et la tarer avec le contenant vide.',
  ],
  'log-308-verification-origine-2': [
    'Vous faites l’étalonnage d’une balance.',
    'Quelle information obtenez-vous grâce à cette opération ?',
  ],
  'log-308-verification-source-1': [
    'Donnez le volume approximatif du gallon américain puis celui du gallon impérial.',
    'Citez un produit qui peut se mesurer avec cette unité de volume.',
  ],
  'log-308-verification-source-2': [
    'Un camion transporte de la marchandise.',
    'Expliquez comment utiliser un pont-bascule pour trouver la masse de la marchandise seule.',
  ],
  'log-308-verification-source-3': [
    'Vous utilisez une balance à bras égaux pour peser une pièce.',
    'Expliquez comment trouver sa masse avec cette balance.',
  ],
  'log-308-verification-source-4': [
    'Certaines mesures doivent respecter les règles de la métrologie légale.',
    'Citez deux situations dans lesquelles ces règles peuvent s’appliquer.',
  ],
  'log-308-verification-source-5': [
    'Vous avez un pied à coulisse avec ses accessoires habituels.',
    'Quels types de dimensions pouvez-vous mesurer avec cet outil ?',
  ],
  'log-308-verification-v004-01': [
    'Le document et la mesure expriment une même dimension dans des unités différentes.',
    'Pourquoi les convertir avant de les comparer ?',
  ],
  'log-308-verification-v004-02': [
    'Vous voulez estimer le nombre de pièces par pesage.',
    'Quelle donnée devez-vous déterminer avant ce comptage ?',
  ],
  'log-308-verification-v004-03': [
    'Vous comparez le volume mesuré à l’extérieur d’un carton et celui de son contenu.',
    'Expliquez ce qui distingue ces deux volumes.',
  ],
  'log-308-verification-v004-04': [
    'Vous retirez la tare de la masse brute.',
    'Quel type de masse obtenez-vous ?',
  ],
  'log-308-verification-v004-05': [
    'Vous contrôlez une balance à l’aide d’une masse de référence.',
    'Expliquez à quoi sert cette masse pendant le contrôle.',
  ],
  'log-309-decision-controle-serie-v019': [
    'Vous trouvez un emballage ouvert dans un lot.',
    'Le client demande que tous les emballages soient fermés.',
    'Décidez comment vérifier le lot et comment garder une trace du contrôle.',
  ],
  'log-309-maths-acquis-v008-1': [
    'Vous prélevez 3 pièces dans chacun des 5 colis.',
    'Deux pièces de l’échantillon sont hors tolérance.',
    'Combien de mesures sont conformes ?',
  ],
  'log-309-maths-fiche-1': [
    'Vous contrôlez 45 pièces. Quatre ne respectent pas les critères.',
    'Combien de pièces sont conformes ?',
  ],
  'log-309-maths-fiche-2': [
    'Vous mesurez un diamètre de 24,8 mm. La référence est de 25,0 mm.',
    'Calculez la différence entre les deux mesures sans signe.',
  ],
  'log-309-maths-fiche-3': [
    'La fiche donne une dimension de 80 ± 2 mm.',
    'Donnez la plus petite et la plus grande dimension acceptées.',
  ],
  'log-309-maths-fiche-4': [
    'Il faut 75 secondes pour contrôler chaque pièce. Vous contrôlez huit pièces.',
    'Donnez la durée totale en minutes.',
  ],
  'log-309-maths-fiche-5': [
    'Vous contrôlez un échantillon de 180 unités. Neuf présentent un écart.',
    'Quel pourcentage des unités de cet échantillon présente un écart ?',
  ],
  'log-309-maths-fiche-6': [
    'Le premier lot présente 12 écarts sur 300 unités. Le second présente 8 écarts sur 100 unités.',
    'Calculez le pourcentage d’unités avec un écart pour les deux lots réunis.',
  ],
  'log-309-maths-v004-01': [
    'Le diamètre demandé est de 48,00 ± 0,25 mm. Les deux limites sont acceptées.',
    'Vous mesurez 47,70 mm, 47,75 mm, 48,26 mm et 48,10 mm.',
    'Donnez les limites, puis indiquez les mesures qui sont conformes.',
  ],
  'log-309-maths-v004-02': [
    'Il faut 22 s pour contrôler une pièce.',
    'Le contrôle complet porte sur 140 pièces. Le contrôle par échantillonnage porte sur 20 pièces.',
    'Les autres tâches prennent le même temps. Calculez l’écart entre les deux durées.',
  ],
  'log-309-maths-v004-03': [
    'Dans cet exercice, un échantillon de 32 pièces peut contenir au maximum deux pièces non conformes pour continuer le traitement.',
    'Vous trouvez 3 pièces non conformes.',
    'De combien de pièces dépassez-vous la limite ?',
  ],
  'log-309-maths-v004-04': [
    'Le stock AQ contient 120 pièces. Après décision, 96 pièces sont libérées et 18 pièces passent en stock bloqué.',
    'Combien de pièces restent en attente dans le stock AQ ?',
  ],
  'log-309-maths-v004-05': [
    'Dans ce test fictif, le volet doit se fermer complètement en 20 s au maximum à chacun des trois essais.',
    'Les durées sont de 17, 23 et 19 s.',
    'Quel essai dépasse la limite ? De combien de secondes ?',
  ],
  'log-309-maths-v004-06': [
    'Dans ce plan fictif, vous contrôlez un deuxième échantillon si le premier contient exactement une pièce non conforme.',
    'Vous trouvez une pièce non conforme sur 20, puis deux sur 30.',
    'Pour les deux échantillons ensemble, la limite est de deux pièces non conformes.',
    'Quel résultat annoncez-vous ?',
  ],
  'log-309-maths-v005-tolerance-1': [
    'Vous contrôlez une dimension cible de 72 mm. La tolérance est de ± 0,3 mm.',
    'Donnez la plus petite et la plus grande mesure acceptées.',
  ],
  'log-309-maths-v005-tolerance-2': [
    'Vous mesurez 71,65 mm. La dimension cible est de 72 mm.',
    'Calculez mesure moins cible et gardez le signe.',
  ],
  'log-309-maths-v005-tolerance-3': [
    'Le plan accepte les valeurs de 71,7 à 72,3 mm. Les deux limites sont acceptées.',
    'Vous relevez 71,65, 72,3 et 72,2 mm.',
    'Combien de mesures ne respectent pas l’intervalle ?',
  ],
  'log-309-maths-v005-tolerance-4': [
    'Pour une même dimension, vous obtenez 72,3 et 72,2 mm.',
    'Calculez la différence sans signe.',
    'Donnez le résultat en centimètres, au millième près.',
  ],
  'log-309-maths-v005-tolerance-5': [
    'La référence est de 72 mm. Vous mesurez 71,65 mm.',
    'L’écart maximal accepté est de 0,3 mm.',
    'Calculez la différence sans signe et vérifiez si la mesure est acceptée.',
  ],
  'log-309-situation-acquis-v008-1': [
    'Les acheteurs connaissent une exigence de taille. L’équipe ne la voit pas sur sa fiche de contrôle.',
    'Que corrigez-vous avant de traiter les prochains lots ?',
  ],
  'log-309-situation-fiche-1': [
    'La mesure d’une pièce est exactement sur la limite annoncée.',
    'Comment décidez-vous si elle est conforme ?',
  ],
  'log-309-situation-fiche-2': [
    'Vous recevez un lot sans un document demandé dans le plan de contrôle.',
    'Quelles mesures prenez-vous pour ce lot ?',
  ],
  'log-309-situation-fiche-3': [
    'L’équipe a pris toutes les pièces à contrôler dans le premier carton ouvert.',
    'Pourquoi faut-il noter la façon dont l’échantillon a été prélevé ?',
  ],
  'log-309-situation-fiche-4': [
    'Deux mesures de la même pièce donnent des résultats différents.',
    'Quels éléments vérifiez-vous avant de retenir un résultat ?',
  ],
  'log-309-situation-v004-01': [
    'Le résultat est proche de la limite. L’instrument manque de précision.',
    'Que faites-vous avant de valider ou de refuser la pièce ?',
  ],
  'log-309-situation-v004-02': [
    'Le lot paraît en bon état. Le test de fonctionnement révèle un problème sur une partie du lot.',
    'Que faites-vous après ce résultat ?',
  ],
  'log-309-situation-v004-03': [
    'Un collègue veut libérer le lot. Il a seulement vérifié les pièces les plus faciles à prendre.',
    'Que vérifiez-vous avant d’accepter son contrôle ?',
  ],
  'log-309-situation-v004-04': [
    'Deux équipes obtiennent des résultats différents sur le même lot.',
    'Comment faites-vous pour que leurs résultats soient comparables ?',
  ],
  'log-309-verification-acquis-v008-1': [
    'L’entreprise applique une assurance qualité. Elle contrôle aussi les produits à la réception.',
    'Pourquoi le contrôle de réception ne suffit-il pas à assurer la qualité ?',
  ],
  'log-309-verification-fiche-1': [
    'Le contrôle d’entrée et l’assurance qualité ont des rôles différents.',
    'Expliquez le rôle de chacun.',
  ],
  'log-309-verification-fiche-2': [
    'Un plan de contrôle peut demander un critère mesurable.',
    'Expliquez ce que signifie « mesurable » dans ce contrôle.',
  ],
  'log-309-verification-fiche-3': [
    'L’équipe contrôle une partie du lot, appelée échantillon.',
    'Pourquoi définir cet échantillon avant de commencer ?',
  ],
  'log-309-verification-fiche-4': [
    'Vous relevez une mesure pendant le contrôle.',
    'Quelles informations devez-vous noter avec le résultat ?',
  ],
  'log-309-verification-fiche-5': [
    'Le fournisseur possède une certification.',
    'Cette certification suffit-elle pour supprimer le contrôle prévu ? Expliquez.',
  ],
  'log-309-verification-fiche-6': ['Expliquez la différence entre un stock bloqué et un stock libéré.'],
  'log-309-verification-v004-01': [
    'Le plan donne une dimension de référence et une tolérance.',
    'Que représente cette tolérance ?',
  ],
  'log-309-verification-v004-02': [
    'Un lot attend une décision dans le stock AQ, le stock d’assurance qualité.',
    'Pourquoi ne peut-on pas encore l’utiliser comme stock disponible ?',
  ],
  'log-309-verification-v004-03': [
    'Vous pouvez faire un contrôle intégral ou un contrôle par échantillonnage.',
    'Expliquez combien de produits vous contrôlez dans chaque cas.',
  ],
  'log-309-verification-v004-04': [
    'Vous mesurez le diamètre extérieur d’une pièce.',
    'Quel instrument du cours convient pour une mesure précise ?',
  ],
  'log-309-verification-v004-05': [
    'Vous testez si un produit fonctionne.',
    'Quelles informations doit donner le résultat de ce contrôle ?',
  ],
  'log-310-maths-acquis-v008-1': [
    'La fiche de stock compte les articles en pièces.',
    'Vous rangez 4 cartons de 18 pièces et 2 cartons de 12 pièces.',
    'Quel nombre de pièces enregistrez-vous ?',
  ],
  'log-310-maths-fiche-1': [
    'Vous recevez huit cartons. Chaque carton contient 15 pièces.',
    'Calculez le nombre de pièces à enregistrer.',
  ],
  'log-310-maths-fiche-2': [
    'Vous avez 74 pièces et des boîtes de six pièces.',
    'Combien de boîtes pouvez-vous remplir ? Combien de pièces restent sans boîte pleine ?',
  ],
  'log-310-maths-fiche-3': [
    'La zone A peut recevoir 24 unités. Elle en contient déjà 19.',
    'Combien d’unités pouvez-vous encore y ranger ?',
  ],
  'log-310-maths-fiche-4': [
    'Vous préparez quatre lots.',
    'Chaque lot reçoit une étiquette principale et deux étiquettes de suivi.',
    'Combien d’étiquettes préparez-vous en tout ?',
  ],
  'log-310-maths-fiche-5': [
    'Le lot contient 180 pièces. Il y a 15 pièces réservées, et 20 autres pièces sont en contrôle.',
    'Combien de pièces sont disponibles ?',
  ],
  'log-310-maths-fiche-6': [
    'Un carton contient 24 pièces. Vous recevez dix cartons répartis en deux lots.',
    'Un lot contient six cartons et l’autre quatre cartons.',
    'Combien de pièces enregistrez-vous pour chacun des deux lots ?',
  ],
  'log-310-maths-v004-01': [
    'Vous utilisez des boîtes de 8 pièces.',
    'Le lot A contient 67 pièces. Le lot B contient 54 pièces. Ne mélangez pas les deux lots.',
    'Pour chaque lot, calculez le nombre de boîtes pleines et le nombre de pièces restantes.',
  ],
  'log-310-maths-v004-02': [
    'Le journal indique 38 lectures d’étiquette. Quatre de ces lectures répètent la lecture d’une unité déjà lue.',
    'Combien d’unités différentes devez-vous enregistrer en stock ?',
  ],
  'log-310-maths-v004-03': [
    'La fiche se termine à 136 pièces. Elle indique une entrée de 42 pièces et une sortie de 17 pièces.',
    'Il n’y a eu aucun autre mouvement. Quel était le nombre de pièces au début ?',
  ],
  'log-310-maths-v004-04': [
    'Vous avez 6 caisses et 9 pièces en vrac. Une caisse contient 24 pièces.',
    'La fiche enregistre le stock en pièces.',
    'Après la sortie de 2 caisses, quel nombre de pièces reste dans la fiche ?',
  ],
  'log-310-maths-v004-05': [
    'Le lot pesait 18 kg. Après l’ajout du suremballage, il pèse 21 kg.',
    'La ligne de stockage accepte au maximum 20 kg par unité.',
    'Quel est l’écart entre la masse du lot reconditionné et la limite ?',
  ],
  'log-310-maths-v004-06': [
    'La fiche commence à 210 pièces.',
    'Une seule entrée de 36 pièces a eu lieu, mais elle a été enregistrée deux fois. La sortie de 48 pièces est correcte.',
    'Donnez le solde affiché. Puis donnez le solde après la correction.',
  ],
  'log-310-situation-acquis-v008-1': [
    'Le lot est conforme et il a été enregistré.',
    'L’étiquette du bac indique seulement l’ancien emplacement.',
    'Que vérifiez-vous et que préparez-vous avant de ranger le lot ?',
  ],
  'log-310-situation-fiche-1': [
    'La place prévue pour la palette dans le rayon est occupée.',
    'Comment vous organisez-vous avec l’équipe pour trouver une place et la confirmer ?',
  ],
  'log-310-situation-fiche-2': [
    'Vous reconditionnez deux lots qui se ressemblent.',
    'Quelles informations gardez-vous pour pouvoir encore les distinguer après le changement d’emballage ?',
  ],
  'log-310-situation-fiche-3': [
    'Vous comptez une quantité différente de celle indiquée sur l’étiquette.',
    'Quelles mesures prenez-vous ?',
  ],
  'log-310-situation-fiche-4': [
    'Un bac attend encore au contrôle. Vous connaissez déjà sa destination.',
    'Quels éléments enregistrez-vous dans le système ?',
  ],
  'log-310-situation-v004-01': [
    'Vous devez mettre deux lots en boîtes. Les numéros de lot sur leurs emballages sont illisibles.',
    'Quelle solution proposez-vous pour conserver l’identité de chaque lot ?',
  ],
  'log-310-situation-v004-02': [
    'Vous scannez une étiquette au moment du rangement. Le système ouvre la fiche d’un autre article.',
    'Que faites-vous avant de ranger ou de confirmer le scan ?',
  ],
  'log-310-situation-v004-03': [
    'Vous avez déplacé la marchandise. La fiche de stock indique encore l’ancienne place.',
    'Comment rétablissez-vous la trace de l’emplacement ?',
  ],
  'log-310-situation-v004-04': [
    'Vous recevez le même article dans deux conditionnements.',
    'Comment préparez-vous l’enregistrement des quantités pour éviter un solde faux ?',
  ],
  'log-310-verification-acquis-v008-1': [
    'Une fiche de stock a déjà enregistré plusieurs entrées et sorties.',
    'Quelles informations dans son en-tête permettent encore d’identifier le stock ?',
  ],
  'log-310-verification-fiche-1': [
    'Avant de ranger une marchandise, l’équipe peut changer son emballage.',
    'À quoi ce changement peut-il servir ?',
  ],
  'log-310-verification-fiche-2': [
    'Vous vous préparez à enregistrer une marchandise en stock.',
    'Quels champs vérifiez-vous avant la saisie ?',
  ],
  'log-310-verification-fiche-3': [
    'Vous remplacez une étiquette.',
    'Pourquoi faut-il reporter la référence du lot sur la nouvelle étiquette ?',
  ],
  'log-310-verification-fiche-4': [
    'Un article est en cours de contrôle.',
    'À partir de quand peut-on le considérer comme disponible ?',
  ],
  'log-310-verification-fiche-5': [
    'La livraison indique une unité de livraison. La fiche de stock prévoit une unité de base.',
    'Expliquez la différence entre les deux.',
  ],
  'log-310-verification-fiche-6': [
    'Vous avez déplacé un article.',
    'Pourquoi confirmer son nouvel emplacement dans le système ?',
  ],
  'log-310-verification-v004-01': [
    'Vous changez l’emballage d’une marchandise.',
    'Quelles données devez-vous reporter pour garder la trace de la marchandise ?',
  ],
  'log-310-verification-v004-02': [
    'Vous devez saisir une quantité reçue.',
    'Pourquoi vérifier d’abord l’unité de base utilisée dans la fiche de stock ?',
  ],
  'log-310-verification-v004-03': [
    'Un article passe d’un emplacement à un autre. Vous enregistrez correctement le transfert.',
    'Quel est l’effet sur les emplacements et sur la quantité totale ?',
  ],
  'log-310-verification-v004-04': [
    'Vous devez corriger un mouvement dans une fiche de stock.',
    'Quelles informations préparez-vous avant de faire la correction ?',
  ],
  'log-310-verification-v004-05': [
    'Avant la mise en stock, une unité peut être reconditionnée, c’est-à-dire placée dans un nouvel emballage.',
    'Citez deux raisons de le faire.',
  ],
  'log-311-maths-acquis-v008-1': [
    'Les demandes mensuelles de A sont de 43, 45, 42 et 46 unités.',
    'Celles de B sont de 6, 57, 4 et 31 unités.',
    'Pour chaque article, calculez l’étendue en retirant la plus petite valeur de la plus grande.',
    'Comparez ensuite la régularité des demandes.',
  ],
  'log-311-maths-fiche-1': [
    'L’équipe utilise 18 unités par jour. L’arrivée de la commande prend trois jours.',
    'Combien d’unités faut-il pour tenir pendant ce délai ?',
  ],
  'log-311-maths-fiche-2': [
    'Le stock contient 62 pièces. Le maximum que vous voulez atteindre est de 150 pièces.',
    'Il n’y a aucune autre entrée ni réservation. Combien de pièces devez-vous acheter ?',
  ],
  'log-311-maths-fiche-3': [
    'L’équipe a besoin de 84 pièces pour la semaine. Le fournisseur livre par lots de 21 pièces.',
    'Combien de lots couvrent le besoin de la semaine ?',
  ],
  'log-311-maths-fiche-4': [
    'Avant, le délai était de cinq jours. Il passe à huit jours.',
    'Vous utilisez 12 unités chaque jour.',
    'Combien d’unités en plus faut-il pendant ce délai plus long ?',
  ],
  'log-311-maths-fiche-5': [
    'La demande annuelle est de 1 200 pièces. Commander coûte 25 CHF par commande. Stocker une pièce pendant un an coûte 1,50 CHF.',
    'Utilisez cette formule pour calculer la quantité Q. Q = √(2 × demande annuelle × coût par commande ÷ coût annuel de stockage par unité).',
  ],
  'log-311-maths-fiche-6': [
    'Un article représente 7 500 CHF de consommation annuelle. La consommation annuelle totale vaut 30 000 CHF.',
    'Pour l’analyse ABC, calculez la part de cet article en pourcentage.',
  ],
  'log-311-maths-v004-01': [
    'Le délai avant disponibilité comprend 2 jours de préparation, 3 jours de transport et 1 jour de contrôle.',
    'L’atelier utilise 15 pièces par jour.',
    'Calculez le besoin total pendant ce délai.',
  ],
  'log-311-maths-v004-02': [
    'Le point de commande est de 70 pièces. Le lot à commander est toujours de 48 pièces.',
    'Aujourd’hui, le stock passe de 75 à 68 pièces. Selon le calendrier à rythme fixe, le prochain jour serait vendredi.',
    'Si vous appliquez le point de commande à quantité fixe, quand et combien commandez-vous ?',
  ],
  'log-311-maths-v004-03': [
    'Le premier fournisseur peut livrer 65 pièces à temps. Le second peut en livrer 45.',
    'Vous avez besoin de 130 pièces.',
    'Si vous utilisez les deux fournisseurs au maximum, combien de pièces manquent encore ?',
  ],
  'log-311-maths-v004-04': [
    'L’analyse ABC utilise la valeur annuelle consommée.',
    'L’article A représente 50 pièces à CHF 90. Le B représente 200 pièces à CHF 12. Le C représente 60 pièces à CHF 15.',
    'Calculez leurs valeurs annuelles. Classez les articles de la plus élevée à la plus faible.',
  ],
  'log-311-maths-v004-05': [
    'Pendant quatre semaines, les consommations de A sont de 20, 21, 19 et 20 pièces.',
    'Celles de B sont de 6, 34, 18 et 22 pièces.',
    'Pour chaque article, calculez la différence entre la plus grande et la plus petite consommation.',
    'Quel article est le plus régulier sur la période ?',
  ],
  'log-311-maths-v004-06': [
    'L’atelier utilise 2 400 pièces par an. Passer une commande coûte CHF 15.',
    'Chaque pièce coûte CHF 20. Le taux annuel de possession est de 16 % du prix.',
    'Calculez la quantité optimale Qopt avec la formule d’Andler.',
    'Calculez le nombre de commandes par an dans ce modèle.',
  ],
  'log-311-maths-v005-abc-1': [
    'La fiche indique un stock théorique de 142 pièces. Vous en comptez 131 sur place.',
    'Calculez la quantité comptée moins la quantité de la fiche. Gardez le signe.',
  ],
  'log-311-maths-v005-abc-2': [
    'Vous comptez 131 pièces d’une même référence. Chaque pièce vaut CHF 16,5.',
    'Quelle est la valeur totale à inscrire pour cette référence ?',
  ],
  'log-311-maths-v005-abc-3': [
    'La première référence compte 131 unités à CHF 16,5 l’unité.',
    'La deuxième compte 87 unités à CHF 19,2 l’unité.',
    'Calculez la valeur totale des deux références à la date de l’inventaire.',
  ],
  'log-311-maths-v005-abc-4': [
    'La fiche indique un stock théorique de 142 unités. Le stock physique contient 131 unités.',
    'Une unité vaut CHF 16,5.',
    'Quel effet la différence de quantité a-t-elle sur la valeur du stock ?',
  ],
  'log-311-maths-v005-andler-1': [
    'Pour cet exemple, le modèle d’Andler suppose des besoins et des coûts stables.',
    'Une unité coûte CHF 20. Son coût annuel de possession est de 15 % de son prix.',
    'Calculez le coût annuel de possession d’une unité.',
  ],
  'log-311-maths-v005-andler-2': [
    'Dans cet exemple d’Andler, la demande et les coûts sont stables.',
    'On utilise 2700 unités par an. Passer une commande coûte CHF 18.',
    'Garder une unité en stock pendant un an coûte CHF 3.',
    'Calculez la quantité d’Andler, arrondie au centième.',
  ],
  'log-311-maths-v005-andler-3': [
    'Dans le modèle d’Andler, la demande et les coûts sont stables.',
    'On commande par lots de 160 unités. La demande est de 2700 unités par an.',
    'Calculez le nombre théorique de commandes, au centième. Utilisez le prix par commande du dossier pour trouver le coût annuel des commandes.',
  ],
  'log-311-maths-v005-andler-4': [
    'Dans l’exemple d’Andler, le stock moyen vaut la moitié du lot. Le lot compte 160 unités.',
    'Le coût de possession est de CHF 3 par unité et par an.',
    'Calculez le coût annuel de possession du stock moyen.',
  ],
  'log-311-situation-acquis-v008-1': [
    'L’article représente une grande part de la valeur. Les quantités qui sortent varient beaucoup.',
    'L’acheteur souhaite le gérer comme un article régulier.',
    'Quelles analyses lui présentez-vous ?',
  ],
  'log-311-situation-fiche-1': [
    'Les clients demandent toujours autant de pièces, mais le fournisseur livre moins vite.',
    'Quels réglages de l’approvisionnement faut-il réévaluer ?',
  ],
  'log-311-situation-fiche-2': [
    'Vous passez à un approvisionnement en juste-à-temps. Il y a maintenant plus de livraisons.',
    'Quel effet vérifiez-vous après ce changement ?',
  ],
  'log-311-situation-fiche-3': [
    'Deux fournisseurs demandent le même prix. Leurs délais changent d’une livraison à l’autre.',
    'Quels éléments comparez-vous pour les départager ?',
  ],
  'log-311-situation-fiche-4': [
    'Un article représente une valeur élevée, mais sa demande varie.',
    'Comment interprétez-vous ces deux informations ensemble ?',
  ],
  'log-311-situation-v004-01': [
    'Un article coûte cher et sa consommation est régulière. Il est classé AX.',
    'Quel suivi proposez-vous pour cet article ?',
  ],
  'log-311-situation-v004-02': [
    'Le fournisseur livre des lots plus petits. Il livre deux fois plus souvent.',
    'Quels points de l’organisation faut-il revoir ?',
  ],
  'log-311-situation-v004-03': [
    'Les délais de livraison changent d’une fois à l’autre. La commande s’est déclenchée trop tard plusieurs fois.',
    'Quelles données vérifiez-vous pour analyser le réglage ?',
  ],
  'log-311-situation-v004-04': [
    'La quantité proposée par le modèle d’Andler est trop grande pour la place disponible.',
    'Comment préparez-vous le choix de la quantité à commander ?',
  ],
  'log-311-verification-acquis-v008-1': [
    'L’analyse XYZ classe un article X différemment d’un article Z.',
    'À quoi sert cette distinction pour gérer ces articles ?',
  ],
  'log-311-verification-fiche-1': [
    'On peut commander selon un rythme fixé ou selon le point de commande.',
    'Expliquez quand on commande dans chaque méthode.',
  ],
  'log-311-verification-fiche-2': [
    'L’équipe classe les articles avec l’analyse XYZ.',
    'Quelle information ce classement donne-t-il sur la demande ?',
  ],
  'log-311-verification-fiche-3': [
    'Une commande demande un certain délai pour arriver.',
    'Comment prévoyez-vous le stock nécessaire en fonction de la demande pendant ce délai ?',
  ],
  'log-311-verification-fiche-4': [
    'On cherche un lot économique pour fixer la quantité à commander.',
    'Quels coûts cherche-t-on à équilibrer ?',
  ],
  'log-311-verification-fiche-5': [
    'Votre équipe envisage le juste-à-temps.',
    'Citez un avantage de cette méthode et une limite.',
  ],
  'log-311-verification-fiche-6': [
    'Une entreprise peut acheter le même article auprès de plusieurs fournisseurs.',
    'Pourquoi choisir plusieurs sources d’approvisionnement ?',
  ],
  'log-311-verification-v004-01': [
    'Comparez une commande à date fixe et une commande au point de commande.',
    'Qu’est-ce qui déclenche l’achat pour chaque méthode ?',
  ],
  'log-311-verification-v004-02': [
    'Vous calculez une quantité avec la formule d’Andler.',
    'Quels coûts compare cette formule ? Dans quelles conditions le résultat est-il utile ?',
  ],
  'log-311-verification-v004-03': [
    'Avec l’analyse ABC, on classe les articles selon leur importance.',
    'Quel critère économique pouvez-vous utiliser pour les classer ?',
  ],
  'log-311-verification-v004-04': [
    'Un article reçoit la lettre X dans l’analyse XYZ.',
    'Qu’est-ce que cela indique sur ses sorties ?',
  ],
  'log-311-verification-v004-05': [
    'Le fournisseur livre plus souvent et chaque livraison est plus petite.',
    'Quel effet ce changement peut-il avoir sur le travail au quai ?',
  ],
  'log-312-maths-acquis-v008-1': [
    'Le lundi, 6 unités sortent et 12 entrent.',
    'Le mardi, 14 unités sortent. Parmi elles, 3 reviennent en stock avant la fermeture.',
    'Quel est le mouvement net du stock sur les deux jours ?',
  ],
  'log-312-maths-fiche-1': [
    'Il y a 220 pièces en stock physique.',
    'Parmi elles, 35 sont réservées. Un autre groupe de 25 pièces est sous contrôle.',
    'Calculez le nombre de pièces disponibles.',
  ],
  'log-312-maths-fiche-2': [
    'Vous utilisez 14 pièces par jour. Le délai dure cinq jours.',
    'Combien de pièces faut-il pour tenir pendant ce délai ?',
  ],
  'log-312-maths-fiche-3': [
    'Il faut 70 pièces pour couvrir le délai. Vous prévoyez aussi une réserve de 30 pièces.',
    'Calculez le point de commande.',
  ],
  'log-312-maths-fiche-4': [
    'Le stock contient 68 pièces. Vous allez en prélever 54.',
    'Combien de pièces resteront après la sortie ?',
  ],
  'log-312-maths-fiche-5': [
    'L’emplacement peut contenir 400 pièces. Il en contient 292.',
    'Calculez le pourcentage de place occupée et le nombre de pièces que vous pouvez encore ranger.',
  ],
  'log-312-maths-fiche-6': [
    'Le point de commande est de 120 pièces. Le délai est de quatre jours. Le stock de sécurité est de 32 pièces.',
    'Quelle consommation quotidienne sert à calculer ce point de commande ?',
  ],
  'log-312-maths-v004-01': [
    'Le stock physique contient 140 pièces. Parmi elles, 20 sont réservées, 10 attendent au contrôle AQ et 8 sont bloquées.',
    'Les trois groupes sont séparés. Six pièces passent du contrôle AQ au stock bloqué.',
    'Calculez le stock disponible avant et après ce transfert.',
  ],
  'log-312-maths-v004-02': [
    'Le site demande de prélever d’abord les articles autorisés dont la date limite est la plus proche.',
    'Le lot A contient 12 unités, avec une date au 4 juin. Le lot B contient 17 unités, avec une date au 9 juin.',
    'Vous êtes avant ces deux dates. Comment prélevez-vous 20 unités ?',
  ],
  'log-312-maths-v004-03': [
    'À la clôture, la fiche prévoit 124 pièces. Vous en comptez 117 pour la même référence et le même emplacement.',
    'Quel écart signalez-vous pour faire examiner la correction ?',
  ],
  'log-312-maths-v004-04': [
    'Le stock contient 144 pièces. Il n’y aura pas d’entrée avant le seuil de 96 pièces.',
    'Vous sortez 16 pièces chaque jour.',
    'Après combien de jours atteignez-vous le point de commande ?',
  ],
  'log-312-maths-v004-05': [
    'Pendant cinq jours, la demande saisonnière est de 46 pièces par jour.',
    'Le stock avait été prévu pour 30 pièces par jour.',
    'Combien de pièces devez-vous ajouter pour couvrir cette période ?',
  ],
  'log-312-maths-v004-06': [
    'Vous commandez quand le stock atteint 96 pièces. Le délai de réception est de quatre jours.',
    'Vous utilisez 16 pièces par jour. La réserve prévue est de 40 pièces.',
    'Combien de pièces resteront avant l’arrivée de la livraison ? La réserve prévue est-elle respectée ?',
  ],
  'log-312-maths-v005-cycle-1': [
    'Le suivi commence avec 174 pièces. Rien n’entre en stock et 12 pièces sortent par jour.',
    'Le point de commande est de 96 pièces.',
    'À la fin de quel jour le stock atteint-il ou passe-t-il sous ce point ?',
  ],
  'log-312-maths-v005-cycle-2': [
    'Vous commandez quand il reste 96 pièces.',
    'La livraison arrive après 5 jours. Le stock baisse de 12 pièces par jour pendant ce délai.',
    'Combien de pièces restent juste avant la livraison ?',
  ],
  'log-312-maths-v005-cycle-3': [
    'Juste avant la livraison, le stock contient 36 pièces. Vous en recevez 112.',
    'À combien de pièces le stock remonte-t-il ?',
  ],
  'log-312-maths-v005-cycle-4': [
    'La réserve de sécurité attendue est de 40 pièces. Juste avant la livraison, il y en a 36.',
    'Retirez la quantité attendue de la quantité relevée. Gardez le signe de l’écart.',
  ],
  'log-312-situation-acquis-v008-1': [
    'À la reprise du poste, vous lisez une sortie urgente. La quantité est indiquée, mais la date et la référence manquent.',
    'Comment vérifiez-vous et complétez-vous cette trace ?',
  ],
  'log-312-situation-fiche-1': [
    'Un lot récent a une date limite plus proche que l’ancien lot.',
    'Quelle règle peut donner la priorité au lot récent ?',
  ],
  'log-312-situation-fiche-2': [
    'Le stock disponible descend sous le seuil. Une livraison est prévue demain.',
    'Quelles informations vérifiez-vous avant de décider s’il faut commander ?',
  ],
  'log-312-situation-fiche-3': [
    'La fiche indique 40 pièces. Vous en comptez 36.',
    'Quelles vérifications faites-vous et que signalez-vous ?',
  ],
  'log-312-situation-fiche-4': [
    'Le système indique qu’un lot est disponible. Le contrôle du lot n’est pas terminé.',
    'Que faites-vous avant de permettre le prélèvement ?',
  ],
  'log-312-situation-v004-01': [
    'Le système affiche assez de pièces, mais une partie attend un contrôle d’assurance qualité (AQ).',
    'Comment déterminez-vous la quantité que vous pouvez annoncer ?',
  ],
  'log-312-situation-v004-02': [
    'La fiche enregistre deux fois la même sortie.',
    'Quel contrôle faites-vous ? Quelle trace gardez-vous pour la correction ?',
  ],
  'log-312-situation-v004-03': [
    'Vous recevez un lot dont la date limite est plus proche que celle du lot déjà rangé.',
    'Dans quel ordre organisez-vous le prélèvement ?',
  ],
  'log-312-situation-v004-04': [
    'Vous utilisez le stock plus vite que prévu. La livraison arrive en retard.',
    'Quelles informations devez-vous vérifier avant de prévenir la production ?',
  ],
  'log-312-verification-acquis-v008-1': [
    'Deux emballages ont la même forme, mais ils contiennent des quantités différentes.',
    'Pourquoi peuvent-ils avoir des références différentes ?',
  ],
  'log-312-verification-fiche-1': [
    'Vous lisez le stock physique et le stock disponible.',
    'À quoi correspond chaque quantité ?',
  ],
  'log-312-verification-fiche-2': [
    'Pour choisir le lot à sortir, un magasin suit la règle FEFO.',
    'Que signifie cette règle ?',
  ],
  'log-312-verification-fiche-3': [
    'Dans le modèle du cours, le point de commande comprend une réserve.',
    'Quel est le rôle de cette réserve ?',
  ],
  'log-312-verification-fiche-4': [
    'Une fiche de stock fixe un niveau maximal.',
    'À quoi sert ce stock maximal ?',
  ],
  'log-312-verification-fiche-5': [
    'La fiche affiche un stock négatif.',
    'Cette valeur correspond-elle à une quantité que vous pouvez compter en rayon ?',
  ],
  'log-312-verification-fiche-6': [
    'Vous enregistrez une quantité dans la fiche de stock.',
    'Pourquoi ajouter son unité, par exemple des pièces ou des cartons ?',
  ],
  'log-312-verification-v004-01': [
    'Le système indique le stock physique et le stock disponible.',
    'Expliquez ce que signifie chaque quantité.',
  ],
  'log-312-verification-v004-02': [
    'La fiche indique le stock de sécurité et le point de commande.',
    'Expliquez le rôle de ces deux valeurs.',
  ],
  'log-312-verification-v004-03': [
    'Une fiche de stock comporte des données stables et des données qui varient avec les mouvements.',
    'Donnez un exemple de donnée statique et un exemple de donnée dynamique.',
  ],
  'log-312-verification-v004-04': [
    'Un graphique montre le niveau de stock pendant les sorties et les réceptions.',
    'Que signifie une remontée rapide du niveau de stock ?',
  ],
  'log-312-verification-v004-05': [
    'Il y a assez de pièces en stock physique.',
    'Pourquoi faut-il tout de même suivre les numéros de lot et les dates ?',
  ],
}

export const procurementQuestionReview: LogistiquePromptReview = {
  'log-303-lire-bulletin-v012': [
    'Pour quel article le nombre annoncé et le nombre compté sont-ils les mêmes ?',
    'Combien de bacs B12 manque-t-il par rapport au bulletin ?',
    'Combien de bacs B12 avez-vous réellement comptés au quai ?',
  ],
  'log-309-decision-controle-serie-v019': [
    'Quelle méthode de contrôle choisissez-vous ? Expliquez pourquoi.',
    'Comment traitez-vous les emballages que vous trouvez ouverts ?',
    'Quelles informations écrivez-vous sur la fiche de contrôle ?',
  ],
}
