# Plan de refonte des exercices de grammaire FLE

**Document historique.** Pour la nouvelle refonte des exercices FLE, consulter le [cahier des charges](refonte-exercices-fle.md) et la [matrice par sous-thème et notion](matrice-refonte-exercices-fle.csv).

Pour toute création ou modification en FLE A1, A2 et B1, appliquer la [charte commune des exercices](impression-fle.md#charte-commune-des-exercices). La consigne, les exemples, les dialogues et les réponses emploient la même police et le même corps de 14 pt.

**Refonte clôturée après le lot 4.** Les 81 parcours A1, les 55 parcours A2 et les 22 notions B1 réunissent 7 900 situations de grammaire. Le lot 5 de vérification en classe a été retiré sans être réalisé. La [compréhension écrite A1 et A2](lectures-fle.md) est suivie séparément.

Périmètre du générateur au commit `5d11d04aa75` · **FLE A1, A2 et B1**. La refonte couvre les exercices de la partie **Grammaire**, les parcours par sous-thème et leur reprise dans les dossiers. Les tâches d’écoute, de lecture, d’oral et d’écrit servent au réemploi quand elles travaillent la notion de la leçon. L’ordre des leçons et les intitulés suivants sont ceux du générateur.

**Lot 1 intégré** · 500 situations originales dans dix banques. [Suivi par sous-thème et contrôles](taches-refonte-fle.md#grammaire--lot-1)

**Lot 2 intégré · A1** · Les 81 parcours disposent chacun de 50 situations. Les 33 séries de leçon et les 62 banques du catalogue sont contrôlées séparément. [Suivi et limites des contrôles](taches-refonte-fle.md#grammaire--lot-2) · [Exemples corrigés par sous-thème](exercices-a1-par-sous-theme.md)

**Lot 3 intégré · A2** · Les 55 parcours disposent chacun de 50 situations. Les 24 séries de leçon et les 47 banques du catalogue ont été vérifiées séparément. [Suivi et limites des contrôles](taches-refonte-fle.md#grammaire--lot-3) · [Exemples corrigés par sous-thème](exercices-a2-par-sous-theme.md)

**Lot 4 intégré · B1** · Les 22 fiches de règle disposent chacune de 50 situations. Les 55 banques de la bibliothèque et des leçons proposent de 50 à 110 entrées. [Suivi et limites des contrôles](taches-refonte-fle.md#grammaire--lot-4) · [Inventaire et corrigés par notion](exercices-b1-par-notion.md)

## État du générateur avant la refonte

| Niveau | Leçons | Notions de référence | Parcours par sous-thème | Banques d’entraînement reliées au catalogue |
| --- | ---: | ---: | ---: | ---: |
| A1 | 24 | 31 | 81 | 62 |
| A2 | 24 | 24 | 55 | 47 |
| B1 | 15 | 22 | Entraînements par notion | 55 |

Le comptage des banques du catalogue se fait par **identifiant d’activité et niveau**, en réunissant les rattachements des notions et les compléments de la partie Grammaire. Les nombres de parcours, de notions et de banques mesurent des éléments différents. Les guides, les fiches de théorie et les titres du menu peuvent servir à plusieurs tâches. [Rattachements par fiche](../../src/grammaire/theory/fle/entrainements.json) · [Compléments des leçons](../../src/fle/grammar-paths.json) · [Registre des banques](../../src/grammaire/curriculum/registry.ts)

- **Parcours A1 et A2.** Le parcours commun propose 16 formats, de G01 à G16. Les sous-thèmes disposent aussi de progressions adaptées. En A1, 76 sous-thèmes fournissent cinq énoncés de base et cinq en fournissent six. En A2, chacun fournit cinq énoncés de base. Plusieurs formats partagent ces énoncés. Les transformations ont deux modèles par sous-thème et la production libre un scénario de départ. C’est la première source à enrichir. [Parcours A1](exercices-fle-a1.md) · [Parcours A2](exercices-fle-a2.md) · [Rendu des exercices](../../src/fle/entrainement/Grammaire.tsx)
- **Séries de leçon et exercices ciblés.** Certains ensembles affichent déjà 50 entrées. Dans les séries de leçon A2, cinq formulations combinées à dix repères produisent 50 lignes. Par exemple, le passé récent réutilise la même annonce avec différents trajets ou actions. En A1, les séries de date, d’heure, de portrait, du corps et de météo comportent aussi des substitutions de noms, de villes ou de valeurs. Il faut relire ces séries selon le critère de diversité ci-dessous. Les banques rédigées peuvent fournir des phrases de départ après la même relecture. [Séries A2](../../src/fle/a2/grammar.ts) · [Exemples A1](../../src/fle/parcours/notions.ts) · [Sélection des phrases](../../src/fle/enchante/bank.ts)
- **B1.** Les 15 leçons offrent la règle en situation et des entraînements. Les 55 banques du registre contiennent 50 ou 60 unités chacune et treize notions ont une fiche de référence supplémentaire. Ces nombres donnent le volume disponible. La vérification des scénarios, des formulations proches et des corrigés se fera banque par banque. [Programme B1](programme-b1.md) · [Règles en situation](../../src/fle/b1/programme.ts)

## Exigence pour chaque banque

**Valider au moins 50 phrases réellement distinctes pour chaque banque d’exercices de grammaire.** Chaque phrase est rédigée avec une situation précise et fait travailler l’objectif de la banque. Les banques présentées séparément à l’enseignant doivent chacune atteindre le minimum. Un même objectif de travail peut utiliser une seule banque et plusieurs présentations, comme le QCM et la phrase à écrire. Une activité qui enseigne une autre opération, par exemple corriger une erreur ou transformer une phrase, a sa propre banque si elle est proposée séparément.

Une phrase constitue un cas distinct quand son action, le besoin du locuteur ou la situation change réellement. Varier aussi les sujets, verbes, positions de la forme cible et types de phrase quand la notion s’y prête. Répartir la banque entre plusieurs contextes, par exemple l’école, les transports, les achats, les loisirs, le travail et les démarches. Dans un sous-thème comme le cabinet médical, varier le motif de la visite, la personne à qui l’on parle, le support et la décision à prendre. Les situations restent liées à la notion et au niveau.

Une même phrase utilisée en QCM, en texte à trous, en dictée ou dans les deux versions d’une fiche compte une fois. La phrase de départ et sa transformation corrigée constituent un seul cas. Un dialogue fournit un cas par réplique cible seulement si chaque réplique évaluée représente une action distincte. Les permutations de choix, les distracteurs, les noms, les nombres, les genres et les lieux remplacés ne créent aucun cas supplémentaire à eux seuls. En production libre, chaque situation de départ comporte une phrase cible dans le corrigé. Plusieurs réponses plausibles de l’élève comptent pour le même cas.

| Exemple inédit · A1, `ne… pas` | Action et contexte |
| --- | --- |
| Le bus ne s’arrête pas devant l’école. | Expliquer un changement d’arrêt. |
| Tu n’as pas besoin de ticket pour entrer. | Rassurer quelqu’un à l’entrée d’une fête. |
| Je ne mets pas de sucre dans mon thé. | Donner une préférence au café. |
| Nous ne pouvons pas prêter la salle ce soir. | Répondre à une demande de réservation. |

Une phrase comme « Le bus ne s’arrête pas devant la gare » serait une variante du premier cas si rien d’autre ne change. Pour produire un autre cas, faire changer l’action ou le problème, par exemple « Je ne trouve pas mon billet dans l’application » lors d’un contrôle.

## Formats et progression

Le parcours garde ses formats G01–G16 et la possibilité de choisir une séance courte. Chaque sous-thème commence par une consigne courte, un exemple résolu et une cible visible. Les tâches guidées s’allègent ensuite jusqu’au réemploi. Les formats illustrés utilisent une scène quand elle aide à comprendre le référent, le lieu, le geste ou la situation. Une frise, un plan, une vignette ou un message court peut mieux correspondre à certains objectifs. Les choix imagés affichent des visuels individuels, avec des objets sur fond transparent lorsque le travail porte sur un objet isolé. Vérifier le résultat en impression et rendre l’indice lisible aussi en noir et blanc. [Charte d’images FLE](charte-images-fle.md)

| Famille d’exercices | Formats déjà proposés ou à étoffer | Applications |
| --- | --- | --- |
| Observer et repérer | G01–G02 · règle en contexte, forme à entourer, repère dans le texte | Souligner le groupe repris par un pronom, repérer l’indice de temps ou l’interlocuteur à qui on dit `vous`. |
| Choisir et associer | G03–G05 · QCM de formes, association, vrai ou faux avec correction | Relier un panneau à sa consigne, choisir entre deux temps dans un mini-récit, associer une réponse à une question. |
| Construire et corriger | G06–G09 · remise en ordre, texte à trous, correction, dictée | Reconstruire une interrogation, remettre le pronom à sa place, corriger l’accord dans un message et écrire la phrase dictée. |
| Comparer et transformer | G10–G12 · deux formes en regard, transformation guidée puis autonome | Passer de `tu` à `vous`, relier avec `qui` ou `que`, transformer un récit au discours indirect. Les deux versions restent liées au même cas. |
| Réutiliser et vérifier | G13–G16 · dialogue, production, mémoire, rappel | Répondre à une invitation, annoncer un retard, expliquer le changement d’un projet. Le bilan s’appuie sur des énoncés nouveaux et restitue un exemple oral ou écrit. |

Pour un QCM fermé, rédiger des choix plausibles en lien avec une erreur fréquente et préciser le contexte pour qu’une seule réponse convienne. Pour une transformation, indiquer le changement demandé et ce qui doit être conservé. Pour une production libre, donner un exemple de réponse et les critères qui permettent d’accepter une autre formulation. Les dictées s’appuient sur une consigne enseignant et un texte relu. Un extrait audio est utile quand l’élève doit entendre une liaison, une terminaison ou une différence de registre.

## Cartographie des leçons

Les notions de référence récapitulent les fiches de la partie Grammaire. Les objectifs indiqués entre parenthèses viennent des parcours par sous-thème. Les compléments déjà reliés au catalogue sont repris dans le même inventaire de publication.

### FLE A1

| Leçon | Notions de référence | Sous-thèmes et objectifs de grammaire |
| --- | --- | --- |
| [A1.1 Faire connaissance](exercices-a1-par-sous-theme.md#a11) | Le verbe être au présent · Le verbe avoir au présent | **L’identité** · Dire son nom et son âge<br>**Les nationalités** · Accorder être et la nationalité<br>**Les métiers** · Accorder le métier avec la personne |
| [A1.2 Parler de sa famille](exercices-a1-par-sous-theme.md#a12) | Les déterminants possessifs | **La famille** · Choisir le possessif selon le nom<br>**La situation familiale** · Accorder être et l’état civil<br>**La famille élargie** · Employer mon devant une voyelle et mes au pluriel |
| [A1.3 Décrire une personne](exercices-a1-par-sous-theme.md#a13) | Les adjectifs du portrait | **Le portrait physique** · Choisir être ou avoir pour décrire |
| [A1.4 Le temps](exercices-a1-par-sous-theme.md#a14) | Dire la date · Lire l’heure sur un cadran | **Les jours, les mois et les années** · Distinguer le jour du mois et de l’année<br>**Les quatre saisons** · Choisir la préposition de la saison<br>**Lire l’heure sur un cadran** · Accorder heure et annoncer un rendez-vous |
| [A1.5 Les invitations](exercices-a1-par-sous-theme.md#a15) | Les verbes en -er au présent · Dire non avec ne… pas | **Les invitations** · Mettre une invitation à la forme négative<br>**Le buffet** · Conjuguer apporter et partager au présent |
| [A1.6 J’habite dans un appartement.](exercices-a1-par-sous-theme.md#a16) | Un, une, des puis le, la, les | **L’adresse** · Reprendre un nom déjà présenté<br>**Les types de logement** · Présenter un logement avec un article indéfini<br>**Les pièces et l’extérieur** · Accorder l’article défini et élider |
| [A1.7 Ça ne marche pas !](exercices-a1-par-sous-theme.md#a17) | Le verbe venir au présent · Le verbe pouvoir au présent · Le verbe prendre au présent | **Les appareils de la maison** · Conjuguer pouvoir et garder l’infinitif<br>**Les réparateurs** · Conjuguer venir au présent<br>**Les pannes et les problèmes domestiques** · Conjuguer prendre au présent |
| [A1.8 Respectons notre immeuble !](exercices-a1-par-sous-theme.md#a18) | L’impératif pour donner une consigne | **L’immeuble** · Donner une consigne avec vous<br>**Les qualités des voisins** · Accorder une qualité et donner un conseil<br>**Les règles de voisinage** · Passer de la consigne à l’interdiction<br>**Les animaux domestiques** · Adapter une consigne au destinataire<br>**Les règles de la classe** · Passer de tu à vous à l’impératif |
| [A1.9 Le cours commence à quelle heure ?](exercices-a1-par-sous-theme.md#a19) | Les mots pour poser une question | **Les cours et les horaires** · Interroger sur le moment<br>**Se repérer dans l’école** · Interroger sur une salle ou un étage<br>**Le matériel et les consignes** · Demander un objet ou une personne<br>**Les devoirs et les examens** · Demander une date ou une quantité<br>**L’inscription et la carte d’étudiant** · Choisir le mot interrogatif |
| [A1.10 Je me couche tôt.](exercices-a1-par-sous-theme.md#a110) | Les verbes pronominaux du matin | **Les moments de la journée** · Ordonner les actions avec un connecteur<br>**Les habitudes du matin et du soir** · Accorder le pronom et le verbe<br>**La toilette et les vêtements** · Élider le pronom devant une voyelle ou un h muet<br>**Les trois repas** · Conjuguer se mettre à table<br>**Les activités du quotidien** · Passer de toujours à ne… jamais |
| [A1.11 C’est une collègue sérieuse.](exercices-a1-par-sous-theme.md#a111) | Les adjectifs au féminin | **Les outils du bureau** · Dire avoir besoin de et élider<br>**Les collègues** · Accorder l’adjectif avec le sujet<br>**Dans l’entreprise** · Former le futur proche |
| [A1.12 Ça me plaît !](exercices-a1-par-sous-theme.md#a112) | Le conditionnel pour une demande polie | **Essayer un vêtement** · Demander poliment avec vouloir<br>**Choisir un cadeau** · Accorder coûter avec le cadeau<br>**Choisir une couleur** · Accorder une couleur<br>**Les accessoires** · Choisir le démonstratif de l’accessoire<br>**Les matières** · Employer être en avec une matière<br>**Les vêtements et les accessoires** · Conjuguer porter et accorder la couleur |
| [A1.13 Je suis végétarien !](exercices-a1-par-sous-theme.md#a113) | Du, de la, de l’ · Pas de, pas d’ | **Commander un plat sans viande** · Remplacer le partitif après une négation<br>**Choisir une boisson** · Passer de avec à sans<br>**Les fruits et les légumes** · Exprimer la quantité avec de |
| [A1.14 Une tarte pour combien ?](exercices-a1-par-sous-theme.md#a114) | Les quantités à la boulangerie | **Le pain et les sandwichs** · Choisir au, à la ou aux<br>**Les viennoiseries** · Remplacer un nom par en et garder la quantité<br>**Les pâtisseries** · Conjuguer préférer<br>**Les recettes et les quantités** · Élider de après une quantité |
| [A1.15 Mon corps](exercices-a1-par-sous-theme.md#a115) | Un bras, deux bras | **Les parties du corps** · Mettre la partie du corps au pluriel<br>**Les parties du visage** · Passer de l’œil aux yeux |
| [A1.16 Chez le médecin](exercices-a1-par-sous-theme.md#a116) | J’ai mal au genou | **Dire où on a mal** · Choisir au, à la, à l’ ou aux<br>**Déplacer un rendez-vous médical** · Distinguer la personne et l’heure du rendez-vous<br>**Les symptômes** · Choisir être ou avoir<br>**Les professionnels de santé** · Choisir chez ou à selon la destination<br>**Les centres de soins** · Employer les prépositions de lieu |
| [A1.17 À la pharmacie](exercices-a1-par-sous-theme.md#a117) | Il faut et devoir | **Les documents de la pharmacie** · Reformuler avec devoir ou il faut<br>**Les médicaments** · Accorder quel avec le produit<br>**Les produits de soin et d’hygiène** · Dire ce qui est présent ou absent<br>**Les blessures** · Accorder tombé avec le sujet<br>**Trouver la pharmacie de garde** · Conjuguer devoir suivi de l’infinitif |
| [A1.18 Quel bus va à la mairie ?](exercices-a1-par-sous-theme.md#a118) | Aller au présent | **Prendre le bon bus** · Conjuguer aller au présent<br>**Indiquer un chemin à pied** · Adapter l’impératif pour guider<br>**Les lieux en ville** · Choisir au ou à la |
| [A1.19 Tu vas où ?](exercices-a1-par-sous-theme.md#a119) | Quel, quelle, quels, quelles | **Lire un horaire de train** · Accorder quel avec le nom du trajet<br>**Acheter un titre de transport** · Accorder quel dans une demande<br>**Partager un trajet en voiture** · Interroger sur le véhicule ou la place<br>**Partir en car** · Accorder quel au pluriel |
| [A1.20 J’ai un vol pour Bruxelles.](exercices-a1-par-sous-theme.md#a120) | En, au, aux devant un pays | **Vérifier un vol** · Choisir la préposition de destination<br>**Enregistrer et retrouver ses bagages** · Dire la provenance avec de, d’, du ou des<br>**Préparer ses documents de voyage** · Distinguer provenance et destination |
| [A1.21 On voudrait réserver pour 2 nuits.](exercices-a1-par-sous-theme.md#a121) | Où est ma chambre ? | **Réserver une chambre** · Poser une question de lieu au pluriel<br>**Choisir une formule de séjour** · Demander le lieu ou le moment<br>**Décrire la chambre** · Situer un objet par rapport à un autre<br>**Explorer les paysages suisses** · Employer près de et au bord de |
| [A1.22 La météo](exercices-a1-par-sous-theme.md#a122) | Quel temps fait-il ? | **Quel temps fait-il ?** · Distinguer il fait et il y a |
| [A1.23 Les activités sportives](exercices-a1-par-sous-theme.md#a123) | Faire au présent · Faire du vélo, faire de la gym | **Proposer une activité sportive** · Choisir du, de la ou de l’ après faire |
| [A1.24 On va voir ce spectacle ?](exercices-a1-par-sous-theme.md#a124) | Ce, cet, cette, ces | **Inviter à un spectacle** · Accorder le démonstratif<br>**Organiser une visite au musée** · Distinguer ce, cet et cette<br>**Trouver le lieu de la sortie** · Employer cet devant une voyelle<br>**Rencontrer les artistes** · Accorder le démonstratif avec la personne |

### FLE A2

| Leçon | Notions de référence | Sous-thèmes et objectifs de grammaire |
| --- | --- | --- |
| [A2.1 Je préfère acheter un lave-linge d’occasion.](exercices-a2-par-sous-theme.md#a21) | La place de l’adjectif | **Comparer deux offres** · Placer et accorder la taille et la couleur<br>**Acheter en magasin** · Décrire un article au singulier et au pluriel<br>**Choisir un moyen de paiement** · Accorder les adjectifs pour parler d’argent<br>**Recevoir un colis** · Accorder les adjectifs avec le nom du colis<br>**Faire réparer ou retourner un achat** · Choisir entre nouveau, nouvel et nouvelle |
| [A2.2 C’est un ticket commun pour le parking et le tram ?](exercices-a2-par-sous-theme.md#a22) | Le passé récent | **Se déplacer en voiture** · Raconter un incident qui vient de se produire<br>**Les transports en commun** · Utiliser venir de avec plusieurs personnes<br>**Louer un véhicule** · Distinguer une action toute récente d’un projet |
| [A2.3 Les nouveaux locataires vont emménager demain.](exercices-a2-par-sous-theme.md#a23) | Le futur proche | **Trouver une location** · Annoncer ses démarches au futur proche<br>**Visiter un appartement** · Poser une question au futur proche<br>**Organiser un déménagement** · Dire ce qu’on va faire ou éviter |
| [A2.4 Je voudrais renouveler mon titre de séjour.](exercices-a2-par-sous-theme.md#a24) | Le passé composé avec avoir | **Annoncer son arrivée à la commune** · Raconter ses démarches avec avoir au passé composé<br>**Renouveler un titre de séjour** · Employer reçu, fait et envoyé au passé composé<br>**Ouvrir et utiliser un compte** · Nier une action au passé composé<br>**Choisir un abonnement de téléphone** · Raconter dans l’ordre le choix d’un abonnement |
| [A2.5 Tu regardes les infos sur quelle chaîne ?](exercices-a2-par-sous-theme.md#a25) | Le passé composé avec être | **Le reportage au marché** · Accorder le participe passé avec la personne qui se déplace<br>**L’exposition déplacée** · Raconter un déplacement avec être au passé composé |
| [A2.6 Ça te dit de venir pique-niquer ?](exercices-a2-par-sous-theme.md#a26) | Questions formelles et informelles | **Pique-nique entre amis** · Adapter une question à la personne invitée<br>**Répondre au comité** · Poser une question polie au comité |
| [A2.7 Aujourd’hui il y a une soirée salsa !](exercices-a2-par-sous-theme.md#a27) | Le pronom y pour parler d’un lieu | **Premiers pas de salsa** · Remplacer un lieu par y dans une phrase simple<br>**Le café des langues** · Placer y pour éviter de répéter le lieu de rencontre |
| [A2.8 On mangera et on dansera dehors !](exercices-a2-par-sous-theme.md#a28) | Le futur simple | **Préparer la fête** · Répartir les préparatifs au futur simple<br>**Réserver une salle** · Annoncer une réservation au futur simple |
| [A2.9 C’est une fête que nous organisons en fin d’année.](exercices-a2-par-sous-theme.md#a29) | Les pronoms relatifs qui et que | **La vente de livres** · Relier deux phrases avec qui ou que<br>**L’aide aux devoirs** · Distinguer le sujet qui du complément que |
| [A2.10 On voudrait se rendre utiles dans une association.](exercices-a2-par-sous-theme.md#a210) | Se renseigner au passé composé | **Trier les vêtements** · Conjuguer se renseigner au passé composé<br>**Proposer un don** · Demander si quelqu’un s’est renseigné sur un don |
| [A2.11 On y mange quels types de plats ?](exercices-a2-par-sous-theme.md#a211) | Depuis, pendant, il y a et dans | **Le menu végétarien** · Distinguer une durée terminée d’une durée en cours<br>**Déjeuner en une heure** · Situer la commande et le service dans le temps |
| [A2.12 Je peux m’inscrire pour samedi prochain ?](exercices-a2-par-sous-theme.md#a212) | Remplacer un nom par le, la, l’ ou les | **Atelier de poterie** · Remplacer l’objet fabriqué par un pronom<br>**Essayer la peinture** · Placer la, l’ ou les devant le verbe |
| [A2.13 J’adore cuisiner ! Ça me détend.](exercices-a2-par-sous-theme.md#a213) | À qui ? Lui ou leur | **Cuisiner entre amis** · Remplacer la personne à qui on donne quelque chose<br>**Une sortie au calme** · Choisir lui ou leur pour proposer une activité |
| [A2.14 Alors, tu passes de bonnes vacances ?](exercices-a2-par-sous-theme.md#a214) | Si je change de programme | **Du bateau au sentier** · Exprimer une condition avec si et une conséquence au futur<br>**Vacances sous la pluie** · Prévoir une autre activité selon la météo |
| [A2.15 Expliquer un souci de santé](exercices-a2-par-sous-theme.md#a215) | Il faut que et le subjonctif | **Le cabinet de garde** · Donner une consigne médicale avec il faut que<br>**Chez le dentiste** · Employer le subjonctif pour préparer une visite |
| [A2.16 Alors le parcours santé, c’était comment ?](exercices-a2-par-sous-theme.md#a216) | L’imparfait des habitudes | **Courir dans le parc** · Décrire une habitude sportive à l’imparfait<br>**Changer d’entraînement** · Raconter un ancien rythme d’entraînement |
| [A2.17 Il ne faut pas manger trop d’aliments gras.](exercices-a2-par-sous-theme.md#a217) | Donc et pour | **Les courses pour quatre** · Exprimer le but et la conséquence en faisant les courses<br>**Vérifier les ingrédients** · Expliquer une précaution ou une décision au restaurant |
| [A2.18 C’est aussi vert et calme qu’un village.](exercices-a2-par-sous-theme.md#a218) | Plus, moins ou aussi | **Comparer deux loyers** · Comparer les loyers et les logements<br>**Le temps de trajet** · Comparer deux temps de trajet |
| [A2.19 Prendre soin de soi](exercices-a2-par-sous-theme.md#a219) | À ou de avant un infinitif | **Une pause avant de parler** · Choisir à ou de pour parler de ses efforts<br>**Demander un lieu calme** · Demander du calme avec un verbe suivi de à ou de |
| [A2.20 J’ai envie de changer de métier.](exercices-a2-par-sous-theme.md#a220) | Le pronom en et les quantités | **Changer de métier** · Reprendre une quantité avec en dans un projet professionnel<br>**Une formation du soir** · Garder le nombre après avoir remplacé le nom par en |
| [A2.21 Je voudrais m’inscrire à Pôle Emploi.](exercices-a2-par-sous-theme.md#a221) | Ne… pas, ne… plus, ne… jamais | **Un stage en boulangerie** · Parler de son expérience avec ne… jamais et ne… plus<br>**Une offre pour débuter** · Préciser ses disponibilités avec la négation |
| [A2.22 Comment se passe ta recherche d’emploi ?](exercices-a2-par-sous-theme.md#a222) | Parce que et à cause de | **Envoyer son CV** · Expliquer un problème lors de l’envoi du CV<br>**Postuler à l’accueil** · Donner la raison d’une candidature ou d’un retard |
| [A2.23 Parlez-moi de votre expérience.](exercices-a2-par-sous-theme.md#a223) | D’abord, ensuite, enfin | **Présenter une création** · Présenter les étapes de fabrication dans l’ordre<br>**Comprendre son salaire** · Organiser les étapes d’un entretien sur le salaire |
| [A2.24 Je te souhaite la bienvenue dans l’entreprise !](exercices-a2-par-sous-theme.md#a224) | Mais et en revanche | **Premier jour au dépôt** · Opposer deux consignes au dépôt<br>**Échanger un horaire** · Exprimer une réserve lors d’un échange d’horaires |

### FLE B1

| Leçon | Notions | Banques existantes |
| --- | --- | ---: |
| 1. Les souvenirs et les récits | Plus-que-parfait · Accord du participe passé | 5 |
| 2. Le parcours et la formation | Verbes avec préposition · Verbes à double auxiliaire | 6 |
| 3. Les voyages et les imprévus | Futur antérieur · L’hypothèse avec si | 4 |
| 4. Les sorties et le patrimoine | Le pronom relatif dont · Les pronoms relatifs composés | 5 |
| 5. Les achats et les réparations | Le conditionnel (emploi) · Les doubles pronoms | 6 |
| 6. Le travail et la recherche d’emploi | Exprimer le but | 1 |
| 7. Le logement et la colocation | Exprimer l’opposition | 2 |
| 8. Les projets en équipe | Le subjonctif (emplois principaux) | 3 |
| 9. La santé et les demandes d’aide | Discours direct et indirect | 3 |
| 10. Le bien-être et les habitudes | Le gérondif · Le conditionnel passé | 4 |
| 11. Les repas et les choix alimentaires | Les connecteurs | 2 |
| 12. Les inventions et les objets techniques | La forme passive | 3 |
| 13. Les médias et la fiabilité des informations | Subjonctif ou indicatif ? · Pronoms relatifs neutres | 6 |
| 14. La nature et les initiatives locales | Le subjonctif passé | 2 |
| 15. La vie de quartier et les déplacements | Exprimer la concession | 3 |

## Pistes pédagogiques du plan initial

Chercher d’abord les formats et cas utilisables dans les fiches, les dossiers et le registre, puis compléter autant que nécessaire pour atteindre le seuil. Ces pistes viennent des manuels et des écarts observés dans le générateur.

| Niveau | Notions à consolider | Travail à prévoir |
| --- | --- | --- |
| A1 | Identité et prise de contact, déterminants, description | Distinguer `c’est`, `il est` et `il y a`. Renforcer la reprise d’un nom déjà introduit et le lien entre le déterminant, le nom et l’adjectif. Faire choisir une formulation à partir d’une inscription, d’un objet prêté ou d’une rencontre. |
| A1 | Questions, lieux, consignes, quantité | Proposer des échanges avec une réponse attendue, un plan annoté, un panneau ou une commande. Travailler les questions sur le lieu et le moment, l’impératif avec `tu` ou `vous`, le partitif et la quantité suivie de `de`. |
| A2 | Temps, repères et négation | Compléter les oppositions passé composé et imparfait, futur proche et futur simple, `déjà`, `encore`, `ne… plus` et `ne… jamais`. Vérifier les contrastes avec deux indices utiles, par exemple le moment et la durée de l’action. Rattacher `rien`, `personne` et `ne… que` si l’inventaire confirme un manque à ce niveau. |
| A2 | Pronoms, comparaison et actes de parole | Faire choisir entre COD et COI à partir de l’antécédent, comparer les reprises par `y` ou `en`, et travailler `où` en complément des relatifs simples si nécessaire. Reprendre l’interrogation et la politesse dans des messages de registre différent. Vérifier la place du comparatif, du superlatif et la distinction `mieux` / `meilleur` selon le sous-thème. |
| B1 | Chronologie, accords et reprise | Développer les exercices à contexte suffisant sur l’antériorité, les deux auxiliaires, l’accord quand le COD précède l’auxiliaire, les doubles pronoms et les relatifs. Prendre appui sur une consigne, un compte rendu, un témoignage ou une demande au service après-vente. |
| B1 | Argumentation et reformulation | Faire distinguer le but, l’opposition, la concession, la cause et la conséquence en changeant les arguments. Faire reformuler une source au discours indirect, comparer indicatif et subjonctif lorsque le sens change et choisir la voix passive quand l’agent est secondaire ou inconnu. Étoffer la théorie courte en priorité quand une erreur fréquente reste difficile à expliquer. |

## Références pédagogiques fournies

Les pages sont les numéros dans le PDF. Les manuels servent à choisir les notions, la progression et les gestes d’exercice. Les phrases, dialogues, réponses et scènes de ClairFLE sont à rédiger pour les contextes de ses leçons.

| Manuel | Pages consultées | Apport prévu |
| --- | --- | --- |
| *Communication essentielle du français A1* | 5–8, 15–17, 21–23 | Choisir la forme de `être` ou `avoir`, compléter un échange, poser une question puis utiliser la forme dans un profil ou une présentation. |
| *Communication essentielle du français A2* | 5–10, 15–17, 21–23 | Accorder et placer l’adjectif, reconstituer la phrase, passer d’une annonce ou d’un message vocal à un avis, une demande ou un appel. |
| *La grammaire au quotidien A1* | 6–8, 11–16 | Enchaîner règle courte, comparaison de formes, phrases à compléter et échanges. Travailler présentation, articles, localisation et négation dans des situations de vie courante. |
| *La Grammaire au quotidien A2* | 6–8, 11–16 | Relier manipulation de la forme et documents du quotidien. Exploiter annonces et courriels pour les verbes du présent, puis réemployer les formats pour les pronoms, les durées et les temps du récit. |
| *Focus · Grammaire du français A1–A2–B1* | 3, 5–12, pages lues sur le scan | Graduer les notions par niveau. Alterner forme correcte, correction d’erreur, phrase à partir d’une image et bilan. Utiliser le sommaire pour vérifier les lacunes sur les pronoms, les temps et la phrase complexe. |

## Historique des lots

| Lot | Périmètre initial | Critères du plan |
| --- | --- | --- |
| 0 · Inventaire par banque | Relier toutes les entrées FLE à l’activité, au sous-thème et à sa source de contenu. Indiquer le nombre brut, le nombre de cas relus, les chevauchements, les formats et les corrections à faire. Recenser aussi les banques spéciales de la première leçon et les séries du dossier. | Chaque entrée de la cartographie mène à une source identifiée et chaque banque reçoit un statut. Les raccourcis qui ouvrent la même banque partagent le même identifiant. |
| 1 · [Intégré](taches-refonte-fle.md#grammaire--lot-1) | A1.1 identité, A1.5 négation, A2.4 passé composé avec `avoir`, A2.12 pronoms directs, B1.1 antériorité et accord. Cas fermés, transformations et production guidée. | 50 situations par banque. Les présentations partagent le même identifiant de cas. |
| 2 · [A1 intégré](taches-refonte-fle.md#grammaire--lot-2) | Compléter les 81 parcours et reprendre les banques de leçon ou du catalogue accessibles à ce niveau. Commencer par l’identité, la question, la négation, les déterminants, le présent et les consignes. | Les banques A1 respectent le minimum et le vocabulaire de la leçon. Les exemples illustrés et les consignes sont vérifiés à la taille imprimée. |
| 3 · [A2 intégré](taches-refonte-fle.md#grammaire--lot-3) | Remplacer les séries à substitutions par des phrases rédigées, puis compléter les 55 parcours et leurs entraînements. Commencer par les temps du récit, les pronoms, la durée, la comparaison et les liens logiques. | Les indices de temps, de lieu ou de destinataire justifient la réponse. Les sous-thèmes tirent leurs exemples de la bonne banque. |
| 4 · [B1 intégré](taches-refonte-fle.md#grammaire--lot-4) | Auditer et compléter les 55 banques existantes sur les 22 notions. Veiller notamment à la diversité des documents, des registres et des intentions dans les tâches plus longues. | Les exercices fermés ont une correction justifiée. Les exercices ouverts ont des critères et des exemples acceptables. Les révisions s’ouvrent depuis leur leçon et la bibliothèque du niveau. |

## Critères de contrôle des banques

1. **Inventaire.** Pour chaque banque, conserver un identifiant stable, le niveau, la leçon, le sous-thème, l’objectif, le nombre de cas validés et le nombre restant. Pour chaque cas, garder une phrase cible, un contexte ou scénario, une consigne, la réponse ou les critères de correction et, si nécessaire, une image ou un audio.
2. **Vérification de la diversité.** Comparer les phrases complètes après normalisation de la casse, des espaces et de la ponctuation. Repérer ensuite les formulations proches en masquant les prénoms, noms de lieux et nombres pour orienter la relecture. La décision éditoriale s’appuie sur l’action, le contexte et l’objectif. Elle permet de conserver des phrases qui ont la même cible grammaticale dans des situations réellement différentes.
3. **Génération.** Choisir les phrases sans remise dans une série. Dans un même dossier, éviter qu’un QCM ou un exemple révèle la réponse demandée ensuite. Préserver les sélections et corrigés des fiches déjà sauvegardées. Les banques du registre utilisent déjà une révision. Dans les dossiers, certaines sélections utilisent encore la position de la phrase. Garder l’ancienne version accessible aux anciennes fiches et utiliser des identifiants de cas stables pour les nouveaux tirages. [Génération et recettes](../../src/grammaire/curriculum/recipe.ts) · [Tirages des dossiers](../../src/fle/enchante/bank.ts)
4. **Contrôle pédagogique.** Relire les consignes, les réponses possibles et les distracteurs, ainsi que l’accord, l’élision, les registres et la ponctuation. Privilégier des personnages et parcours divers dans des situations ordinaires. Une consigne demande une action à la fois et le corrigé explique l’indice qui conduit à la réponse. Tester le niveau réel des mots et des inférences avec le groupe.
5. **Validation dans l’application.** Vérifier les accès depuis le menu, le parcours et le dossier. Tester une question, une fiche complète, le renouvellement, l’ouverture d’une ancienne fiche et le corrigé. Contrôler l’A4 et les autres formats proposés, dont le double A5 là où il est disponible, aux tailles réelles. Contrôler la lisibilité au clavier et sans la couleur. Réutiliser les tests FLE existants pour les parcours, l’impression, les réglages et les rattachements. [Tests des parcours](../../scripts/test-fle-parcours.cjs) · [Tests des fiches](../../scripts/test-grammar-fle.cjs) · [Tests B1](../../scripts/test-fle-b1.cjs)

Une banque passe à **Validée** avec au moins **50 phrases distinctes relues**, une correction vérifiée pour chaque cas et un tirage fonctionnel depuis les accès qui la proposent. La clôture du plan ne modifie pas le statut pédagogique des banques.

### Contrôles réalisés pour ce plan

Les leçons, sous-thèmes et nombres d’entrées ont été relevés directement dans le catalogue. Les scripts de documentation A1 et A2 lisent les banques de situations et contrôlent les 15 mots proposés par défaut. Les exemples G11 et G12, ainsi que les productions G14 en A2, viennent du même tirage que la fiche.
