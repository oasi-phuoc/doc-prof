import type words from '../a2/words.json'
import type paths from '../grammar-paths.json'
import situations from './situations.json'

type Notion = keyof typeof paths['fle-b1-communication']['Grammaire']
type Mot = keyof typeof words
type Point = [notion: Notion, rule: string, phrase: string, answer: string, example: string]
export type LessonB1 = {
  title: string
  audio: number[]
  goal: string
  opening: string
  words: [Mot, Mot, Mot, Mot]
  expressions: [string, string][]
  points: Point[]
  document: string
  question: string
  answer: string
  roles: [string, string]
  writing: string
  model: string
  check: string
}

export const programme: Record<keyof typeof situations, LessonB1> = {
  'fle-b1-l01': {
    title: 'Les souvenirs et les récits',
    audio: [11,37,5],
    goal: 'Raconter un souvenir dans l’ordre et le situer dans le temps.',
    opening: 'Montrer une photo de classe imaginaire. Demander ce qui s’est passé juste avant la photo. Tracer trois moments au tableau.',
    words: ['la photo','l’appareil photo','l’école','la fête'],
    expressions: [['se souvenir de','garder une personne ou un moment en mémoire'],['la veille','le jour juste avant le jour dont on parle']],
    points: [
      ['Plus-que-parfait','Pour une action déjà terminée avant un autre fait passé, utilise avoir ou être à l’imparfait avec le participe passé.', 'Quand je suis arrivé, la fête … (commencer).','avait commencé', 'Le jour de la photo, les élèves [avaient décoré] la cour avant notre arrivée.'],
      ['Accord du participe passé','Avec avoir, accorde le participe avec le complément direct placé avant le verbe.', 'Les photos que nous avons … (prendre) sont floues.','prises', 'Voici les images que Salma a [retrouvées] dans une boîte.'],
    ],
    document: 'Vendredi, nous avons exposé nos photos à l’école. La veille, Olena avait retrouvé une boîte de vieux portraits. Nous avons reconnu notre premier professeur. Dimanche, il est venu voir l’exposition.',
    question: 'Quel jour Olena a-t-elle trouvé les portraits ? Comment le sais-tu ?',
    answer: 'Jeudi. La veille de vendredi, c’est jeudi.',
    roles: ['Tu prépares une légende pour une photo de groupe. Demande où et quand elle a été prise.','Tu étais là. Raconte ce qui venait de se passer. Corrige une erreur de date.'],
    writing: 'Écrivez la légende d’une photo réelle ou inventée. Situez trois moments.',
    model: 'En juin, notre classe a organisé une fête à Sion. La veille, nous avions préparé la salle. Après la photo, nous avons invité les voisins à danser.',
    check: 'On comprend ce qui a eu lieu avant, pendant et après la photo.',
  },
  'fle-b1-l02': {
    title: 'Le parcours et la formation',
    audio: [3,100,2],
    goal: 'Présenter son parcours et demander une place en formation.',
    opening: 'Afficher deux dates de rentrée et un horaire de travail. Faire expliquer quel cours reste possible. Autoriser un parcours inventé.',
    words: ['le diplôme','l’attestation','le formulaire','le calendrier'],
    expressions: [['un prérequis','ce qu’il faut déjà savoir ou avoir pour commencer un cours'],['un délai','le temps accordé pour faire une démarche']],
    points: [
      ['Verbes avec préposition','Apprends le verbe avec sa préposition. On participe à un cours et on profite de son temps libre.', 'Je souhaite participer … cette formation.','à', 'Je [m’intéresse à] la mécanique. Je [profite de] ce stage pour apprendre.'],
      ['Verbes à double auxiliaire','Passer prend être pour un déplacement sans objet direct et avoir avec un objet direct.', 'Hier, je … passé au bureau et j’… passé le test.','suis / ai', 'Je [suis sorti] du bureau. J’[ai sorti] mon diplôme de ma poche.'],
    ],
    document: 'Cours du soir à Fribourg. Début le 2 septembre. Les personnes qui ont déjà un diplôme peuvent joindre une copie. Les autres passent un entretien. Le secrétariat reçoit les demandes jusqu’au 12 août inclus.',
    question: 'Maksym n’a pas de diplôme. Peut-il déposer sa demande le 12 août ? Quelle étape doit-il prévoir ?',
    answer: 'Oui, le 12 est compris. Il devra passer un entretien.',
    roles: ['Tu travailles la journée. Explique ton parcours et demande comment suivre le cours.','Tu travailles au secrétariat. Demande si la personne a un diplôme et précise la prochaine étape.'],
    writing: 'Écrivez un courriel au secrétariat. Résumez votre expérience et proposez une date.',
    model: 'Bonjour, je souhaite participer au cours du soir. J’ai travaillé deux ans dans un atelier. Je n’ai pas encore de diplôme. Puis-je venir le 8 août pour un entretien ? Merci pour votre réponse.',
    check: 'Le secrétariat connaît ton expérience, ta demande et tes disponibilités.',
  },
  'fle-b1-l03': {
    title: 'Les voyages et les imprévus',
    audio: [92,14,94],
    goal: 'Prévoir les étapes d’un voyage et proposer une solution si le programme change.',
    opening: 'Dessiner deux correspondances. Cacher la deuxième heure de départ. Faire imaginer les conséquences d’un retard de quinze minutes.',
    words: ['le train','le billet','le quai','la valise'],
    expressions: [['une correspondance','un autre train ou bus à prendre pour continuer son trajet'],['un report','le déplacement d’une activité à une date plus tardive']],
    points: [
      ['Futur antérieur','Pour une étape terminée avant une autre étape future, mets avoir ou être au futur devant le participe passé.', 'Quand nous … (acheter) les billets, nous irons au quai.','aurons acheté', 'Dès que le train [sera arrivé], nous descendrons.'],
      ['L’hypothèse avec si','Pour une condition possible, mets le présent après si. La conséquence peut être au futur.', 'Si le train … (arriver) en retard, nous prendrons le bus.','arrive', '[Si tu as] un billet, [tu pourras] monter dans le train.'],
    ],
    document: 'Le train pour Brigue part à 8 h 10. Le guichet ouvre à 8 h. Un message annonce que la vente au guichet prendra au moins quinze minutes. Les automates acceptent les cartes dès 6 h.',
    question: 'Tu arrives à 8 h avec une carte. Où peux-tu encore acheter un billet à temps ? Justifie.',
    answer: 'À l’automate. Au guichet, le billet ne sera prêt qu’à 8 h 15 au plus tôt.',
    roles: ['Propose une solution pour ne pas manquer le train. Demande si ton ami est d’accord.','Ta carte ne fonctionne plus. Explique le problème et négocie une autre solution.'],
    writing: 'Prévenez le groupe du problème. Indiquez le lieu de rencontre et la solution de secours.',
    model: 'Retrouvons-nous à 8 h devant les automates. Quand j’aurai acheté les billets pour tout le monde, nous irons au quai. Si ma carte ne fonctionne pas, nous prendrons le train suivant.',
    check: 'Le groupe sait où aller et quoi faire en cas de retard.',
  },
  'fle-b1-l04': {
    title: 'Les sorties et le patrimoine',
    audio: [9,96,17],
    goal: 'Recommander une sortie en tenant compte des besoins du groupe.',
    opening: 'Proposer une affiche de musée et une promenade. Donner à une personne la contrainte de rentrer avant midi. Faire réviser le choix.',
    words: ['le musée','le château','l’exposition','la statue'],
    expressions: [['le patrimoine','les lieux et objets que l’on garde pour les générations suivantes'],['une visite libre','une visite à son rythme, sans guide']],
    points: [
      ['Le pronom relatif dont','Dont reprend un complément introduit par de. On parle de ce musée.', 'Le musée … tu parles est ouvert.','dont', 'Voici l’exposition [dont] je me souviens le mieux.'],
      ['Les pronoms relatifs composés','Après une préposition comme dans, choisis lequel, laquelle, lesquels ou lesquelles selon le nom.', 'La salle dans … on entre est petite.','laquelle', 'Voici le château devant [lequel] le bus s’arrête.'],
    ],
    document: 'Samedi à Neuchâtel, la visite guidée du château commence à 11 h et dure 90 minutes. Le musée ouvre à 9 h. La visite libre dure environ une heure. Le groupe doit rejoindre la gare à midi. Il faut compter vingt minutes à pied depuis chaque lieu.',
    question: 'Quelle visite conseilles-tu pour le matin ? Compare les heures de fin.',
    answer: 'Le musée dès 9 h permet de rejoindre la gare vers 10 h 20. La visite du château se termine à 12 h 30.',
    roles: ['Tu préfères une visite guidée. Demande à ton partenaire de justifier son choix.','Tu dois être à la gare à midi. Explique la contrainte et propose une autre sortie.'],
    writing: 'Rédigez une invitation qui décrit le lieu, l’horaire et un avantage de la sortie.',
    model: 'Venez au musée dont nous avons parlé hier. La salle dans laquelle se trouvent les statues vient de rouvrir. Rendez-vous à 9 h devant le musée. Nous aurons le temps de rejoindre la gare.',
    check: 'La sortie proposée respecte la contrainte. Le choix est justifié.',
  },
  'fle-b1-l05': {
    title: 'Les achats et les réparations',
    audio: [86,84,88],
    goal: 'Expliquer une panne et négocier une solution avec un vendeur.',
    opening: 'Montrer un appareil qui ne charge plus. Distinguer ce que la personne observe et ce qu’elle suppose. Comparer un devis et le prix d’occasion.',
    words: ['le téléphone','le chargeur','le reçu','la facture'],
    expressions: [['un devis','un document qui annonce le prix prévu avant les travaux'],['la garantie','un engagement à réparer ou remplacer un produit sous certaines conditions']],
    points: [
      ['Le conditionnel (emploi)','Utilisez le conditionnel pour faire une demande polie ou suggérer une solution.', '…-vous (pouvoir) me préparer un devis ?','Pourriez', 'Je [voudrais] connaître le prix de la réparation.'],
      ['Les doubles pronoms','Devant le verbe, place le, la ou les avant lui ou leur.', 'Tu donnes le reçu à la vendeuse ? Oui, je … donne.','le lui', 'Je donne la facture au client. Je [la lui] donne.'],
    ],
    document: 'Atelier de réparation. Le diagnostic coûte 20 francs. Si vous acceptez le devis, ces 20 francs sont déduits du montant de la réparation. Un nouvel écran coûte 75 francs, pose comprise. Un téléphone d’occasion coûte 110 francs.',
    question: 'Tu as déjà payé le diagnostic. Combien reste-t-il à payer pour changer l’écran ?',
    answer: 'Il reste 55 francs. Les 20 francs déjà versés sont compris dans les 75 francs.',
    roles: ['Ton téléphone est tombé. Décris le problème et demande le prix total.','Tu travailles à l’atelier. Explique le devis et demande une réponse avant de changer la pièce.'],
    writing: 'Confirmez votre choix et demandez une date de retrait.',
    model: 'Bonjour, j’accepte le devis de 75 francs pour l’écran. J’ai déjà payé le diagnostic. Pourriez-vous confirmer qu’il reste 55 francs à payer et me dire quand venir chercher le téléphone ?',
    check: 'Le vendeur comprend la panne, le choix et la question sur le délai.',
  },
  'fle-b1-l06': {
    title: 'Le travail et la recherche d’emploi',
    audio: [103,101],
    goal: 'Faire le lien entre une annonce et son expérience pour demander un entretien.',
    opening: 'Distribuer trois expériences fictives et une annonce. Demander de retenir seulement deux expériences utiles et de défendre le choix.',
    words: ['le bureau','le badge','l’ordinateur','l’agenda'],
    expressions: [['une compétence','ce que tu sais faire dans une situation précise'],['une candidature','une demande pour obtenir un poste ou une place de stage']],
    points: [
      ['Exprimer le but','Utilisez pour avec un infinitif si la même personne fait les deux actions. Utilisez pour que avec le subjonctif quand le sujet change.', 'Je joins mon CV pour que vous … (pouvoir) étudier mon profil.','puissiez', 'Je viens [pour apprendre]. Je vous écris [pour que vous sachiez] quand je peux commencer.'],
    ],
    document: 'La bibliothèque recherche une personne pour accueillir les lecteurs le samedi. Il faut savoir utiliser un ordinateur et expliquer une procédure avec patience. Une expérience en bibliothèque est un avantage. Postulez avant vendredi.',
    question: 'Iryna a aidé des clients à remplir des formulaires en ligne. Pourquoi son expérience est-elle utile ?',
    answer: 'Elle sait utiliser un ordinateur et expliquer les étapes aux clients. Une expérience en bibliothèque est facultative.',
    roles: ['Présente un exemple concret de ton travail et indique quand tu es disponible.','Tu recrutes. Pose une question sur une situation difficile et propose un entretien.'],
    writing: 'Écrivez un court message de candidature. Précisez le poste et donnez un exemple de compétence.',
    model: 'Madame, Monsieur, je souhaite travailler à l’accueil le samedi. Dans mon dernier emploi, j’aidais les clients à remplir des formulaires en ligne. Je joins mon CV pour que vous puissiez examiner mon parcours. Je suis disponible jeudi pour un entretien.',
    check: 'Un exemple précis montre pourquoi la personne peut occuper ce poste.',
  },
  'fle-b1-l07': {
    title: 'Le logement et la colocation',
    audio: [21,31,30,24],
    goal: 'Comparer deux logements en distinguant les coûts et les conditions de vie.',
    opening: 'Inscrire deux loyers au tableau. Révéler ensuite les charges et le temps de trajet. Faire expliquer pourquoi le premier choix peut changer.',
    words: ['l’immeuble','l’ascenseur','la chambre','la cuisine'],
    expressions: [['les charges','les frais liés au logement, par exemple le chauffage'],['la colocation','un logement que plusieurs personnes louent ensemble']],
    points: [
      ['Exprimer l’opposition','Alors que permet de mettre en regard deux faits différents.', 'La cuisine est commune … la salle de bains est privée.','alors que', 'Le studio est calme [alors que] la chambre donne sur la rue.'],
    ],
    document: 'Chambre A à Lausanne. Loyer de 690 francs, charges de 90 francs en plus. Cuisine partagée. À 5 minutes du travail. Studio B à Renens. 760 francs, charges comprises. Cuisine privée. À 25 minutes du travail.',
    question: 'Quel logement est le moins cher ? Quel avantage offre l’autre logement ?',
    answer: 'Le studio coûte 760 francs contre 780 pour la chambre. La chambre est plus proche du travail.',
    roles: ['Tu veux réduire tes dépenses. Demande ce que comprend le loyer.','Tu habites la chambre A. Explique le partage des espaces et l’avantage du trajet.'],
    writing: 'Conseillez un logement à un ami. Comparez le coût réel et le trajet.',
    model: 'Le studio coûte 760 francs alors que la chambre revient à 780 francs. La chambre est plus proche du travail. Je te conseille le studio si tu souhaites économiser 20 francs par mois et avoir ta propre cuisine.',
    check: 'Les charges sont prises en compte. Deux critères appuient le conseil.',
  },
  'fle-b1-l08': {
    title: 'Les projets en équipe',
    audio: [120,104],
    goal: 'Fixer des priorités et répartir les tâches pour organiser une réunion.',
    opening: 'Disposer douze chaises fictives pour quinze personnes. Demander au groupe de trouver une solution avant de confirmer la réservation.',
    words: ['la réunion','la table','la chaise','le tableau blanc'],
    expressions: [['l’ordre du jour','la liste des sujets prévus pour une réunion'],['un compte rendu','un texte qui résume les décisions prises']],
    points: [
      ['Le subjonctif (emplois principaux)','Après il faut que, utilise le subjonctif pour dire ce qui est nécessaire.', 'Il faut que nous … (être) prêts à 14 h.','soyons', 'Il faut que la salle [soit] libre à midi.'],
    ],
    document: 'Réunion de quinze bénévoles à 14 h. La petite salle est gratuite et contient douze places. La grande salle coûte 30 francs et contient vingt places. Elle doit être réservée avant mardi. Le budget est de 40 francs.',
    question: 'Quelle salle convient ? Quelle démarche est urgente ?',
    answer: 'La grande salle accueille quinze personnes et respecte le budget. Il faut la réserver avant mardi.',
    roles: ['Tu animes la réunion. Vérifie le budget et confie la réservation à une personne.','Tu peux réserver lundi. Demande qui prépare l’ordre du jour et qui prend des notes.'],
    writing: 'Envoyez un message au groupe. Indiquez la décision, deux responsables et un délai.',
    model: 'Nous avons choisi la grande salle pour les quinze bénévoles. Il faut que Milan la réserve lundi. Aïcha préparera l’ordre du jour. Je prendrai des notes et je vous enverrai le compte rendu.',
    check: 'Chacun sait qui fait quoi et avant quelle date.',
  },
  'fle-b1-l09': {
    title: 'La santé et les demandes d’aide',
    audio: [64,65],
    goal: 'Décrire un problème et transmettre fidèlement une consigne.',
    opening: 'Distinguer une demande à la pharmacie et une urgence. En Suisse, rappeler le 144 pour une urgence médicale et le 112 pour les urgences. Comparer les pays si la piste cite le 18 français.',
    words: ['la pharmacie','le thermomètre','l’ordonnance','la boîte de médicaments'],
    expressions: [['un symptôme','un signe que la personne remarque, par exemple une douleur'],['un antécédent','un problème de santé que la personne a déjà eu']],
    points: [
      ['Discours direct et indirect','Pour rapporter une question à laquelle on répond par oui ou non, utilise si et garde le sujet devant le verbe.', 'La pharmacienne demande « Avez-vous une ordonnance ? » Elle me demande … une ordonnance.','si j’ai', '« Prenez-vous un traitement ? » Le médecin demande [si] je prends un traitement.'],
    ],
    document: 'Message du cabinet pour Dany. Votre rendez-vous de jeudi est avancé de 16 h à 14 h. Apportez votre carte d’assurance et la liste des médicaments que vous prenez. En cas d’empêchement, rappelez le secrétariat dès ce matin.',
    question: 'Dany travaille jusqu’à 15 h. Que doit-il faire maintenant ? Pourquoi ?',
    answer: 'Il doit rappeler le secrétariat ce matin. Son rendez-vous a été avancé et il travaille encore à 14 h.',
    roles: ['Tu joues le rôle de Dany. Tu travailles jusqu’à 15 h. Explique la difficulté et demande un autre horaire.','Tu proposes vendredi à 10 h. Rappelle les deux choses à apporter et demande une confirmation.'],
    writing: 'Transmettez à Dany la réponse du secrétariat et les deux consignes.',
    model: 'Dany, le secrétariat propose vendredi à 10 h. La secrétaire demande si tu es disponible. Elle précise que tu dois apporter ta carte d’assurance et la liste de tes médicaments. Peux-tu confirmer ?',
    check: 'L’heure et les deux documents sont transmis sans erreur.',
  },
  'fle-b1-l10': {
    title: 'Le bien-être et les habitudes',
    audio: [45,62,33],
    goal: 'Décrire une habitude et proposer un changement réalisable.',
    opening: 'Comparer deux façons de faire une pause. Faire préciser ce qui aide une personne à récupérer. Autoriser un exemple fictif.',
    words: ['le smartphone','le lit','la promenade','la salle de sport'],
    expressions: [['une habitude','une action que l’on répète souvent'],['se déconnecter','arrêter un moment de consulter ses appareils et ses messages']],
    points: [
      ['Le gérondif','Pour deux actions réalisées par la même personne en même temps, utilise en et le participe présent.', 'Je coupe les notifications … (rentrer) chez moi.','en rentrant', 'Elle écoute de la musique [en marchant].'],
      ['Le conditionnel passé','Pour dire ce que tu aurais pu faire autrement, utilise avoir ou être au conditionnel et le participe passé.', 'Hier, j’… (pouvoir) éteindre mon téléphone plus tôt.','aurais pu', 'J’[aurais dû] faire une pause avant la réunion.'],
    ],
    document: 'Lundi, Sofia a consulté ses messages pendant toute sa pause. Mardi, elle a marché quinze minutes en laissant son téléphone dans son sac. Elle a trouvé la deuxième pause plus agréable. Elle doit pourtant rester joignable mercredi.',
    question: 'Quelle habitude Sofia veut-elle changer ? Comment peut-elle rester joignable mercredi ?',
    answer: 'Elle veut moins regarder son téléphone. Elle peut le laisser dans son sac avec la sonnerie activée.',
    roles: ['Tu veux une pause sans écran. Propose un essai de trois jours.','Tu attends un appel important. Explique la contrainte et cherche un compromis.'],
    writing: 'Racontez un essai et proposez une amélioration pour le lendemain.',
    model: 'Hier, j’ai lu mes messages en mangeant. J’aurais pu ranger mon téléphone. Demain, je le laisserai dans mon sac pendant quinze minutes. Je garderai la sonnerie pour les appels importants.',
    check: 'Le changement proposé tient compte d’une contrainte réelle.',
  },
  'fle-b1-l11': {
    title: 'Les repas et les choix alimentaires',
    audio: [55,53,59,57],
    goal: 'Se mettre d’accord sur un repas et justifier une décision.',
    opening: 'Donner deux menus à comparer. Annoncer ensuite un budget maximum par personne. Faire vérifier que tout le monde peut manger.',
    words: ['le menu','le restaurant','la salade','l’addition'],
    expressions: [['un plat végétarien','un plat sans viande ni poisson'],['un supplément','une somme à payer en plus du prix annoncé']],
    points: [
      ['Les connecteurs','Parce que introduit une cause. Donc annonce une conséquence. Relie les phrases dans cet ordre.', 'La boisson coûte 4 francs en plus. Le menu à 19 francs dépasse … notre budget de 20 francs.','donc', 'Je choisis la salade [parce que] je préfère les légumes. Le café ferme tôt. Nous partirons [donc] à 14 h.'],
    ],
    document: 'Le groupe dispose de 20 francs par personne, boisson comprise. Une personne ne mange ni viande ni poisson. Au Café du Port, le plat végétarien coûte 19 francs et la boisson 4 francs. À la Terrasse, le plat de légumes et la boisson coûtent ensemble 18 francs.',
    question: 'Quel restaurant répond aux deux critères ? Justifie avec les deux prix.',
    answer: 'La Terrasse propose un plat sans viande ni poisson pour 18 francs avec la boisson. Au Café du Port, le total est de 23 francs.',
    roles: ['Tu organises le repas. Demande les préférences et rappelle le budget.','Tu préfères le Café du Port. Vérifie le prix de la boisson et propose un accord.'],
    writing: 'Annoncez au groupe le choix du restaurant et expliquez les deux raisons.',
    model: 'Je propose la Terrasse parce que tout le monde peut y manger un plat de légumes. La boisson est incluse dans les 18 francs. Nous respectons donc notre budget.',
    check: 'Le choix respecte les préférences et le prix total.',
  },
  'fle-b1-l12': {
    title: 'Les inventions et les objets techniques',
    audio: [43,47],
    goal: 'Expliquer le fonctionnement d’un appareil et signaler ses limites.',
    opening: 'Montrer un câble et un écran. Demander ce qui entre dans l’appareil, ce qui se passe à l’intérieur et ce que la personne voit.',
    words: ['la tablette','le câble','l’écran','la caméra'],
    expressions: [['un prototype','un premier modèle que l’on teste avant de le fabriquer en série'],['un capteur','une pièce qui détecte un changement, par exemple de lumière']],
    points: [
      ['La forme passive','Pour mettre l’objet au premier plan, utilise être et le participe passé accordé avec le sujet.', 'La caméra filme les essais. Les essais … (filmer) par la caméra.','sont filmés', 'Un capteur mesure la lumière. La lumière [est mesurée] par un capteur.'],
    ],
    document: 'Au salon des inventions, une équipe présente une lampe automatique. Un capteur détecte le mouvement. La lampe s’allume pendant deux minutes. Si le lecteur reste immobile, la lumière s’éteint. Un bouton permet de la laisser allumée.',
    question: 'Pourquoi la lumière peut-elle s’éteindre alors que le lecteur est encore là ? Quelle solution existe ?',
    answer: 'Le capteur détecte les mouvements. Si le lecteur ne bouge plus, il peut utiliser le bouton.',
    roles: ['Tu présentes la lampe. Explique son fonctionnement en deux étapes.','Tu veux lire un livre. Décris une difficulté possible et demande une démonstration.'],
    writing: 'Rédigez une notice qui explique le fonctionnement, une limite et une solution.',
    model: 'Les mouvements sont détectés par un capteur. La lampe s’allume pour deux minutes. Si vous restez immobile, elle peut s’éteindre. Appuyez sur le bouton pour garder la lumière.',
    check: 'Un autre élève peut expliquer la cause du problème et utiliser la solution.',
  },
  'fle-b1-l13': {
    title: 'Les médias et la fiabilité des informations',
    audio: [70,73,74],
    goal: 'Distinguer un fait confirmé, une supposition et une opinion.',
    opening: 'Lire une annonce anonyme puis un avis signé. Faire repérer la source et la date avant de demander ce que le groupe transmettrait.',
    words: ['le journal','la radio','la journaliste','le magazine'],
    expressions: [['une source','la personne ou le document qui donne une information'],['une rumeur','une information qui circule sans avoir été vérifiée']],
    points: [
      ['Subjonctif ou indicatif ?','Utilisez l’indicatif après il est certain que et le subjonctif après je doute que.', 'Il est certain que le site … (être) officiel. Je doute que ce message … (être) récent.','est / soit', 'Il est certain que la radio [diffuse] ce message. Je doute que la source [puisse] le confirmer.'],
      ['Pronoms relatifs neutres','Ce qui est sujet du verbe. Ce que est complément direct.', '… m’étonne, c’est … le journal annonce.','Ce qui / ce que', '[Ce qui] me frappe, c’est [ce que] les témoins racontent.'],
    ],
    document: 'Un message sans date annonce la fermeture de la bibliothèque pour un mois. Sur son site, la commune indique ce matin que seule la salle de lecture sera fermée vendredi. Le prêt de livres restera possible.',
    question: 'Que peux-tu annoncer avec certitude ? Sur quelle source t’appuies-tu ?',
    answer: 'La commune confirme que la salle de lecture sera fermée vendredi et que le prêt restera possible.',
    roles: ['Tu as reçu le premier message. Demande ce qui a été vérifié.','Tu as lu le site de la commune. Précise la source, la date et la partie du bâtiment concernée.'],
    writing: 'Publiez une mise au point courte. Citez la source et précisez ce qui reste possible.',
    model: 'Voici ce que la commune confirme ce matin. La salle de lecture sera fermée vendredi. On pourra emprunter des livres. Je doute que le message qui annonce un mois de fermeture soit à jour.',
    check: 'Le lecteur peut distinguer le fait vérifié de la rumeur.',
  },
  'fle-b1-l14': {
    title: 'La nature et les initiatives locales',
    audio: [110,113,35],
    goal: 'Présenter le résultat d’une action collective et réagir à ce qui a été fait.',
    opening: 'Dessiner deux espaces verts avant et après un chantier. Faire nommer un changement visible et une action encore nécessaire.',
    words: ['la forêt','la rivière','la pelle','le jardinier'],
    expressions: [['le reboisement','le fait de planter à nouveau des arbres'],['un bénévole','une personne qui aide sans être payée']],
    points: [
      ['Le subjonctif passé','Après une expression de sentiment, utilise le subjonctif passé pour une action terminée. Mets avoir ou être au subjonctif puis le participe passé.', 'Je suis ravi que les voisins … (planter) ces arbres hier.','aient planté', 'Je suis contente que le groupe [ait nettoyé] la rivière samedi.'],
    ],
    document: 'Samedi, les bénévoles ont planté douze arbres près de la rivière. Le terrain était trop sec pour les six derniers. La commune fournira de l’eau mercredi. Il manque deux personnes pour transporter les outils.',
    question: 'Combien d’arbres étaient prévus au départ ? Quelle aide manque encore ?',
    answer: 'Dix-huit arbres étaient prévus. Il faut encore deux personnes pour transporter les outils.',
    roles: ['Tu coordonnes le chantier. Présente le résultat de samedi et demande de l’aide pour mercredi.','Tu peux venir avec un vélo et une remorque. Précise ce que tu peux transporter.'],
    writing: 'Remerciez les bénévoles. Donnez le résultat et indiquez la prochaine action.',
    model: 'Merci à tous. Je suis heureuse que vous ayez planté douze arbres samedi. Il en reste six. Mercredi, la commune apportera de l’eau. Qui peut nous aider à transporter les outils ?',
    check: 'Le bilan sépare ce qui est terminé de ce qui reste à faire.',
  },
  'fle-b1-l15': {
    title: 'La vie de quartier et les déplacements',
    audio: [26,114],
    goal: 'Défendre une proposition en tenant compte d’un avis différent.',
    opening: 'Dessiner une rue avec un arrêt de bus et un jardin. Confier un rôle à chaque groupe. Chercher une amélioration qui profite à plusieurs personnes.',
    words: ['le tram','le passage piéton','la piste cyclable','le parc'],
    expressions: [['un aménagement','une modification d’un lieu pour mieux l’utiliser'],['un compromis','un accord où chacun accepte de changer une partie de sa proposition']],
    points: [
      ['Exprimer la concession','Même si suivi de l’indicatif permet de reconnaître un obstacle avant de défendre une idée.', '… le trajet est plus long, je préfère cette rue calme.','Même si', '[Même si] le bus est rapide, je me déplace à pied pour les petits trajets.'],
    ],
    document: 'La commune propose de transformer six places de stationnement en jardin partagé. Les habitants veulent un coin de verdure. Les commerçants demandent de garder deux places pour les livraisons du matin. Le vote aura lieu vendredi.',
    question: 'Quelle partie du projet pose problème aux commerçants ? Propose un compromis chiffré.',
    answer: 'Ils ont besoin de deux places de livraison. On peut créer le jardin sur quatre places et garder les deux autres pour les livraisons.',
    roles: ['Tu représentes les habitants. Explique un avantage du jardin et écoute les commerçants.','Tu tiens un commerce. Explique ton besoin et négocie le nombre de places à conserver.'],
    writing: 'Adresse une proposition à la commune. Reconnaissez une objection et défends un compromis.',
    model: 'Nous souhaitons un jardin pour que les voisins puissent se rencontrer. Même si l’espace est limité, les commerces ont besoin de livraisons. Nous proposons de garder deux places le matin et de créer le jardin sur les quatre autres.',
    check: 'Un argument, un autre point de vue et une solution précise sont présents.',
  },
}

export function lessonB1(topic: string): LessonB1 | undefined {
  if (Object.hasOwn(programme, topic)) return programme[topic as keyof typeof programme]
}

// Un même scénario peut donner lieu à une lecture, une prise de parole et un écrit.
// La clé du support complet reste celle de la banque, y compris dans les fiches sauvegardées.
export function situationId(id: string) {
  return id.replace(/^.*:B1:/, '').replace(/^gram-ex-j7-curriculum-quotidien-/, 'q-').replace(/^.*-b1-/, '')
}

const routes = new Map(Object.entries(programme).map(([topic, lesson]) => [
  topic, new Map([...lesson.audio.map(n => String(n).padStart(3, '0')), ...situations[topic as keyof typeof situations]].map((id, i) => [id, i])),
]))

export const routeB1 = (topic: string) => routes.get(topic)
