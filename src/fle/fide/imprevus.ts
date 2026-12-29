import type { Parcours } from './catalogue'

export type Twist = {
  label:string
  twistFor:'A'|'B'
  twist:string
  outcome:string
}

export const alternatives:Partial<Record<Parcours,[Twist,Twist]>> = {
  canari:[
    {
      label:'Le sac a été déplacé',twistFor:'B',
      twist:'Le sac rouge est maintenant dans la cuisine. Le canari est toujours sous la table, près du pied droit. Donnez ce nouveau repère à Ana.',
      outcome:'Le sac n’est plus ici. Regarde sous la table, près du pied droit. — Là, à droite ? Je le vois !',
    },
    {
      label:'Le canari se déplace',twistFor:'B',
      twist:'L’oiseau va derrière la chaise. Ana cherche encore sous la table. Faites-la arrêter et montrez-lui où regarder sans faire de bruit.',
      outcome:'Attends, il n’est plus sous la table. Regarde derrière la chaise. — Derrière la chaise ? Ah oui, merci !',
    },
  ],
  boulangerie:[
    {
      label:'Une heure mal entendue', twistFor:'A',
      twist:'Vous avez entendu huit heures. Dites cette heure à Idriss. Écoutez sa réponse et répétez le bon horaire.',
      outcome:'Non, à sept heures. — Ah, merci ! Mercredi à sept heures, à la porte.',
    },
    {
      label:'Visite reportée', twistFor:'B',
      twist:'Vous êtes absent ce mercredi. Proposez le mercredi suivant, à la même heure. Vérifiez que Nora est libre.',
      outcome:'Oui, je peux venir mercredi prochain à 7 h. Je vous attends à la porte.',
    },
  ],
  horlogere:[
    {
      label:'Bracelet cassé', twistFor:'A',
      twist:'Vous vérifiez la montre. Les aiguilles tournent bien. Seul le bracelet est cassé. Demandez la bonne adresse.',
      outcome:'Dans ce cas, allez chez Inès, la bijoutière, au 8, rue du Parc.',
    },
    {
      label:'Retour demain', twistFor:'B',
      twist:'Rita est absente aujourd’hui. Elle revient demain à 9 h. Prévenez Karim et vérifiez quand il peut venir.',
      outcome:'Merci. Je viens demain à 9 h au 18, rue du Parc.',
    },
  ],
  affichepro:[
    {
      label:'Étiquette perdue', twistFor:'B',
      twist:'Vous avez perdu l’étiquette de Zoé. Demandez à Noa son métier et son geste, puis dictez la nouvelle ligne.',
      outcome:'Zoé est pâtissière. Elle décore un gâteau. Je peux coller cette ligne ?',
    },
    {
      label:'Un stand en plus', twistFor:'A',
      twist:'Une autre personne arrive. Elle dit « Je suis Jade, je suis peintre ». Demandez à Ana de préparer une étiquette et de la faire vérifier.',
      outcome:'J’ajoute « Jade, peintre ». Jade, vous êtes d’accord ?',
    },
  ],
  menuisier:[
    {
      label:'Un mot mal compris', twistFor:'A',
      twist:'Vous hésitez entre « bois » et « poids ». Demandez à Léo de répéter et de montrer la matière.',
      outcome:'Vous avez dit « bois » ? — Oui, regardez cette planche. — Merci, je note « en bois ».',
    },
    {
      label:'Une nouvelle commande', twistFor:'B',
      twist:'Cette semaine, vous fabriquez des bancs en bois pour une école. Dites-le à Emma et faites corriger la dernière phrase.',
      outcome:'Cette semaine, il fabrique des bancs en bois pour une école. C’est juste ?',
    },
  ],
  jardinage:[
    {
      label:'Il pleut', twistFor:'B',
      twist:'Il pleut. La plantation se fait en salle à la même heure. Vérifiez si Max veut toujours participer.',
      outcome:'Oui, je veux bien planter en salle avec toi. On garde nos deux places à 10 h.',
    },
    {
      label:'Libres le lendemain', twistFor:'A',
      twist:'Finalement, vous êtes tous les deux libres dimanche seulement. Demandez à Yara de vérifier les possibilités avant de réserver.',
      outcome:'On ne réserve pas pour samedi. Demandons à l’accueil s’il y a deux places dimanche matin.',
    },
  ],
  ecole:[
    {
      label:'Café fermé', twistFor:'B',
      twist:'Vous jouez Sam. Le café est fermé aujourd’hui. Dites-le à Nora. Trouvez ensemble un autre lieu pour cet après-midi.',
      outcome:'Ah, le café est fermé ! On va au parc aujourd’hui ?',
    },
    {
      label:'Un message pour Sam', twistFor:'B',
      twist:'Madame Roy veut parler à Sam avant son départ. Demandez à Nora de le prévenir. Puis jouez Sam devant l’école.',
      outcome:'D’accord, Madame. Au revoir ! Salut Sam ! Madame Roy veut te voir. On va au café après ?',
    },
  ],
  visiteur:[
    {
      label:'Inès doit partir', twistFor:'A',
      twist:'Votre cours commence. Vous ne pouvez pas accompagner Joseph. Expliquez le chemin. Demandez à Joseph de le répéter.',
      outcome:'Merci ! Je vais au fond du couloir. C’est bien là que je dépose mon enveloppe ?',
    },
    {
      label:'À qui donner l’enveloppe ?', twistFor:'B',
      twist:'Vous pensez qu’Inès travaille à l’accueil. Donnez-lui votre enveloppe. Vérifiez ensuite à qui la remettre.',
      outcome:'Excusez-moi, je ne travaille pas à l’accueil. Gardez votre enveloppe. Je vous accompagne.',
    },
  ],
  nouvelles:[
    {
      label:'Photo impossible', twistFor:'A',
      twist:'Votre téléphone ne prend plus de photos. Proposez de lire l’exercice 3 à Elena. Choisissez ensemble une heure pour l’appel.',
      outcome:'Merci, Lucas ! Tu peux me lire l’exercice à 17 h ? Je vais prendre un crayon.',
    },
    {
      label:'Absence prolongée', twistFor:'B',
      twist:'Vous êtes encore malade vendredi. Prévenez Lucas. Demandez aussi la leçon de vendredi. Vérifiez quand vous recevrez les deux photos.',
      outcome:'Je t’envoie la première photo ce soir et la deuxième vendredi après le cours. Ça te va ?',
    },
  ],
  fermeture:[
    {
      label:'Une clé manque', twistFor:'A',
      twist:'Vous avez donné deux clés aux visiteurs. Ils vous en rendent une seule. Demandez la deuxième avant de fermer.',
      outcome:'Excusez-nous ! La deuxième est dans mon sac. La voici. À vendredi à 10 h !',
    },
    {
      label:'Horaires à montrer', twistFor:'B',
      twist:'L’autre visiteur comprend mal les heures en français. Demandez à Amina de montrer les horaires de vendredi. Confirmez votre retour.',
      outcome:'Regardez ici. Vendredi, le centre ouvre à 9 h et ferme à 16 h. À vendredi à 10 h !',
    },
  ],
  amis:[
    {
      label:'Un stylo oublié', twistFor:'A',
      twist:'Lin a oublié son stylo. Demandez à Madame Diaz de lui en prêter un. Dites à Lin quand le rendre.',
      outcome:'Madame, vous avez un stylo pour Lin ? Merci ! Lin, tu peux le rendre après le cours ?',
    },
    {
      label:'Ali arrive en retard', twistFor:'A',
      twist:'Ali arrive dans dix minutes. Présentez Lin. Prévenez Madame Diaz et demandez de garder une place pour Ali. Présentez-le à son arrivée.',
      outcome:'Madame, voici Lin. Ali arrive dans dix minutes. Vous pouvez lui garder une place ? Ah, le voilà ! Je vous présente Ali.',
    },
  ],
  cartecours:[
    {
      label:'Nom et prénom inversés', twistFor:'B',
      twist:'Sur la nouvelle carte, écrivez « Prénom : Rossi » et « Nom : Sara ». Faites relire la carte. Attendez la réponse avant de corriger.',
      outcome:'C’est l’inverse. Mon prénom, c’est Sara. Mon nom, c’est Rossi, avec deux S. Vous pouvez changer les deux lignes ?',
    },
    {
      label:'Deux Sara Rossi', twistFor:'B',
      twist:'Vous trouvez deux Sara Rossi sur la liste. Une est dans le groupe 2, l’autre dans le groupe 3. Demandez à Sara de choisir sa ligne.',
      outcome:'Je suis dans le groupe 3. C’est cette ligne. Vous pouvez vérifier les deux S de Rossi ?',
    },
  ],
  retrait:[
    {
      label:'Numéro effacé', twistFor:'A',
      twist:'La pluie a effacé le numéro sur votre avis. Vous avez gardé une photo de l’avis. Proposez de montrer la photo. Vérifiez le numéro ensemble.',
      outcome:'On ne voit plus le numéro. Je peux vous montrer ma photo ? Regardez, c’est le 46.',
    },
    {
      label:'Colis trop lourd', twistFor:'B',
      twist:'Le colis est très lourd. Après la vérification du nom et du numéro, proposez un petit chariot. Demandez à Malik où il va.',
      outcome:'Oui, merci ! Je vais jusqu’à ma voiture. Où est-ce que je dois rendre le chariot ?',
    },
  ],
  homonymes:[
    {
      label:'Téléphone éteint', twistFor:'A',
      twist:'Votre téléphone ne s’allume plus. Vous ne pouvez pas montrer le message. Donnez le nom de l’atelier et l’heure. Demandez de vérifier la liste.',
      outcome:'Mon téléphone ne marche plus. Je viens pour la poterie à 9 h. Vous pouvez vérifier sur la liste ?',
    },
    {
      label:'Badge perdu', twistFor:'B',
      twist:'Le badge 21 a disparu. Proposez un badge en papier. Demandez à Inès de dicter son nom et son atelier. Vérifiez ensemble le numéro.',
      outcome:'D’accord pour le papier. Inès Li, L, I. Poterie à 9 h. C’est bien le numéro 21, salle 3 ?',
    },
  ],
  agesport:[
    {
      label:'Un frère de 17 ans', twistFor:'A',
      twist:'Votre frère a 17 ans. Il veut jouer avec vous. Demandez si c’est possible. Sinon, notez le groupe, le jour et l’heure pour chacun.',
      outcome:'Pour moi, groupe B, jeudi à 18 h. Pour mon frère, groupe A, mardi à 17 h. C’est juste ?',
    },
    {
      label:'Baskets oubliées', twistFor:'A',
      twist:'Vous avez oublié vos baskets. Vous pouvez les chercher chez vous et revenir à 17 h 50. Demandez si vous avez le temps.',
      outcome:'Je vais chercher mes baskets. Si je reviens à 17 h 50, je peux jouer à 18 h ?',
    },
  ],
  attestation:[
    {
      label:'Boîte aux lettres', twistFor:'A',
      twist:'Sur la boîte aux lettres, il y a seulement le nom de votre sœur, Lina Saïd. Demandez d’ajouter « chez Lina Saïd » sous votre nom.',
      outcome:'Vous pouvez ajouter « chez Lina Saïd » sous mon nom ? Merci. Vous pouvez relire toute l’adresse ?',
    },
    {
      label:'Document urgent', twistFor:'B',
      twist:'Dina a besoin du document lundi matin. La lettre arrivera trop tard. Proposez de garder la copie au bureau. Vous ouvrez lundi à 8 h.',
      outcome:'Alors, ne l’envoyez pas. Je viens chercher mon attestation lundi à 8 h. Merci !',
    },
  ],
  portraits:[
    {
      label:'Sans prénom', twistFor:'A',
      twist:'Votre portrait est juste. Vous acceptez de le montrer sans votre prénom. Demandez à Marc de retirer votre prénom. Vérifiez le nouveau texte.',
      outcome:'Tu peux enlever mon prénom ? Oui, sans mon prénom, tu peux montrer mon portrait à la classe.',
    },
    {
      label:'Deux fiches mélangées', twistFor:'B',
      twist:'Vous mélangez les fiches de Nino et Sofia. Les deux personnes parlent italien et français. Lisez les nationalités de la feuille 4. Demandez à Sofia de retrouver son portrait.',
      outcome:'Je parle les mêmes langues que Nino. Mais je suis italienne. C’est cette fiche. Tu peux vérifier mon prénom ?',
    },
  ],
  cafe:[
    {
      label:'Prénom mal entendu', twistFor:'B',
      twist:'Vous avez compris « Lina ». Relisez le prénom à voix haute. Demandez à la personne de l’épeler avant de la présenter.',
      outcome:'Mon prénom, c’est Leïla. L, E, I avec deux points, L, A. Vous pouvez relire ?',
    },
    {
      label:'Photo proposée au groupe', twistFor:'B',
      twist:'Vous proposez une photo de groupe. Une personne refuse. Demandez-lui comment elle souhaite participer à la rencontre.',
      outcome:'Non merci pour la photo. Je peux me présenter au groupe et rester pour discuter ?',
    },
  ],
  binomes:[
    {
      label:'Deux langues proposées', twistFor:'A',
      twist:'Vous avez compris que Sam souhaite parler italien. Dites ce que vous avez compris et vérifiez son choix avant de former les duos.',
      outcome:'Sam, tu veux parler italien ? — Non, aujourd’hui je veux parler français avec toi.',
    },
    {
      label:'Écouter avant de parler', twistFor:'B',
      twist:'Kim veut écouter avant de parler italien. Demandez qui peut commencer. Confirmez ensuite les deux duos.',
      outcome:'Jo peut commencer en italien. Kim écoute, puis elle répond. Nous deux, on parle français.',
    },
  ],
  interprete:[
    {
      label:'Changement de salle', twistFor:'B',
      twist:'La salle 2 est fermée. La visite commence à la même heure devant la salle 4. Prévenez Luca et vérifiez son rendez-vous.',
      outcome:'Jeudi à 15 h, devant la salle 4. Je corrige mon agenda.',
    },
    {
      label:'Interprète au téléphone', twistFor:'B',
      twist:'L’interprète est disponible seulement par téléphone. Le centre prépare un téléphone dans la salle 2. Proposez cette solution à Luca. Demandez son accord.',
      outcome:'D’accord. Je viens jeudi à 15 h dans la salle 2. On appelle l’interprète ensemble ?',
    },
  ],
  carte:[
    {
      label:'Accord retiré', twistFor:'A',
      twist:'Une des deux personnes qui ont choisi la Suisse retire son accord. Prévenez Farid. Demandez de modifier le nombre sur la carte.',
      outcome:'On retire une fiche pour la Suisse. Il reste une fiche pour la Suisse et une pour l’Italie.',
    },
    {
      label:'Participer sans donner son pays', twistFor:'A',
      twist:'La personne qui refuse de donner son pays veut participer. Demandez à Farid de proposer une tâche sans demander le pays.',
      outcome:'Elle peut compter les fiches ou présenter le résultat avec nous.',
    },
  ],
  retour:[
    {
      label:'Deux tickets', twistFor:'A',
      twist:'Vous avez les deux tickets de la feuille 4. Vous ne savez plus lequel montrer. Demandez au vendeur de comparer les tickets avec vos baskets.',
      outcome:'Les deux tickets indiquent 50 francs. Mes baskets sont en 38. C’est bien le ticket R38 ?',
    },
    {
      label:'Une autre couleur', twistFor:'B',
      twist:'Les baskets rouges coûtent maintenant 10 francs de plus. Proposez aussi une paire noire en 38, sans supplément. Demandez à Aya de choisir.',
      outcome:'Je prends la paire noire en 38. Je ne dois rien payer de plus, c’est bien ça ?',
    },
  ],
  vue:[
    {
      label:'Formulaire oublié', twistFor:'A',
      twist:'Vous arrivez sans le formulaire. Vous l’avez sur votre téléphone. Demandez à l’opticienne de l’imprimer. Vérifiez que vous pouvez faire le test aujourd’hui.',
      outcome:'J’ai oublié mon formulaire. Vous pouvez l’imprimer depuis mon téléphone ? Je peux quand même faire le test aujourd’hui ?',
    },
    {
      label:'Consignes trop rapides', twistFor:'B',
      twist:'Donnez deux consignes très vite. Si Sami demande de répéter, dites une seule consigne à la fois. Attendez son geste avant de continuer.',
      outcome:'Excusez-moi, vous pouvez répéter plus lentement ? Une consigne à la fois, s’il vous plaît.',
    },
  ],
}
