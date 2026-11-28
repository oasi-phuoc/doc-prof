import type { LogistiqueUnit } from '../approved-banks'

export const module100 = [
  {
    "id": "log-100-theorie-source",
    "kind": "theorie",
    "blocks": [
      {
        "kind": "heading",
        "text": "Introduction aux modules de logistique",
        "sub": false
      },
      {
        "kind": "heading",
        "text": "Objectifs",
        "sub": false
      },
      {
        "kind": "list",
        "items": [
          "Identifier le module du thème Fondations utile pour une tâche de l’entrepôt.",
          "Distinguer le mouvement d’une marchandise et l’information qui le décrit.",
          "Organiser une courte révision à partir d’un planning et des compétences à travailler.",
          "Utiliser un énoncé et son corrigé pour vérifier ce que vous savez faire."
        ]
      },
      {
        "kind": "heading",
        "text": "1. Du quai au destinataire",
        "sub": false
      },
      {
        "kind": "image",
        "src": "/assets/logistique/100/100/commun/log-100-parcours-colis-schema-v001-archive.webp",
        "alt": "Recevoir, identifier, stocker puis expédier un colis, en enregistrant les informations utiles.",
        "caption": "Le mouvement du colis est suivi par des informations à chaque étape."
      },
      {
        "kind": "paragraph",
        "text": "Un colis arrive au quai. Vous contrôlez sa référence et sa quantité, puis vous relevez son état. Après le contrôle, vous identifiez le colis et lui attribuez un emplacement. Lorsqu’une commande est prête, vous le prélevez, le remettez au transporteur et enregistrez le départ selon la procédure du site."
      },
      {
        "kind": "paragraph",
        "text": "Le {g}flux de marchandises{/g} correspond aux déplacements physiques. Le {g}flux d’informations{/g} regroupe les données qui les accompagnent. Exemple simple, lorsqu’un carton change de rayon, le carton se déplace et le relevé d’emplacement indique son nouveau rayon."
      },
      {
        "kind": "paragraph",
        "text": "Les décisions de stockage et de manutention dépendent des propriétés de la marchandise. Les documents et les informations nécessaires à la tâche doivent être accessibles aux personnes habilitées. Les déchets du poste suivent les filières prévues par le site."
      },
      {
        "kind": "heading",
        "text": "2. Quel module consulter ?",
        "sub": false
      },
      {
        "kind": "table",
        "headers": [
          "Code",
          "Question de travail",
          "Module"
        ],
        "rows": [
          [
            "101",
            "Comment les échanges et les transports se sont-ils organisés dans le temps ?",
            "Histoire de la logistique"
          ],
          [
            "102",
            "Comment les acteurs et les processus s’organisent-ils ?",
            "Structure de la logistique"
          ],
          [
            "103",
            "Quel résultat vise la tâche et comment le vérifier ?",
            "Tâches et objectifs"
          ],
          [
            "104",
            "Dans quel ordre le produit et ses informations circulent-ils ?",
            "Flux de marchandises"
          ],
          [
            "105",
            "Quelles propriétés du produit influencent son stockage ?",
            "Marchandises"
          ]
        ]
      },
      {
        "kind": "table",
        "headers": [
          "Code",
          "Question de travail",
          "Module"
        ],
        "rows": [
          [
            "106",
            "Quelles filières de tri s’appliquent en Suisse ?",
            "Élimination des déchets CH"
          ],
          [
            "107",
            "Comment éviter, réemployer ou orienter un déchet ?",
            "Élimination des déchets, continuum"
          ],
          [
            "108",
            "Comment comparer les effets ou les résultats environnementaux ?",
            "Élimination des déchets globale"
          ],
          [
            "109",
            "Qui doit accéder à l’information et comment la protéger ?",
            "Protection des données et sécurité de l’information"
          ],
          [
            "110",
            "Comment organiser les emplacements et les mouvements de stock ?",
            "Définition de la gestion d’entrepôt"
          ]
        ]
      },
      {
        "kind": "paragraph",
        "text": "Vous pouvez mobiliser plusieurs modules pour une situation. Par exemple, la réception d’une marchandise fragile demande de connaître ses propriétés (105), de comprendre son parcours (104) et de choisir un emplacement adapté (110)."
      },
      {
        "kind": "heading",
        "text": "3. Organiser votre révision",
        "sub": false
      },
      {
        "kind": "list",
        "items": [
          "1. Choisissez une tâche concrète. Exemple, expliquer à un collègue comment un colis arrive en stock.",
          "2. Repérez les modules qui répondent à la question. Commencez par la notion qui vous manque pour expliquer la tâche.",
          "3. Fixez une durée pour la lecture, un exercice et la correction. Vérifiez que la somme entre dans la plage horaire choisie.",
          "4. Écrivez ce que vous pouvez expliquer seul et un point à retravailler."
        ]
      },
      {
        "kind": "table",
        "headers": [
          "Support",
          "Utilisation"
        ],
        "rows": [
          [
            "Théorie",
            "Relever les étapes et les notions essentielles"
          ],
          [
            "Glossaire",
            "Clarifier un mot employé sur une fiche ou au poste"
          ],
          [
            "Vérification des connaissances",
            "Répondre de mémoire, puis comparer avec le corrigé"
          ],
          [
            "Mathématiques",
            "Montrer les données, l’opération, le résultat et l’unité"
          ],
          [
            "Mise en situation",
            "Proposer une action et la justifier d’après le contexte"
          ]
        ]
      },
      {
        "kind": "heading",
        "text": "4. Contrôler votre réponse",
        "sub": false
      },
      {
        "kind": "paragraph",
        "text": "Dans une situation de travail, consignez ce que vous avez observé, la décision prise et la personne qui doit poursuivre le dossier. Dans un exercice, comparez vos résultats au corrigé et relevez la différence. Si votre réponse suit un raisonnement valable mais diffère du modèle, vérifiez les données et le périmètre avant de conclure."
      }
    ],
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-glossaire-reconstitue",
    "kind": "glossaire",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "{g}compétence{/g} — Capacité à mobiliser des connaissances et des gestes pour accomplir une tâche."
      },
      {
        "kind": "paragraph",
        "text": "{g}corrigé{/g} — Réponse expliquée qui permet de contrôler le résultat et le raisonnement."
      },
      {
        "kind": "paragraph",
        "text": "{g}destinataire{/g} — Personne ou organisation à qui l’envoi est remis."
      },
      {
        "kind": "paragraph",
        "text": "{g}emplacement{/g} — Place identifiée où une marchandise peut être stockée."
      },
      {
        "kind": "paragraph",
        "text": "{g}expédition{/g} — Activité qui prépare et remet une marchandise pour son transport."
      },
      {
        "kind": "paragraph",
        "text": "{g}flux de marchandises{/g} — Déplacement physique des matières, des produits et des colis."
      },
      {
        "kind": "paragraph",
        "text": "{g}flux d’informations{/g} — Circulation des données qui permettent d’organiser et de suivre le travail."
      },
      {
        "kind": "paragraph",
        "text": "{g}habilitation{/g} — Autorisation de réaliser une tâche ou d’accéder à une information dans un périmètre défini."
      },
      {
        "kind": "paragraph",
        "text": "{g}module{/g} — Partie du cours consacrée à un ensemble de notions et de tâches liées."
      },
      {
        "kind": "paragraph",
        "text": "{g}planning{/g} — Organisation des activités, des personnes et des horaires."
      },
      {
        "kind": "paragraph",
        "text": "{g}prélèvement{/g} — Retrait de marchandises du stock pour satisfaire un besoin."
      },
      {
        "kind": "paragraph",
        "text": "{g}réception{/g} — Étape au cours de laquelle les marchandises entrantes sont reçues et contrôlées."
      },
      {
        "kind": "paragraph",
        "text": "{g}traçabilité{/g} — Possibilité de retrouver les informations relatives à une marchandise et à son parcours."
      }
    ],
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-maths-origine-1",
    "kind": "maths",
    "prompt": "Vous avez 45 minutes pour réviser. Vous passez 12 minutes à lire un module et 18 minutes à résoudre un exercice. Combien de minutes reste-t-il pour la correction ?",
    "answer": "Il reste 15 minutes.",
    "calculation": "45 − (12 + 18) = 15 min.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-maths-origine-2",
    "kind": "maths",
    "prompt": "Deux apprentis contrôlent 16 colis chacun. Une collègue en contrôle 8. Combien de colis l’équipe contrôle-t-elle ?",
    "answer": "L’équipe contrôle 40 colis.",
    "calculation": "2 × 16 + 8 = 40 colis.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-maths-origine-3",
    "kind": "maths",
    "prompt": "Une révision commence à 13 h 35. Vous lisez 20 minutes, faites une pause de 5 minutes, puis corrigez un exercice pendant 25 minutes. À quelle heure finissez-vous ?",
    "answer": "La révision se termine à 14 h 25.",
    "calculation": "20 + 5 + 25 = 50 min. 13 h 35 + 50 min = 14 h 25.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-maths-origine-4",
    "kind": "maths",
    "prompt": "Sur 24 minutes de révision, vous consacrez un quart au glossaire. Combien de minutes consacrez-vous au glossaire et combien en reste-t-il ?",
    "answer": "Six minutes pour le glossaire et 18 minutes pour la suite.",
    "calculation": "24 ÷ 4 = 6 min. 24 − 6 = 18 min.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-maths-origine-5",
    "kind": "maths",
    "prompt": "Deux séances durent respectivement 35 et 45 minutes. Vous réservez 20 % de l’ensemble à la correction. Calculez la durée de la correction.",
    "answer": "La correction prend 16 minutes.",
    "calculation": "(35 + 45) × 0,20 = 16 min.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC"
    ]
  },
  {
    "id": "log-100-verification-origine-1",
    "kind": "verification",
    "prompt": "Quel module consulter pour choisir où stocker un produit fragile selon ses propriétés ?",
    "answer": "Le module 105 « Marchandises ».",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-verification-origine-2",
    "kind": "verification",
    "prompt": "Quel module explique les emplacements et les mouvements de stock ?",
    "answer": "Le module 110 « Définition de la gestion d’entrepôt ».",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-verification-origine-3",
    "kind": "verification",
    "prompt": "Un colis passe du quai au rayon B et le nouvel emplacement est enregistré. Identifiez le flux de marchandises et le flux d’informations.",
    "answer": "Le déplacement du colis est le flux de marchandises. L’enregistrement du rayon B est le flux d’informations.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-verification-origine-4",
    "kind": "verification",
    "prompt": "Dans quel module chercher à qui l’on peut transmettre les coordonnées d’un destinataire ?",
    "answer": "Le module 109 « Protection des données et sécurité de l’information », puis la procédure d’accès du site.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-verification-origine-5",
    "kind": "verification",
    "prompt": "À quoi sert le corrigé après avoir terminé un exercice ?",
    "answer": "À comparer le résultat et le raisonnement avec un modèle, puis à repérer ce qui reste à retravailler.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-verification-origine-6",
    "kind": "verification",
    "prompt": "Donnez un exemple de tâche qui combine le module 105 et le module 110.",
    "answer": "Choisir l’emplacement d’un article fragile en tenant compte de ses propriétés et de la place disponible.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-situation-origine-1",
    "kind": "situation",
    "prompt": "Un colis arrive au quai. La référence est lisible, mais l’emballage est abîmé. Donnez deux actions avant son rangement et indiquez ce que vous notez.",
    "answer": "Contrôler la référence et l’état, signaler l’écart avant rangement selon la procédure et noter la référence, la date et le dommage observé.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-situation-origine-2",
    "kind": "situation",
    "prompt": "Vous avez 30 minutes pour réviser les flux de marchandises. Choisissez un module et proposez trois plages de travail avec leur durée.",
    "answer": "Consulter le module 104. Exemple : 10 minutes de lecture, 12 minutes d’exercice et 8 minutes de correction, soit 30 minutes.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-situation-origine-3",
    "kind": "situation",
    "prompt": "Vous déplacez un colis du rayon A au rayon B. Après le mouvement, le système indique encore A. Décrivez l’écart et proposez une action.",
    "answer": "Le mouvement physique et le relevé diffèrent. Vérifier la référence et l’emplacement réel, puis mettre à jour l’information ou signaler l’écart selon la procédure.",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  },
  {
    "id": "log-100-situation-origine-4",
    "kind": "situation",
    "prompt": "Une équipe reçoit des cartons vides et souhaite réduire ses déchets. Citez deux modules utiles et une question à poser pour chacun.",
    "answer": "106 : quelle filière accepte ce carton ? 107 : comment l’éviter ou le réemployer avant de l’orienter vers une filière ?",
    "module": "100",
    "revision": "100-v001",
    "approvedFor": [
      "CFC",
      "AFP"
    ]
  }
] satisfies readonly LogistiqueUnit[]
