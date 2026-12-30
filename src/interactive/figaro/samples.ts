// Questions fictives de la maquette Figaro 2.1. Réservées à l’essai local.
import type { Chapter } from './catalog'

export const samples: readonly Chapter[] = [
  { domain: "fle-a1", topic: "fle-a1-l01", name: "Faire connaissance",
    units: [
      { id: "salutations", name: "Les salutations", items: [
        ["Il est 8 h. Tu salues ton professeur.",["Bonjour, Monsieur !","Bonne nuit !","À demain !","Au revoir !"],0,"Le matin, on dit « bonjour ».","La journée commence."],
        ["Tu quittes le cours. Tu revois le groupe demain.",["Enchanté !","À demain !","Bienvenue !","Bonjour !"],1,"« À demain » annonce qu’on se revoit le lendemain.","Quand revois-tu tes camarades ?"],
        ["Tu parles à un ami. Comment le tutoyer ?",["Comment allez-vous ?","Vous allez bien ?","Comment vas-tu ?","Et vous ?"],2,"Avec un ami, tu peux dire « tu ».","Entre amis, on peut parler de façon familière."],
        ["Il est 19 h. Tu arrives au restaurant.",["Bonne nuit !","À lundi !","Bon voyage !","Bonsoir !"],3,"Le soir, on peut saluer quelqu’un avec « bonsoir ».","Tu arrives en début de soirée."],
        ["Une collègue te présente son amie. Que lui dis-tu ?",["À plus tard !","Enchanté de vous rencontrer !","Bonne nuit !","Bon retour !"],1,"« Enchanté » exprime le plaisir de faire connaissance.","C’est votre première rencontre."],
        ["Tu quittes la boulangerie le matin.",["Au revoir et bonne journée !","Bienvenue chez moi !","À tout de suite, j’arrive !","Bonsoir, Madame !"],0,"« Au revoir » permet de prendre congé.","Tu pars et tu souhaites une belle journée."],
      ] },
      { id: "identite", name: "L’identité", items: [
        ["Sur le badge, tu lis « Prénom : Nora · Nom : Martin ». Quel est le nom de famille ?",["Nora","Martin","Nora Martin"],1,"Martin est le nom de famille. Nora est le prénom.","Regarde le mot après « Nom »."],
        ["« Quel âge as-tu ? » Quelle réponse convient ?",["J’ai 23 ans.","Je suis à Sion.","Je m’appelle Ali."],0,"Pour dire son âge, on utilise le verbe avoir.","Cherche une durée en années."],
        ["Lina habite à Genève. Que répond-elle à « Où habitez-vous ? »",["Je suis Lina.","J’ai 34 ans.","J’habite à Genève."],2,"On demande le lieu où vit Lina.","Le mot « où » indique un lieu."],
      ] },
      { id: "nationalites", name: "Les nationalités", items: [
        ["Complète cette phrase. « Je viens … Portugal. »",["de","du","d’"],1,"On dit « le Portugal » et « je viens du Portugal ».","Le nom du pays est masculin."],
        ["Sara est née en Italie. Elle a la nationalité …",["italienne","italien","italiens"],0,"« Nationalité » est féminin singulier. On écrit « italienne ».","Regarde le genre du mot « nationalité »."],
        ["« Tu viens … Espagne ? » Choisis la forme correcte.",["du","de","d’"],2,"On dit « d’Espagne » devant la voyelle.","Écoute le premier son du nom du pays."],
      ] },
      { id: "metiers", name: "Les métiers", items: [
        ["Noé prépare du pain dans une boulangerie. Quel est son métier ?",["Infirmier","Boulanger","Facteur"],1,"Le boulanger fabrique le pain.","Pense au nom du magasin."],
        ["Le métier de Lina est de soigner les patients à l’hôpital. Elle est …",["coiffeuse","fleuriste","infirmière"],2,"Une infirmière donne des soins aux patients.","Elle travaille dans la santé."],
        ["« Marc est vendeur. Aïcha fait le même métier. » Complète « Aïcha est … »",["vendeuse","vente","vendeur"],0,"Le féminin de « vendeur » est « vendeuse ».","Cherche le métier au féminin."],
      ] },
    ],
  },
  { domain: "fle-a1", topic: "fle-a1-l02", name: "Parler de sa famille",
    units: [
      { id: "a1-l02", name: "La famille", items: [
        ["Paul et moi avons les mêmes parents. Paul est mon …",["père","frère","fils"],1,"Paul est le fils de mes parents. C’est mon frère.","Nous sommes les enfants des mêmes parents."],
        ["Complète « Voici … sœur. »",["mon","mes","ma"],2,"« Sœur » est un nom féminin singulier. On dit « ma sœur ».","Il y a une seule sœur."],
        ["Ma mère a un fils et une fille. Je suis son fils. Qui est sa fille pour moi ?",["Ma sœur","Ma mère","Ma fille"],0,"Nous avons la même mère. Sa fille est ma sœur.","Nous sommes de la même génération."],
      ] },
      { id: "etatCivil", name: "La situation familiale", items: [
        ["« Samir et Noémie se sont mariés hier. » Aujourd’hui, ils sont …",["célibataires","mariés","divorcés"],1,"Ils se sont mariés. Ils sont mariés.","Quel événement ont-ils célébré ?"],
        ["Léa a divorcé. Elle ne s’est pas remariée. Quel mot décrit sa situation ?",["Mariée","Veuve","Divorcée"],2,"Après son divorce, Léa est divorcée.","Cherche le mot de la famille de « divorce »."],
        ["« Je n’ai jamais été marié. » Sur le formulaire, que choisir ?",["Célibataire","Divorcé","Veuf"],0,"Pour l’état civil, une personne qui ne s’est jamais mariée est célibataire.","Les deux autres situations supposent un mariage passé."],
      ] },
      { id: "parente", name: "La famille élargie", items: [
        ["Ma mère a un frère. Pour moi, il est …",["mon oncle","mon père","mon fils"],0,"Le frère de ma mère est mon oncle.","Il est de la génération de ma mère."],
        ["La fille de ma tante est …",["ma mère","ma grand-mère","ma cousine"],2,"Les enfants de ma tante sont mes cousins et mes cousines.","Elle est de ma génération."],
        ["Le père de mon père est …",["mon frère","mon grand-père","mon neveu"],1,"Le père d’un parent est un grand-père.","Remonte de deux générations."],
      ] },
    ],
  },
  { domain: "fle-a2", topic: "fle-a2-l01", name: "Je préfère acheter un lave-linge d’occasion.",
    units: [
      { id: "a2-l01", name: "Comparer deux offres", items: [
        ["L’appareil A coûte 280 francs. Le B coûte 320 francs. Quelle phrase est juste ?",["A est plus cher.","Les prix sont égaux.","A est moins cher."],2,"280 est inférieur à 320. A est moins cher.","Compare les deux prix."],
        ["Deux machines lavent chacune 7 kg. La première lave … de linge que la seconde.",["autant","moins","plus"],0,"Quand les quantités sont égales, on dit « autant de ».","Les deux poids sont identiques."],
        ["« Lave-linge d’occasion, livré gratuitement. » Que dit cette annonce ?",["Le lave-linge est neuf.","La livraison est comprise.","La machine est gratuite."],1,"Seul le transport est gratuit.","Quel service est offert ?"],
      ] },
      { id: "achatA2", name: "Acheter en magasin", items: [
        ["Tu veux connaître la durée de la garantie. Que demandes-tu ?",["Combien de temps est-il garanti ?","Quel est son prix ?","Où est la caisse ?"],0,"« Combien de temps » permet de demander une durée.","Tu cherches une durée."],
        ["« Livraison sous cinq jours. » Quand le magasin promet-il de livrer ?",["Après cinq semaines","Uniquement le cinquième jour","Dans les cinq jours"],2,"Le magasin annonce un délai maximal de cinq jours.","Cinq jours est la limite annoncée."],
        ["« Modèle épuisé. » Que signifie cette indication en magasin ?",["Le prix baisse.","Ce modèle n’est plus en stock.","Le modèle est abîmé."],1,"Un produit épuisé est indisponible.","Pense à la quantité disponible."],
      ] },
      { id: "paiementA2", name: "Choisir un moyen de paiement", items: [
        ["La vendeuse demande « Par carte ou en espèces ? » Tu as des billets. Que réponds-tu ?",["En espèces.","Par carte.","Par virement."],0,"Les billets et les pièces sont des espèces.","Tu paies avec de l’argent liquide."],
        ["« Paiement en trois fois. » Quelle est l’offre ?",["Trois produits offerts","Un seul paiement","Trois paiements séparés"],2,"Le montant est réparti sur trois paiements.","Repère le nombre de versements."],
        ["Tu veux payer plus tard sur facture. Que demandes-tu ?",["Je peux essayer la machine ?","Est-ce possible de recevoir une facture à payer ?","Est-ce le dernier modèle ?"],1,"Une facture à payer permet de régler l’achat selon le délai indiqué.","Tu veux recevoir un document pour régler ton achat."],
      ] },
    ],
  },
  { domain: "fle-b1", topic: "fle-b1-l01", name: "Les souvenirs et les récits",
    units: [
      { id: "fle-b1-l01", name: "Les souvenirs et les récits", items: [
        ["« Quand j’étais enfant, je … souvent au lac. » Quel verbe exprime l’habitude passée ?",["irai","allais","vais"],1,"L’imparfait « allais » présente une habitude dans le passé.","Le mot « souvent » marque une répétition."],
        ["« Je dormais quand le téléphone a sonné. » Quel événement interrompt l’autre ?",["Le sommeil","Le réveil programmé","La sonnerie du téléphone"],2,"La sonnerie interrompt le sommeil déjà en cours.","Repère l’événement ponctuel."],
        ["« D’abord, nous avons pris le bus. …, nous avons marché jusqu’au lac. » Quel mot indique la suite ?",["Ensuite","Autrefois","Pourtant"],0,"« Ensuite » indique l’étape suivante du récit.","Cherche un mot qui ordonne les actions."],
      ] },
    ],
  },
  { domain: "logistique-eva", topic: "300", name: "300 · Procurement Management",
    units: [
      { id: "304", name: "304 · L’identification de la livraison", items: [
        ["Sur une étiquette, quel mot désigne la personne qui reçoit le colis ?",["Expéditeur","Destinataire","Transporteur"],1,"Le destinataire reçoit le colis. L’expéditeur l’envoie.","Qui doit recevoir la livraison ?"],
        ["Quel document indique les articles que le fournisseur déclare livrer ?",["Le bon de livraison","Le plan de l’entrepôt","La liste des fournisseurs"],0,"Le bon de livraison indique les articles et les quantités annoncées.","Cherche le document qui accompagne les marchandises."],
        ["Deux commandes du même client arrivent le même jour. Quelle information les distingue ?",["Le nom du client","La date de livraison","Le numéro de commande"],2,"Chaque commande a son propre numéro.","Le client et le jour sont les mêmes."],
        ["Ton quai reçoit les colis pour Sion. L’étiquette indique Sierre. Que fais-tu avant de valider la réception ?",["Je vérifie la destination avec le responsable.","Je remplace Sierre par Sion.","Je valide la livraison pour Sion."],0,"La destination sur le colis est différente. Il faut la vérifier avant de valider.","Compare le nom des deux villes."],
        ["Le bon annonce la référence P45. Tu lis P54 sur un carton. Quelle note est exacte ?",["P45 sur le carton et P54 sur le bon.","P45 sur le bon et P54 sur le carton.","P54 sur le bon et sur le carton."],1,"Le bon annonce P45. Le carton porte P54. Il faut signaler cette différence.","Lis d’abord le bon, puis l’étiquette."],
        ["Tu dois retrouver le colis de la commande 816. Quelle étiquette choisis-tu ?",["Commande 861","Commande 618","Commande 816"],2,"Les trois chiffres de 816 sont dans le même ordre.","Compare les chiffres de gauche à droite."],
      ] },
      { id: "307", name: "307 · Contrôle sommaire et traitement des dommages", items: [
        ["Que peux-tu vérifier sans ouvrir un carton fermé ?",["Le nombre exact de pièces à l’intérieur","Le fonctionnement de chaque article","L’état extérieur du carton"],2,"Tu peux voir si le carton est déchiré, mouillé ou écrasé.","Regarde ce qui est visible à l’arrivée."],
        ["Quel détail permet de retrouver le colis abîmé dans un lot de cartons identiques ?",["La référence unique du colis","La couleur commune des cartons","Le nombre total de cartons"],0,"La référence unique permet de retrouver le bon colis dans le lot.","Cherche une information propre à un seul carton."],
        ["Un indicateur de choc est déclenché sur une caisse. Que sais-tu avec certitude ?",["Tout le contenu est cassé.","L’indicateur a signalé un choc.","Le contenu est intact."],1,"Le signal justifie un contrôle. Il ne suffit pas pour connaître l’état du contenu.","Distingue le signal de l’état réel des articles."],
        ["Le coin du carton B4 est mouillé. Le carton reste fermé. Quel constat écris-tu ?",["Les pièces de B4 sont à jeter.","Le conducteur a mouillé B4.","Un coin du carton B4 est mouillé."],2,"Tu notes le défaut visible et le numéro du carton. La cause reste inconnue.","Écris seulement ce que tu vois."],
        ["Le colis R8 est écrasé. Le responsable demande une photo qui identifie le colis et le défaut. Que photographies-tu ?",["L’étiquette R8 et la partie écrasée","L’étiquette R8 seule","La partie écrasée seule"],0,"La photo doit montrer quel colis est concerné et où il est abîmé.","Relis les deux éléments demandés."],
        ["Un carton est déchiré. Le site exige un contrôle avant sa mise en stock. Quelle action respecte cette règle ?",["Je le range avec les cartons acceptés.","Je le signale et le garde en attente du contrôle.","Je le prépare pour une commande."],1,"Le carton doit attendre la décision du responsable avant d’être utilisé.","Quelle étape est obligatoire avant le rangement ?"],
      ] },
      { id: "308", name: "308 · Les contrôles de quantités", items: [
        ["Le bon indique une quantité en pièces. Tu as compté des cartons. Que faut-il faire avant de comparer ?",["Comparer le nombre de cartons au nombre de pièces.","Déterminer combien de pièces contiennent les cartons.","Comparer le poids des cartons au nombre de pièces."],1,"Les deux quantités doivent être exprimées en pièces.","Vérifie l’unité sur le bon."],
        ["Lors d’une pesée, que désigne la tare ?",["La masse de l’emballage vide","La masse du contenu seul","La masse de l’ensemble fermé"],0,"La tare correspond à l’emballage vide. On la retire pour obtenir la masse du contenu.","Imagine le carton une fois les articles retirés."],
        ["Tu connais la masse totale de vis identiques, sans emballage. Quelle donnée te manque pour calculer leur nombre ?",["La longueur du carton","Le prix des vis","La masse d’une vis"],2,"En divisant la masse totale des vis par celle d’une vis, tu obtiens leur nombre.","Quelle mesure peux-tu faire sur une seule vis ?"],
        ["Tu comptes 5 boîtes de 8 stylos chacune. Combien de stylos as-tu reçus ?",["13 stylos","40 stylos","48 stylos"],1,"5 × 8 = 40. Les cinq boîtes contiennent 40 stylos.","Chaque boîte contient le même nombre de stylos."],
        ["Le bon annonce 60 pièces. Tu en comptes 54. Combien de pièces manquent ?",["6 pièces","14 pièces","114 pièces"],0,"60 − 54 = 6. Il manque 6 pièces.","Retire la quantité comptée de la quantité prévue."],
        ["Un carton plein pèse 900 g. Le carton vide pèse 100 g. Combien pèse le contenu seul ?",["1 000 g","900 g","800 g"],2,"900 g − 100 g = 800 g. Le contenu pèse 800 g.","Retire le poids de l’emballage."],
      ] },
    ],
  },
  { domain: "logistique-pq", topic: "sta1", name: "STA I · Réception des marchandises",
    context: "Au quai 2, une palette stable de cahiers arrive. Un carton est déchiré. Le site exige de bloquer les colis endommagés avant toute mise en stock.",
    units: [
      { id: "c17", name: "La palette abîmée", items: [
        ["Le carton est déchiré. Que fais-tu en premier ?",["Tu ranges le lot","Tu masques la déchirure","Tu arrêtes le rangement et signales le défaut","Tu jettes le carton"],2,"Suspendre le rangement évite de distribuer un colis non contrôlé.","Le site impose un blocage en cas de dommage."],
        ["Le quai est sécurisé. Quel repère relèves-tu pour retrouver ce carton ?",["La couleur du camion","Le numéro du colis sur son étiquette","Le prénom du chauffeur","La marque du transpalette"],1,"Le numéro du colis relie la réserve au bon en cause.","Il faut pouvoir relier le défaut à un colis précis."],
        ["L’étiquette porte le numéro C17. Les cahiers sont visibles. Que notes-tu ?",["C17 déchiré, cahiers visibles","Tous les cahiers sont perdus","Le conducteur a déchiré C17","Commande incomplète"],0,"On ignore encore la cause du dommage et l’état des cahiers.","Reste sur les faits observés."],
        ["Le responsable autorise le déplacement de C17. Quelle destination choisis-tu ?",["Le stock disponible","Le départ des commandes","Le rayon des cahiers","La zone des colis bloqués"],3,"Le colis reste à part tant que le responsable ne l’a pas libéré.","C17 attend un contrôle."],
        ["C17 est isolé. Le logiciel te propose quatre statuts. Lequel sélectionnes-tu ?",["Disponible","Bloqué pour contrôle","Expédié","Détruit"],1,"Le statut bloqué empêche une allocation à une commande.","La décision finale sur C17 reste à prendre."],
        ["Tu passes le relais. Quel message envoies-tu à l’équipe suivante ?",["Tout est en stock.","La palette est perdue.","C17 déchiré, en zone bloquée, contrôle à faire.","Le fournisseur a remplacé C17."],2,"La référence, le défaut, le lieu et le contrôle en attente permettent de reprendre le travail.","Ton collègue doit localiser le colis et connaître la suite."],
      ] },
    ],
  },
  { domain: "logistique-pq", topic: "sta2", name: "STA II · Gestion des marchandises",
    context: "Tu contrôles les lampes L5 à la place B2. L’écran indique 24 lampes. Compte en pièces. En cas d’écart, le site exige un deuxième comptage avant le signalement au responsable.",
    units: [
      { id: "lampes", name: "L’inventaire des lampes", items: [
        ["À la place B2, tu trouves 2 boîtes ouvertes de lampes L5. Que notes-tu sur la feuille de comptage ?",["Le nombre de boîtes","Le nombre de lampes L5 comptées","La quantité annoncée à l’écran"],1,"La consigne demande de compter les lampes une par une.","Relis l’unité demandée pour l’inventaire."],
        ["Tu comptes 22 lampes L5 à la place B2. L’écran en indique 24. Que fais-tu maintenant ?",["Je remplace 24 par 22 à l’écran.","Je valide les 24 lampes.","Je recompte les lampes L5 à la place B2."],2,"Les deux quantités sont différentes. Le site demande de compter une deuxième fois.","Relis la règle prévue en cas d’écart."],
        ["Le deuxième comptage confirme 22 lampes L5 au lieu de 24. Quel message envoies-tu au responsable ?",["B2, lampes L5. 22 comptées deux fois, 24 à l’écran. Il en manque 2.","B2, lampes L5. 24 comptées, 22 à l’écran. Il y en a 2 de trop.","B2, lampes L5. 24 comptées, aucun écart."],0,"Le message indique la place, la référence, les deux quantités et l’écart constaté.","Distingue le nombre compté de celui affiché."],
      ] },
    ],
  },
  { domain: "algèbre", topic: "comparaison", name: "Comparaison",
    units: [
      { id: "nombres-comparer", name: "Comparer", items: [
        ["Quel nombre est supérieur à 36 ?",["29","36","42"],2,"42 est plus grand que 36.","Compare les dizaines."],
        ["Quel nombre est inférieur à 58 ?",["48","58","68"],0,"48 a une dizaine de moins que 58.","Compare les chiffres des dizaines."],
        ["Lequel est le plus grand ?",["91","97","94"],1,"Les trois nombres ont 9 dizaines. 7 est le plus grand chiffre des unités.","Regarde les unités."],
      ] },
    ],
  },
  { domain: "algèbre", topic: "addition", name: "Additions",
    units: [
      { id: "addition-ligne", name: "En ligne", items: [
        ["Combien font 18 + 7 ?",["24","25","26"],1,"18 + 2 = 20, puis 20 + 5 = 25.","Complète la dizaine."],
        ["Combien font 36 + 14 ?",["50","40","51"],0,"36 + 10 = 46, puis 46 + 4 = 50.","Ajoute les dizaines puis les unités."],
        ["Combien font 27 + 35 ?",["52","62","72"],1,"27 + 30 = 57, puis 57 + 5 = 62.","Ajoute 30 puis 5."],
      ] },
    ],
  },
  { domain: "géométrie", topic: "figures", name: "Formes",
    units: [
      { id: "figures-nommer", name: "Nommer des figures", items: [
        ["Quelle figure a trois côtés ?",["Le rectangle","Le triangle","Le carré"],1,"Un triangle a trois côtés.","Le nom commence par « tri »."],
        ["Quelle figure a quatre côtés égaux et quatre angles droits ?",["Un cercle","Un triangle","Un carré"],2,"Un carré a quatre côtés égaux et quatre angles droits.","Cherche une forme comme une case de quadrillage."],
        ["Quelle figure n’a aucun sommet ?",["Un cercle","Un carré","Un triangle"],0,"La ligne du cercle tourne sans faire de coin.","Cherche la figure toute ronde."],
      ] },
    ],
  },
  { domain: "géométrie", topic: "perimetres", name: "Périmètres",
    units: [
      { id: "perimetres-carre", name: "Carré", items: [
        ["Un carré a un côté de 6 cm. Quel est son périmètre ?",["12 cm","36 cm","24 cm"],2,"4 × 6 cm = 24 cm.","Compte les quatre côtés."],
        ["Un carré a un côté de 9 m. Quel est son périmètre ?",["36 m","18 m","81 m"],0,"4 × 9 m = 36 m.","Ajoute quatre fois la longueur du côté."],
        ["Une nappe carrée mesure 50 cm de côté. Quelle longueur de ruban faut-il pour en faire le tour ?",["100 cm","200 cm","250 cm"],1,"4 × 50 cm = 200 cm.","Le tour du carré est son périmètre."],
      ] },
    ],
  },
  { domain: "tcf-csc", topic: "tcf-ce", name: "Compréhension écrite",
    units: [
      { id: "tcf-ce-ex-2", name: "S’orienter, temps", items: [
        ["« Le cours est reporté à vendredi. » Quel jour a lieu le cours ?",["Mardi","Vendredi","Jeudi"],1,"Le nouveau jour est vendredi.","Lis la fin de la phrase."],
        ["« Bibliothèque fermée le lundi. » Quel jour faut-il éviter ?",["Lundi","Mardi","Mercredi"],0,"Le lundi, la bibliothèque est fermée.","Repère le jour de fermeture."],
        ["« Rendez-vous au guichet à 8 h 15. » À quelle heure faut-il venir ?",["À 8 h","À 8 h 50","À 8 h 15"],2,"Le rendez-vous est fixé à huit heures et quart.","Lis les chiffres après le mot « à »."],
      ] },
    ],
  },
  { domain: "tcf-cfr", topic: "tcf-ce", name: "Compréhension écrite",
    units: [
      { id: "tcf-ce-ex-4", name: "S’informer", items: [
        ["« En cas de retard, prévenez le secrétariat. » Votre bus est bloqué. Que devez-vous faire ?",["Appeler le secrétariat","Attendre le lendemain","Rentrer chez vous"],0,"L’avis demande de signaler le retard.","Cherchez qui doit être informé."],
        ["« Piscine ouverte du mardi au samedi inclus. » Quel jour peut-on nager ?",["Dimanche","Lundi","Samedi"],2,"Le samedi est compris dans les jours d’ouverture.","Le mot « inclus » compte le dernier jour."],
        ["« Les inscriptions se font exclusivement en ligne. » Comment envoyer la demande ?",["Par la poste","Sur Internet","Au guichet"],1,"Exclusivement signifie « uniquement ».","Repérez le moyen indiqué."],
      ] },
    ],
  },
  { domain: "tcm-csc", topic: "tcm-csc-test", name: "Test CSC",
    units: [
      { id: "tcm-csc-ex04", name: "Suites avec indication", items: [
        ["Continue de 5 en 5. Après 5, 10 et 15, quel nombre vient ensuite ?",["16","18","20"],2,"On ajoute 5 à chaque nombre.","Calcule 10 moins 5."],
        ["Continue de 2 en 2. Après 12, 14 et 16, quel nombre vient ensuite ?",["18","19","20"],0,"16 + 2 = 18.","Ajoute deux unités."],
        ["Recule de 10 en 10. Après 60, 50 et 40, quel nombre vient ensuite ?",["20","30","50"],1,"40 − 10 = 30.","Enlève une dizaine."],
      ] },
    ],
  },
  { domain: "tcm-cfr", topic: "tcm-cfr-test", name: "Test CFR",
    units: [
      { id: "tcm-cfr-ex04", name: "Comparer des décimaux", items: [
        ["Complète 2,5 … 2,05.",["<","=",">"],2,"2,50 est supérieur à 2,05.","Écris les deux nombres avec deux chiffres après la virgule."],
        ["Complète 0,8 … 0,80.",["=",">","<"],0,"Ajouter un zéro à droite de 8 après la virgule ne change pas la valeur.","Écris 0,8 en centièmes."],
        ["Complète 4,09 … 4,9.",[">","<","="],1,"4,09 est inférieur à 4,90.","Compare les dixièmes."],
      ] },
    ],
  },
  { domain: "logistique-eva", topic: "reception", name: "La réception",
    context: "Le bon de livraison indique 8 cartons de 12 pièces. À la réception, tu trouves 7 cartons intacts et un carton vide.",
    units: [
      { id: "mixte", name: "Théorie, calculs et décisions", items: [
        ["Quel document indique ce que le fournisseur déclare avoir envoyé ?",["La fiche de stock","Le bon de livraison","Le plan de rangement","La liste des prix"],1,"Le bon de livraison décrit le contenu annoncé de cet envoi.","Cherche le document qui accompagne la marchandise."],
        ["Quel contrôle porte sur le nombre de pièces reçues ?",["Le contrôle quantitatif","Le contrôle des couleurs","Le contrôle de la température","Le contrôle des défauts"],0,"Le contrôle quantitatif compare les quantités reçues et annoncées.","Pense au mot « quantité »."],
        ["Combien de pièces le bon annonce-t-il ?",["20 pièces","84 pièces","96 pièces","108 pièces"],2,"8 × 12 = 96 pièces annoncées.","Multiplie le nombre de cartons annoncés par leur contenu."],
        ["Chaque carton intact contient 12 pièces. Combien de pièces as-tu reçues ?",["96 pièces","12 pièces","72 pièces","84 pièces"],3,"7 × 12 = 84 pièces reçues. Le carton vide ne contient aucune pièce.","Seuls les cartons pleins comptent."],
        ["Le livreur attend. Quelle remarque notes-tu sur le bon avant de signer ?",["Livraison complète","Un carton vide, 12 pièces manquantes","Huit cartons manquants","Sept cartons vides"],1,"Le nombre de cartons est correct. Il manque le contenu d’un carton.","Décris précisément le constat."],
        ["Ton responsable a validé les 84 pièces reçues. Quelle opération fais-tu ?",["Entrer 84 pièces et signaler l’écart","Entrer 96 pièces","Retirer 12 pièces du stock précédent","Supprimer la commande"],0,"Le stock reflète les 84 pièces admises. La différence reste documentée.","Enregistre la quantité réellement acceptée."],
      ] },
    ],
  },
]
