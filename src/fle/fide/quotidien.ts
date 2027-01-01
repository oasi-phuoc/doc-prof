import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const quotidien: Partial<Record<MissionId,Atelier>> = {
  'atelier-quotidien-1':{
    start:'Sophie vient de faire les courses. L’évier est plein et le repas reste à préparer. Son colocataire Yanis est là. À deux, ils vont se partager le travail.',
    goals:[
      'Je peux désigner une tâche.',
      'Je peux lire un tour de service.',
      'Je peux dire ce que je fais souvent.',
      'Je peux demander un échange.'
    ],
    priority:'Je veux proposer une répartition pour ce soir et pour demain.',
    titles:{
      listening:'Je repère qui fait quoi',
      read:'Je consulte les tours de cuisine',
      writing:'Je demande un échange',
      dialogue:'Je m’organise avec mon colocataire'
    },
    lexicon:[
      ['la cuisine','grammaire/fle/parcours/a2-mot-cuisine','Les deux colocataires y préparent le repas.'],
      ['l’assiette','grammaire/fle/parcours/a2-mot-assiette','Yanis la lave après le repas.'],
      ['cuisiner','vocabulaire/actions/cuisiner','Sophie le fait quand elle prépare la soupe.'],
      ['l’éponge','vocabulaire/objets/éponge','Elle sert à frotter la vaisselle.']
    ],
    listen:{
      questions:[
        ['Qu’est-ce qui remplit l’évier ?','Des assiettes.'],
        ['Qui fait la vaisselle ce soir ?','Yanis.'],
        ['Que cuisine Sophie ?','Une soupe.'],
        ['Quel soir Sophie ne cuisine-t-elle jamais ?','Le jeudi.'],
        ['Qui prépare le repas demain ?','Yanis.']
      ],
      sounds:[
        ['soupe / coupe','soupe'],
        ['soir / toit','soir'],
        ['jeudi / joli','jeudi']
      ]
    },
    document:{
      title:'Cette semaine à la maison',
      text:'Le tableau est sur le frigo. La personne qui cuisine commence à 18 h. L’autre lave la vaisselle après le repas. Prévenez le groupe en cas de changement.',
      table:{
        head:['Jour','Préparer le repas','Faire la vaisselle'],
        rows:[
          ['Mercredi','Sophie','Yanis'],
          ['Jeudi','Yanis','Sophie'],
          ['Vendredi','Sophie','Yanis']
        ]
      },
      questions:[
        ['Où est le tableau ?','Sur le frigo.'],
        ['À quelle heure commence-t-on à cuisiner ?','À 18 h.'],
        ['Qui lave les assiettes le jeudi ?','Sophie.'],
        ['Combien de soirs Yanis fait-il la vaisselle ?','Deux.']
      ],
      decision:['Vendredi, Sophie rentre à 19 h. Quel échange peut-elle proposer à Yanis ?','Yanis cuisine à 18 h et Sophie fait la vaisselle.']
    },
    languageTitle:'Je parle de mes habitudes',
    language:{
      title:'Toujours, parfois, jamais',
      rule:'Je cuisine toujours le lundi. Je fais parfois la vaisselle. Je ne cuisine jamais le jeudi.',
      practice:[
        ['Dites que Sophie cuisine tous les mercredis.','Elle cuisine toujours le mercredi.'],
        ['Dites que le jeudi, Sophie ne cuisine pas du tout.','Elle ne cuisine jamais le jeudi.'],
        ['Dites que Yanis prépare le repas de temps en temps.','Il prépare parfois le repas.'],
        ['Parlez de la tâche de ce soir.','Ce soir, je fais la vaisselle.']
      ],
      change:['Aujourd’hui, vous ne pouvez pas faire la vaisselle. Proposez demain.','Je peux faire la vaisselle demain ?'],
      speak:['Demandez si votre colocataire cuisine tous les soirs.','Tu cuisines toujours le soir ?'],
      tip:'Pour dire jamais, pensez aussi à ne avant le verbe.'
    },
    writing:{
      draft:['Vendredi, je rentre à 18 h. Je peux cuisiner.','Vendredi, je rentre à 19 h. Je ne peux pas cuisiner à 18 h.'],
      fields:[
        ['Jour','Vendredi'],
        ['Retour','19 h'],
        ['Pour Yanis','Préparer le repas'],
        ['Pour Sophie','Faire la vaisselle']
      ],
      taskTitle:'Une demande pour vendredi',
      task:['Vous êtes Sophie. Expliquez à Yanis pourquoi vous voulez échanger vos tâches vendredi. Précisez ce que chacun fera.','Salut Yanis, vendredi je rentre à 19 h. Tu peux préparer le repas à 18 h ? Je fais la vaisselle après. Merci ! Sophie'],
      review:'Yanis sait-il ce qui change vendredi ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Sophie','Yanis'],
      order:[
        3,
        1,
        4,
        2
      ],
      lines:[
        'Yanis, tu peux regarder le tableau ?',
        'Oui, je fais la vaisselle ce soir.',
        'Alors je prépare une soupe. Ça te va ?',
        'Oui, et demain je cuisine.'
      ],
      change:['Il manque une éponge. Demandez-en une à Yanis.','Tu as une autre éponge ?']
    },
    forms:[
      ['Demandez le tour de service.','C’est à qui de cuisiner ?'],
      ['Prenez une tâche.','Je fais la vaisselle.'],
      ['Vérifiez l’accord.','Ça te va ?'],
      ['Proposez une autre date.','On échange demain ?']
    ],
    help:'Je m’occupe de… · Et toi ? · On échange ?',
    partner:'Yanis ne peut pas cuisiner jeudi à 18 h.',
    reply:'On mange plus tard ? Je peux faire la vaisselle après.',
    cards:['Sophie','Yanis','Observation'],
    roles:['Vous êtes Sophie. Proposez de faire la soupe ce soir. Demandez à changer de rôle demain.','Vous êtes Yanis. Proposez de laver les assiettes. Vérifiez ce que vous devez préparer demain.'],
    observation:'Chacun connaît-il son rôle les deux soirs ?',
    success:'Je fais la soupe. — Je lave les assiettes. — Demain, on échange ? — D’accord, je cuisine !',
    twistFor:'B',
    twist:'Vous finissez le travail à 19 h demain. Proposez un repas plus tard.',
    outcome:'Je peux cuisiner à 19 h 30. Ça te va ?',
    events:[
      'Fin de service',
      {
        label:'Pas de soupe',
        twistFor:'A',
        twist:'Vous n’avez plus de légumes. Changez de plat.',
        outcome:'Je fais des pâtes ce soir.'
      },
      {
        label:'Visite',
        twistFor:'A',
        twist:'Deux amis viennent dîner. Demandez de mettre la table pour quatre.',
        outcome:'Tu peux mettre quatre assiettes ?'
      }
    ],
    transfer:['Au club, il faut ranger les chaises et les tasses après le repas. Répartissez le travail à deux.','Je ramasse les tasses. Tu peux ranger les chaises ?'],
    field:'Lisez un autre tableau avec trois tâches.',
    fieldQuestion:'Qui fait deux choses le même soir ?',
    guide:{
      first:'Décider pour ce soir.',
      second:'Prévoir un échange.',
      spot:'Repérer les assiettes sales.',
      hear:'Suivre les noms et les jours.',
      read:'Lire par ligne puis par colonne.',
      teach:'Comparer toujours et jamais.',
      check:'Relire le mot du vendredi.',
      props:'Une assiette et une éponge.',
      support:'Pointer la tâche attribuée.',
      game:'Échanger deux cartes de service.',
      challenge:'Décaler le repas d’une heure.',
      result:'Les deux soirs sont organisés.'
    },
    criteria:[
      'Nomme une tâche.',
      'Lit le planning.',
      'Propose un échange.',
      'Confirme le jour.'
    ],
    follow:'Ajoutez au tableau un tour pour mettre la table.'
  },
  'atelier-quotidien-2':{
    start:'Emi aimerait retrouver Bernhard chaque samedi. Ils cherchent une activité près de chez eux et une autre idée en cas de pluie. Emi doit être de retour à dix heures.',
    goals:[
      'Je peux indiquer un jour libre.',
      'Je peux proposer une activité.',
      'Je peux vérifier une durée.',
      'Je peux prévoir une autre idée.'
    ],
    priority:'Je veux fixer une activité régulière et une solution pour les jours de pluie.',
    titles:{
      listening:'Je reconnais les propositions',
      read:'Je choisis un parcours',
      writing:'Je confirme la sortie',
      dialogue:'Je fixe un rendez-vous régulier'
    },
    lexicon:[
      ['la promenade','grammaire/fle/parcours/a2-mot-promenade','On marche ensemble sans se presser.'],
      ['le cinéma','grammaire/fle/parcours/a2-mot-cinema','On y regarde un film.'],
      ['le parc','grammaire/fle/parcours/a2-mot-parc','On y trouve des chemins et des bancs.'],
      ['la pluie','grammaire/fle/parcours/a2-mot-pluie','Quand elle tombe, on peut ouvrir un parapluie.']
    ],
    listen:{
      questions:[
        ['Quand Emi est-elle libre ?','Le samedi matin.'],
        ['Pourquoi le cinéma ne convient-il pas ?','Il est fermé le matin.'],
        ['Où les deux amis se donnent-ils rendez-vous ?','Devant la pharmacie.'],
        ['À quelle heure se retrouvent-ils ?','À 9 h.'],
        ['Combien de temps dure le tour du parc ?','Quarante minutes.']
      ],
      sounds:[
        ['parc / bac','parc'],
        ['tour / four','tour'],
        ['matin / marin','matin']
      ]
    },
    document:{
      title:'Balades du samedi',
      text:'Rendez-vous à 9 h devant la pharmacie. Chaque balade se termine au point de départ. Le chemin du lac est fermé en hiver. Le café du quartier ouvre à 9 h.',
      table:{
        head:['Circuit','Durée','Difficulté'],
        rows:[
          ['Parc','40 minutes','Facile'],
          ['Lac','1 h 15','Facile'],
          ['Colline','2 heures','Difficile']
        ]
      },
      questions:[
        ['Où finit la promenade ?','Devant la pharmacie.'],
        ['Quel chemin ferme en hiver ?','Celui du lac.'],
        ['Quelle balade dure deux heures ?','La colline.'],
        ['Le café est-il ouvert à 9 h 15 ?','Oui.']
      ],
      decision:['Emi doit avoir fini avant 10 h. Quel circuit peut-elle faire ?','Le parc. La promenade finit à 9 h 40.']
    },
    languageTitle:'Je distingue une fois et chaque semaine',
    language:{
      title:'Samedi ou le samedi ?',
      rule:'Samedi, je viens une fois. Le samedi, je viens chaque semaine. Tous les samedis indique aussi une habitude.',
      practice:[
        ['Proposez une promenade pour ce samedi.','On se promène samedi ?'],
        ['Proposez la même activité chaque semaine.','On se promène tous les samedis ?'],
        ['Annoncez votre heure de retour.','Je rentre à dix heures.'],
        ['Dites que le cinéma est fermé tous les matins.','Le cinéma est toujours fermé le matin.']
      ],
      change:['Le groupe préfère le dimanche. Proposez ce jour chaque semaine.','On fait la promenade le dimanche ?'],
      speak:['Demandez combien de temps dure la sortie.','Combien de temps dure la promenade ?'],
      tip:'Choisissez d’abord si le rendez-vous se répète.'
    },
    writing:{
      draft:['Samedi à 9 h devant le cinéma.','Tous les samedis à 9 h devant la pharmacie.'],
      fields:[
        ['Rythme','Tous les samedis'],
        ['Rendez-vous','9 h devant la pharmacie'],
        ['Activité','Tour du parc'],
        ['En cas de pluie','Café du quartier']
      ],
      taskTitle:'Le message du groupe de marche',
      task:['Vous êtes Emi. Écrivez au groupe pour annoncer la promenade régulière. Donnez le jour, l’heure et le lieu. Dites ce que vous ferez en cas de pluie.','Bonjour ! On fait le tour du parc tous les samedis. Rendez-vous à 9 h devant la pharmacie. S’il pleut, on va au café du quartier. Emi'],
      review:'Le groupe peut-il vous retrouver même un samedi de pluie ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Emi','Bernhard'],
      order:[
        2,
        4,
        1,
        3
      ],
      lines:[
        'Tu es libre le samedi matin ?',
        'Oui, on fait le tour du parc ?',
        'Bonne idée. On se retrouve à neuf heures ?',
        'D’accord, devant la pharmacie.'
      ],
      change:['Il va pleuvoir. Proposez un endroit à l’abri.','On se retrouve au café du quartier ?']
    },
    forms:[
      ['Indiquez une disponibilité.','Le samedi, je suis libre.'],
      ['Suggérez une activité.','On marche un peu ?'],
      ['Précisez le lieu.','Devant la pharmacie.'],
      ['Donnez une limite.','Je dois rentrer à 10 h.']
    ],
    help:'Le samedi… · On peut… · Et si… ?',
    partner:'Bernhard propose de marcher jusqu’au lac.',
    reply:'C’est trop long. On reste au parc ?',
    cards:['Emi','Bernhard','Observation'],
    roles:['Vous êtes Emi. Vous avez une heure le samedi. Proposez une sortie régulière et demandez une autre idée pour la pluie.','Vous êtes Bernhard. Donnez la durée du tour du parc, une heure et un lieu. Prévoyez un café en cas de pluie.'],
    observation:'Les amis ont-ils prévu les deux possibilités ?',
    success:'On marche tous les samedis ? — Oui, à neuf heures devant la pharmacie. — Et s’il pleut ? — On va au café.',
    twistFor:'B',
    twist:'Il y a des travaux au parc. Proposez une petite sortie en ville.',
    outcome:'On marche vingt minutes en ville ?',
    events:[
      'Parc fermé',
      {
        label:'Samedi occupé',
        twistFor:'A',
        twist:'Vous êtes absent samedi prochain seulement. Prévenez votre ami.',
        outcome:'Je ne viens pas samedi. Je reviens la semaine prochaine.'
      },
      {
        label:'Départ décalé',
        twistFor:'B',
        twist:'Vous arrivez à 9 h 30. La sortie doit finir à 10 h.',
        outcome:'On fait un petit tour de vingt minutes ?'
      }
    ],
    transfer:['À la bibliothèque, une personne cherche un groupe pour parler français. Proposez un rendez-vous chaque semaine.','On se retrouve le mardi à 14 h à la bibliothèque pour parler français ?'],
    field:'Consultez le programme de marche d’une association.',
    fieldQuestion:'Quelle sortie dure moins d’une heure ?',
    guide:{
      first:'Repérer la sortie régulière.',
      second:'Prévoir une solution de repli.',
      spot:'Comparer le cinéma et le parc.',
      hear:'Repérer le lieu et la durée.',
      read:'Écarter les circuits trop longs.',
      teach:'Opposer samedi et le samedi.',
      check:'Vérifier le rendez-vous écrit.',
      props:'Un calendrier et une montre.',
      support:'Pointer les samedis du mois.',
      game:'Négocier un horaire en duo.',
      challenge:'Changer la météo au dernier moment.',
      result:'Une sortie convient aux deux amis.'
    },
    criteria:[
      'Indique le jour.',
      'Propose un lieu.',
      'Vérifie la durée.',
      'Prévoit la pluie.'
    ],
    follow:'Préparez une invitation pour un seul samedi.'
  },
  'atelier-quotidien-3':{
    start:'Deux sacs attendent dans l’entrée. Awa et Luc partagent le ménage. Ils regardent leur planning pour comprendre pourquoi personne ne les a descendus.',
    goals:[
      'Je peux nommer une tâche oubliée.',
      'Je peux demander une précision.',
      'Je peux répartir deux jours.',
      'Je peux signaler un changement.'
    ],
    priority:'Je veux trouver une tâche oubliée et l’ajouter au planning.',
    titles:{
      listening:'Je repère la tâche oubliée',
      read:'Je vérifie le tableau de service',
      writing:'Je préviens les autres',
      dialogue:'Je mets le planning à jour'
    },
    lexicon:[
      ['la poubelle','vocabulaire/objets/poubelle','On y met les déchets.'],
      ['le balai','vocabulaire/objets/balai','On le passe sur le sol.'],
      ['le sac','grammaire/fle/lexique/sac','Awa le ferme quand il est plein.'],
      ['la porte','grammaire/fle/parcours/a2-mot-porte','Elle sépare l’entrée du couloir.']
    ],
    listen:{
      questions:[
        ['Dans quelle pièce Awa appelle-t-elle Luc ?','Dans l’entrée.'],
        ['Quelle tâche manque sur le planning ?','Sortir les poubelles.'],
        ['Qui passe le balai ?','Awa.'],
        ['Quand Luc va-t-il descendre les sacs chaque semaine ?','Le lundi soir.'],
        ['Que doit faire Awa le jeudi après le travail ?','Sortir les poubelles.']
      ],
      sounds:[
        ['sacs / cinq','sacs'],
        ['lundi / mardi','lundi'],
        ['balai / palais','balai']
      ]
    },
    document:{
      title:'Entrée et cuisine',
      text:'Voici le premier planning. Le conteneur de la cour est ouvert le lundi et le jeudi de 17 h à 20 h. Les sacs doivent rester dans la cuisine jusqu’au départ.',
      table:{
        head:['Tâche','Qui ?','Quand ?'],
        rows:[
          ['Passer le balai','Awa','Tous les matins'],
          ['Laver le sol','Luc','Le samedi'],
          ['Nettoyer la table','À tour de rôle','Après le repas']
        ]
      },
      questions:[
        ['Qui lave le sol ?','Luc.'],
        ['Quand faut-il nettoyer la table ?','Après le repas.'],
        ['Où se trouve le conteneur ?','Dans la cour.'],
        ['À quelle heure ferme-t-il le lundi ?','À 20 h.']
      ],
      decision:['Luc propose de sortir les sacs jeudi à 21 h. Est-ce possible ?','Non, le conteneur ferme à 20 h.']
    },
    languageTitle:'Je précise la fréquence',
    language:{
      title:'Chaque jour ou certains jours ?',
      rule:'Tous les matins, Awa passe le balai. Le lundi, Luc sort les sacs. Le dimanche, il ne les sort jamais.',
      practice:[
        ['Dites ce que fait Awa chaque matin.','Elle passe le balai tous les matins.'],
        ['Précisez le jour du lavage du sol.','Luc lave le sol le samedi.'],
        ['Dites que le conteneur reste fermé le mardi.','Il n’ouvre jamais le mardi.'],
        ['Demandez quel jour sortent les sacs.','On sort les sacs quel jour ?']
      ],
      change:['Luc travaille lundi. Proposez de le remplacer cette fois.','Lundi, je sors les poubelles à ta place.'],
      speak:['Demandez à quelle heure le conteneur ouvre le jeudi.','Il ouvre à quelle heure le jeudi ?'],
      tip:'Le jeudi indique ici une tâche qui revient chaque semaine.'
    },
    writing:{
      draft:['Luc sort les poubelles le jeudi et Awa le lundi.','Luc sort les poubelles le lundi et Awa le jeudi.'],
      fields:[
        ['Tâche','Sortir les poubelles'],
        ['Lundi soir','Luc'],
        ['Jeudi soir','Awa'],
        ['Dernière heure','Avant 20 h']
      ],
      taskTitle:'La nouvelle ligne du tableau',
      task:['Vous êtes Awa. Écrivez aux colocataires. Annoncez la tâche ajoutée, la personne de service chaque soir et l’heure limite.','Bonjour ! On ajoute les poubelles au planning. Luc sort les sacs le lundi soir et moi le jeudi soir. Il faut y aller avant 20 h. Awa'],
      review:'Peut-on compléter le tableau à partir de votre mot ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Awa','Luc'],
      order:[
        4,
        2,
        3,
        1
      ],
      lines:[
        'Luc, les sacs sont encore dans l’entrée.',
        'Qui doit les descendre ?',
        'Ce n’est pas écrit. Tu prends le lundi ?',
        'Oui. Je note mon nom pour le lundi soir.'
      ],
      change:['Ajoutez le nom de la personne du jeudi.','Et le jeudi, je note Awa.']
    },
    forms:[
      ['Signalez le problème.','Les sacs sont pleins.'],
      ['Vérifiez le planning.','C’est marqué où ?'],
      ['Proposez un jour.','Je prends le jeudi.'],
      ['Faites confirmer.','Tu peux le noter ?']
    ],
    help:'Il manque… · Je prends… · Tu notes… ?',
    partner:'Luc ne peut pas descendre les deux sacs seul.',
    reply:'Attends, je viens t’aider.',
    cards:['Awa','Luc','Observation'],
    roles:['Vous êtes Awa. Montrez les sacs et la ligne manquante. Proposez de prendre le jeudi.','Vous êtes Luc. Prenez le lundi et vérifiez l’heure de fermeture. Demandez de l’aide pour le couvercle.'],
    observation:'Les deux jours ont-ils un nom et une heure possible ?',
    success:'Qui sort les sacs ? — Moi le lundi à 18 h. — Et moi le jeudi à 19 h. — C’est noté !',
    twistFor:'A',
    twist:'Luc inscrit mercredi au lieu de jeudi. Corrigez-le.',
    outcome:'Non, le mercredi, c’est fermé. Écris jeudi.',
    events:[
      'Mauvais jour',
      {
        label:'Clef manquante',
        twistFor:'B',
        twist:'La cour est fermée. Demandez la clef.',
        outcome:'Awa, tu as la clef de la cour ?'
      },
      {
        label:'Changement de tour',
        twistFor:'B',
        twist:'Vous êtes absent lundi. Proposez un échange de jours.',
        outcome:'Tu peux prendre le lundi ? Je prends le jeudi.'
      }
    ],
    transfer:['Chez le fleuriste, personne ne pense à arroser les plantes. Proposez de partager cette tâche chaque jour.','J’arrose les plantes le matin. Tu peux les arroser le soir ?'],
    field:'Lisez le programme d’entretien d’un local commun.',
    fieldQuestion:'Quelle tâche n’a encore personne pour la faire ?',
    guide:{
      first:'Nommer la tâche oubliée.',
      second:'Corriger le tableau à deux.',
      spot:'Chercher la case vide.',
      hear:'Associer une personne à un jour.',
      read:'Contrôler les heures de la cour.',
      teach:'Comparer le lundi et lundi.',
      check:'Relire les deux noms.',
      props:'Deux sacs vides et un tableau.',
      support:'Dessiner un sac sur une carte.',
      game:'Attribuer les deux tours.',
      challenge:'Décaler une seule semaine.',
      result:'La nouvelle ligne est complète.'
    },
    criteria:[
      'Repère un oubli.',
      'Choisit deux jours.',
      'Vérifie l’heure.',
      'Informe le groupe.'
    ],
    follow:'Ajoutez une ligne pour arroser les plantes.'
  },
  'atelier-quotidien-4':{
    start:'Ravi et Sofia veulent passer l’après-midi sans écran. La pluie les empêche de sortir. Ils cherchent une activité à deux dans le salon.',
    goals:[
      'Je peux parler d’une habitude.',
      'Je peux refuser une idée.',
      'Je peux suggérer un jeu.',
      'Je peux demander une explication.'
    ],
    priority:'Je veux choisir un jeu et comprendre comment commencer.',
    titles:{
      listening:'Je repère le choix de Ravi',
      read:'Je compare trois jeux',
      writing:'J’invite un ami sans écran',
      dialogue:'Je demande la règle du jeu'
    },
    lexicon:[
      ['la pluie','grammaire/fle/parcours/a2-mot-pluie','Elle empêche Ravi de sortir.'],
      ['l’écran','grammaire/fle/parcours/a2-mot-ecran','Ravi veut passer un après-midi sans le regarder.'],
      ['le téléphone portable','vocabulaire/technologie/telephone-portable','Ravi le range dans un tiroir.'],
      ['le salon','grammaire/fle/parcours/a2-mot-salon','C’est la pièce où ils vont jouer.']
    ],
    listen:{
      questions:[
        ['Quel temps fait-il ?','Il pleut.'],
        ['Que regardent souvent Ravi et Sofia ?','Des films.'],
        ['Où vont-ils jouer ?','Sur la petite table du salon.'],
        ['À quoi Ravi ne joue-t-il jamais ?','Aux cartes.'],
        ['Combien de cartes doit-il prendre ?','Quatre.']
      ],
      sounds:[
        ['pleut / bleu','pleut'],
        ['salon / ballon','salon'],
        ['cartes / tartes','cartes']
      ]
    },
    document:{
      title:'Le placard à jeux',
      text:'Choisissez un jeu pour deux. Il reste vingt minutes avant le goûter. Les boîtes sont dans le salon. Rangez les pièces après la partie.',
      table:{
        head:['Jeu','Joueurs','Durée'],
        rows:[
          ['Les paires','2','15 minutes'],
          ['Le train','3 à 5','15 minutes'],
          ['Les îles','2','45 minutes']
        ]
      },
      questions:[
        ['Où sont les jeux ?','Dans le salon.'],
        ['Combien faut-il de joueurs au minimum pour Le train ?','Trois.'],
        ['Combien de temps dure une partie des Îles ?','45 minutes.'],
        ['Que doit-on faire à la fin ?','Ranger les pièces.']
      ],
      decision:['Ravi et Sofia veulent finir avant le goûter. Quel jeu choisir ?','Les paires. On joue à deux en quinze minutes.']
    },
    languageTitle:'Je propose un changement',
    language:{
      title:'Toujours et jamais',
      rule:'On regarde toujours des films. On ne joue jamais aux cartes. Pour changer, je dis « On joue aux cartes ? ».',
      practice:[
        ['Parlez des films avec toujours.','On regarde toujours des films.'],
        ['Dites que Ravi ne joue pas du tout aux cartes.','Il ne joue jamais aux cartes.'],
        ['Proposez une partie à deux.','On joue aux cartes ?'],
        ['Refusez le film pour cet après-midi.','Pas de film cet après-midi, merci.']
      ],
      change:['Vous ne comprenez pas. Demandez de répéter.','Tu peux répéter la règle ?'],
      speak:['Demandez combien de cartes prendre.','Je prends combien de cartes ?'],
      tip:'Commencez par proposer une seule activité.'
    },
    writing:{
      draft:['On joue sur le téléphone. Prends une tablette.','On joue sans écran. Apporte des cartes.'],
      fields:[
        ['Pour','Alex'],
        ['Heure','15 h'],
        ['Lieu','Dans notre salon'],
        ['À apporter','Un jeu de cartes']
      ],
      taskTitle:'Une invitation pour Alex',
      task:['Vous êtes Ravi. Invitez Alex à jouer cet après-midi sans écran. Précisez l’heure et le lieu. Demandez-lui d’apporter les cartes.','Salut Alex ! On joue sans écran chez nous à 15 h dans le salon. Tu viens ? Apporte un jeu de cartes, s’il te plaît. Ravi'],
      review:'Votre ami sait-il quoi apporter et quand venir ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Ravi','Sofia'],
      order:[
        2,
        3,
        4,
        1
      ],
      lines:[
        'Sofia, on joue à quoi cet après-midi ?',
        'On cherche les paires ?',
        'Je ne connais pas ce jeu. Tu peux expliquer ?',
        'Oui. Tu retournes deux cartes.'
      ],
      change:['Vous n’avez pas compris le nombre. Faites préciser la règle.','Je retourne une carte ou deux ?']
    },
    forms:[
      ['Refusez une idée.','Pas de film aujourd’hui.'],
      ['Faites une proposition.','On joue ensemble ?'],
      ['Demandez de l’aide.','Tu peux me montrer ?'],
      ['Vérifiez la règle.','Je prends quatre cartes, c’est ça ?']
    ],
    help:'On peut… · Je ne joue jamais… · Comment… ?',
    partner:'Sofia demande qui commence.',
    reply:'Commence, je vais regarder.',
    cards:['Ravi','Sofia','Observation'],
    roles:['Vous êtes Ravi. Refusez le film et demandez une activité sans écran. Vous voulez savoir comment commencer.','Vous êtes Sofia. Proposez un jeu à deux. Donnez une règle courte et vérifiez que Ravi a compris.'],
    observation:'Les deux personnes savent-elles comment commencer la partie ?',
    success:'On joue aux cartes ? — Oui, mais je fais quoi ? — Prends quatre cartes. — Quatre, d’accord.',
    twistFor:'B',
    twist:'La boîte est vide. Proposez un jeu de dessin.',
    outcome:'On joue avec du papier et un crayon ?',
    events:[
      'Plus de cartes',
      {
        label:'Visite',
        twistFor:'A',
        twist:'Alex arrive. Cherchez un jeu pour trois dans le tableau.',
        outcome:'On est trois, on peut jouer au Train !'
      },
      {
        label:'Dix minutes',
        twistFor:'A',
        twist:'Vous avez peu de temps. Demandez une partie courte.',
        outcome:'On joue dix minutes seulement ?'
      }
    ],
    transfer:['La pluie s’arrête. Invitez deux amis à jouer à la pétanque sur la place et donnez une heure.','On joue à la pétanque à 16 h sur la place ? J’apporte les boules.'],
    field:'Consultez les boîtes de jeux d’une ludothèque.',
    fieldQuestion:'Quel jeu convient à trois personnes pour vingt minutes ?',
    guide:{
      first:'Repérer les activités sans écran.',
      second:'Faire expliquer une règle.',
      spot:'Suivre le téléphone jusqu’au tiroir.',
      hear:'Écouter le nombre de cartes.',
      read:'Croiser durée et nombre de joueurs.',
      teach:'Placer ne et jamais.',
      check:'Repérer l’heure du rendez-vous.',
      props:'Des cartes et une boîte.',
      support:'Montrer le premier geste.',
      game:'Expliquer une règle à deux.',
      challenge:'Faire entrer un joueur de plus.',
      result:'Le duo lance une partie.'
    },
    criteria:[
      'Parle des habitudes.',
      'Propose un jeu.',
      'Vérifie la règle.',
      'Lance une partie.'
    ],
    follow:'Proposez une deuxième activité sans écran en cas de pluie.'
  },
  'atelier-quotidien-5':{
    start:'Tom retrouve sa chemise propre, mais très froissée. Demain, il a un entretien. Il ne sait pas repasser. Il rencontre Rose, sa voisine, dans la buanderie.',
    goals:[
      'Je peux expliquer un besoin.',
      'Je peux demander de l’aide.',
      'Je peux suivre une étape.',
      'Je peux vérifier une consigne.'
    ],
    priority:'Je veux demander une démonstration et essayer à mon tour.',
    titles:{
      listening:'Je découvre qui peut aider',
      read:'Je consulte les permanences',
      writing:'Je réserve un moment avec Rose',
      dialogue:'Je demande une démonstration'
    },
    lexicon:[
      ['la chemise','grammaire/fle/parcours/a2-mot-chemise','Tom veut la porter pour son entretien.'],
      ['le fer à repasser','grammaire/fle/parcours/a2-mot-fer-a-repasser','C’est l’appareil qui sert à enlever les plis.'],
      ['la laverie','vocabulaire/ville/laverie','C’est un lieu où on peut laver son linge.'],
      ['les voisins','vocabulaire/famille-personnes/voisins','Ils habitent dans le même immeuble.']
    ],
    listen:{
      questions:[
        ['Pourquoi le frère de Tom ne peut-il pas aider ?','Il travaille ce soir.'],
        ['Quelle personne Rose propose-t-elle au début ?','La voisine du deuxième.'],
        ['Pour quand Tom a-t-il besoin de sa chemise ?','Pour demain.'],
        ['Par quelle partie Rose commence-t-elle ?','Par le col.'],
        ['À quoi Tom doit-il faire attention ?','Le fer est chaud.']
      ],
      sounds:[
        ['fer / verre','fer'],
        ['chaud / faux','chaud'],
        ['manche / marche','manche']
      ]
    },
    document:{
      title:'Entraide du bâtiment',
      text:'L’aide est gratuite. Apportez un vêtement propre et sec. Laissez un mot sous la porte de la personne qui peut vous aider. Le matériel reste sur place.',
      table:{
        head:['Personne','Service','Horaire'],
        rows:[
          ['Rose','Repasser une chemise','Lundi à 18 h'],
          ['Yvan','Recoudre un bouton','Mardi à 14 h'],
          ['Nina','Utiliser le lave-linge','Jeudi à 17 h']
        ]
      },
      questions:[
        ['Combien coûte l’aide ?','Elle est gratuite.'],
        ['Qui montre comment laver le linge ?','Nina.'],
        ['Quel jour peut-on faire recoudre un bouton ?','Mardi.'],
        ['Comment demander un rendez-vous ?','On laisse un mot sous la porte.']
      ],
      decision:['Tom a un entretien mardi matin. Qui peut l’aider à préparer sa chemise à temps ?','Rose, lundi à 18 h.']
    },
    languageTitle:'J’explique pourquoi je demande de l’aide',
    language:{
      title:'Je ne le fais jamais',
      rule:'Je ne repasse jamais. J’ai besoin d’aide pour repasser. Est-ce que vous pouvez me montrer ?',
      practice:[
        ['Dites que vous ne repassez pas du tout.','Je ne repasse jamais.'],
        ['Demandez à Rose si elle est libre.','Vous êtes libre maintenant ?'],
        ['Nommez le vêtement à préparer.','J’ai besoin de repasser une chemise.'],
        ['Demandez de voir le premier geste.','Vous pouvez me montrer comment commencer ?']
      ],
      change:['La personne va trop vite. Demandez de refaire le geste.','Pouvez-vous recommencer doucement ?'],
      speak:['Demandez la permission de faire une partie du travail.','Je peux essayer une manche ?'],
      tip:'Vous pouvez dire « Je ne sais pas » puis demander un exemple.'
    },
    writing:{
      draft:['Bonjour Rose, je viens mardi à 18 h avec mon pantalon.','Bonjour Rose, je viens lundi à 18 h avec ma chemise.'],
      fields:[
        ['Pour','Rose'],
        ['Quand','Lundi à 18 h'],
        ['Besoin','Repasser une chemise'],
        ['Motif','Entretien mardi']
      ],
      taskTitle:'Un mot sous la porte',
      task:['Vous êtes Tom. Demandez à Rose de vous aider lundi. Donnez l’heure et expliquez pourquoi vous avez besoin de sa démonstration.','Bonjour Rose, je ne repasse jamais. Pouvez-vous me montrer comment repasser ma chemise lundi à 18 h ? J’ai un entretien mardi. Merci, Tom'],
      review:'Rose comprend-elle quel geste vous voulez apprendre ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Tom','Rose'],
      order:[
        4,
        1,
        3,
        2
      ],
      lines:[
        'Bonjour Rose, vous avez un moment ?',
        'Oui, vous avez besoin d’aide ?',
        'Oui, je ne sais pas repasser cette chemise.',
        'Je vous montre. On commence par le col.'
      ],
      change:['Vous voulez observer avant d’essayer. Dites-le.','Je peux regarder une fois avant de commencer ?']
    },
    forms:[
      ['Appelez une personne.','Excusez-moi, Rose.'],
      ['Expliquez la difficulté.','Je ne sais pas repasser.'],
      ['Demandez un exemple.','Vous pouvez me montrer ?'],
      ['Remerciez après l’essai.','Merci, je comprends mieux !']
    ],
    help:'Je ne sais pas… · Vous pouvez… ? · À mon tour ?',
    partner:'Rose vous demande par où commencer.',
    reply:'Par le col, c’est bien ça ?',
    cards:['Tom','Rose','Observation'],
    roles:['Vous êtes Tom. Expliquez le problème et demandez une démonstration avant votre entretien.','Vous êtes Rose. Proposez votre aide, montrez par où commencer et prévenez que le fer est chaud.'],
    observation:'Tom sait-il comment commencer et quelle précaution prendre ?',
    success:'Vous pouvez me montrer ? — Oui, on commence par le col. Attention au fer chaud ! — Merci, je regarde.',
    twistFor:'B',
    twist:'Vous partez dans dix minutes. Fixez une heure pour revenir.',
    outcome:'Je peux revenir à 18 h. Ça vous va ?',
    events:[
      'Voisine absente',
      {
        label:'Bouton perdu',
        twistFor:'A',
        twist:'Un bouton manque. Demandez le nom de la personne qui peut aider.',
        outcome:'Qui peut m’aider à recoudre un bouton ?'
      },
      {
        label:'Vêtement humide',
        twistFor:'B',
        twist:'La chemise est encore humide. Rappelez la consigne du local.',
        outcome:'Apportez une chemise sèche, s’il vous plaît.'
      }
    ],
    transfer:['À l’atelier de couture, vous ne savez pas mettre le fil sur la machine. Demandez une démonstration lente.','Excusez-moi, je ne sais pas mettre le fil. Vous pouvez me montrer doucement ?'],
    field:'Regardez l’affiche d’un atelier de réparation.',
    fieldQuestion:'À qui peut-on demander de l’aide pour un bouton ?',
    guide:{
      first:'Expliquer une difficulté.',
      second:'Demander une démonstration.',
      spot:'Comparer la chemise avant et après.',
      hear:'Identifier la première étape.',
      read:'Repérer le bon créneau.',
      teach:'Former ne et jamais.',
      check:'Vérifier le mot sous la porte.',
      props:'Une chemise et une image du fer.',
      support:'Mimer le geste sans appareil.',
      game:'Demander une étape à la fois.',
      challenge:'Modifier la disponibilité.',
      result:'Tom peut nommer la première étape.'
    },
    criteria:[
      'Explique son besoin.',
      'Demande de l’aide.',
      'Vérifie une étape.',
      'Remercie.'
    ],
    follow:'Écrivez un mot pour demander une autre démonstration.'
  },
}
