import { pick, type Rng } from '@/math/rng'
import type { TcfPeExercise, TcfPeQuestionTexte } from '@/tcf/types'
import type { BodyGameLevel } from './jeu-corps'

export const BODY_WRITING_TYPE = 'sante-corps-pe-a1'

const wordsA1 = { min: 18, max: 45 }
const wordsA2 = { min: 40, max: 80 }
const a1 = (id: string, scene: string, consigne: string, reponse_modele: string): TcfPeQuestionTexte => ({
  id: id === 'consignes' ? BODY_WRITING_TYPE : 'sante-corps-ecriture-' + id,
  niveau: 'A0-A1', competence: 'PE', type_exercice: 'question_texte', scene, points: 10, questions: [],
  support: { consigne, nb_mots: wordsA1, reponse_modele },
})
const a2 = (id: string, scene: string, consigne: string, reponse_modele: string): TcfPeQuestionTexte => ({
  id: 'sante-corps-ecriture-' + id,
  niveau: 'A1-A2', competence: 'PE', type_exercice: 'question_texte', scene, points: 10, questions: [],
  support: { consigne, nb_mots: wordsA2, reponse_modele },
})

export const bodyWritingBank: Record<BodyGameLevel, readonly TcfPeExercise[]> = {
  A1: [
    a1('consignes', 'Un jeu pour la classe',
      'Vous animez un jeu avec votre classe. Écrivez une phrase pour commencer et trois consignes. Utilisez le nom d’une partie du visage, d’une partie du bras et d’une partie de la jambe. Indiquez quand le jeu se termine.',
      'On commence le jeu debout. Touchez votre nez. Levez la main droite. Pliez les genoux. Le jeu se termine quand je tape dans mes mains.'),
    {
      id: 'sante-corps-ecriture-fiche-accueil', niveau: 'A0-A1', competence: 'PE', type_exercice: 'formulaire',
      scene: 'Une fiche pour le cabinet', points: 10, questions: [],
      consigne: 'Maya Silva a rendez-vous au cabinet le 18 mars à 9 h 15. Depuis lundi, elle a mal au poignet gauche. Son frère vient avec elle. Remplissez la fiche pour Maya.',
      support: { titre: 'Fiche de rendez-vous', champs: [
        { label: 'Prénom et nom', type: 'texte', corrige: 'Maya Silva' },
        { label: 'Date et heure', type: 'texte', corrige: '18 mars, 9 h 15' },
        { label: 'Partie du corps douloureuse', type: 'texte', corrige: 'Le poignet gauche' },
        { label: 'Depuis quel jour ?', type: 'texte', corrige: 'Depuis lundi' },
        { label: 'Qui vous accompagne ?', type: 'texte', corrige: 'Mon frère' },
      ] },
    },
    {
      id: 'sante-corps-ecriture-sms-match', niveau: 'A0-A1', competence: 'PE', type_exercice: 'sms_reponse',
      scene: 'Un SMS avant le match', points: 10, questions: [],
      support: {
        expediteur: 'Léa',
        sms_recu: 'Salut ! Le match est à 17 h. Tu joues avec nous ? Je passe te chercher à 16 h 30.',
        consigne: 'Répondez à Léa. Vous avez mal au pied et vous ne jouez pas. Dites pourquoi vous voulez quand même venir. Proposez un autre lieu de rendez-vous.',
        nb_mots: wordsA1, reponse_modele: 'Salut Léa ! J’ai mal au pied et je ne peux pas jouer. Je viens vous encourager. On se retrouve devant le stade à 16 h 45 ?',
      },
    },
    {
      id: 'sante-corps-ecriture-mot-absence', niveau: 'A0-A1', competence: 'PE', type_exercice: 'email_reponse',
      scene: 'Un courriel au professeur', points: 10, questions: [],
      support: {
        email_recu: { de: 'Mme Meyer', objet: 'Absence ce matin', texte: 'Bonjour Ali, tu es absent ce matin. Peux-tu me dire quand tu penses revenir ?' },
        consigne: 'Répondez à votre professeure. Vous avez mal à la gorge. Dites depuis quand vous avez mal et quand vous allez chez le médecin. Demandez les exercices à faire à la maison.',
        nb_mots: wordsA1,
        reponse_modele: 'Bonjour Madame Meyer, j’ai mal à la gorge depuis hier soir. Je vais chez le médecin à dix heures. Je ne sais pas encore quand je pourrai revenir. Pouvez-vous m’envoyer les exercices à faire à la maison ? Merci, Ali.',
      },
    },
    a1('portrait-jumelles', 'Reconnaître deux sœurs',
      'Votre correspondant a reçu une photo de deux sœurs. Décrivez les cheveux, les yeux et un autre détail qui permet de reconnaître chaque sœur. Dites qui est à gauche sur la photo.',
      'À gauche, c’est Nora. Elle a les cheveux longs, les yeux bruns et de petites lunettes rondes. À droite, c’est Mila. Elle a les cheveux courts, les yeux verts et de grandes boucles d’oreilles.'),
    a1('casque', 'Un casque bien placé',
      'Votre petit frère essaie un casque de vélo. Laissez-lui un mot avec au moins trois indications. Utilisez « tête », « front » et « menton ». Dites ce qu’il peut faire s’il a besoin d’aide.',
      'Pose ton casque sur ta tête. Place-le au-dessus de ton front. Ferme la sangle sous ton menton. Si tu as besoin d’aide, appelle-moi avant de partir.'),
    a1('routine-bain', 'Une fiche près du lavabo',
      'Un nouvel élève dort chez votre famille. Écrivez une fiche pour lui indiquer où sont la serviette et la brosse à dents. Expliquez ce qu’il utilise pour les mains, le visage et les dents.',
      'La serviette bleue est à côté du lavabo. Utilise le savon pour tes mains. Lave ton visage avec de l’eau. Ta brosse à dents est dans le verre blanc.'),
    a1('bracelet', 'Un bracelet perdu',
      'Vous avez perdu votre bracelet au cours de sport. Écrivez une annonce pour le tableau du club. Décrivez le bracelet. Dites sur quel poignet vous le portiez, dans quelle salle vous étiez et où vous contacter.',
      'J’ai perdu un bracelet orange avec une petite étoile. Il était à mon poignet gauche pendant le cours, dans la grande salle. Si vous le trouvez, laissez un mot à l’accueil pour Inès.'),
    a1('masque', 'Préparer un masque pour la fête',
      'Votre camarade vient finir un masque en carton. Laissez-lui trois indications sur les ouvertures pour les yeux, la place du nez et la bouche. Dites où se trouve le matériel.',
      'Le carton est sur la table. Découpe deux trous pour les yeux. Dessine le nez entre les trous et la bouche en dessous. Les ciseaux sont dans la boîte rouge.'),
    a1('dictaphone', 'Un rappel pour la chorale',
      'Écrivez le rappel que le groupe lira avant de répéter. Dites à quelle heure vous commencez. Indiquez comment se placer et ce que font la bouche et les épaules au début de l’exercice.',
      'La répétition commence à 16 h. Mettez-vous debout en cercle et baissez les épaules. Ouvrez la bouche pour chanter le premier son. Ensuite, attendez le signe de la cheffe.'),
    a1('figurine', 'Une légende pour la figurine',
      'Vous présentez votre figurine en classe. Rédigez sa légende. Nommez le matériau et décrivez trois parties du corps avec leur forme ou leur couleur. Dites ce que tient la figurine.',
      'Ma figurine est en argile. Sa tête est ronde et son ventre est bleu. Ses pieds sont très grands. Elle tient une fleur dans sa main gauche.'),
    {
      id: 'sante-corps-ecriture-formulaire-danse', niveau: 'A0-A1', competence: 'PE', type_exercice: 'formulaire',
      scene: 'S’inscrire à un atelier de danse', points: 10, questions: [],
      consigne: 'Vous êtes Nino Morel. Vous avez 16 ans. Vous choisissez l’atelier du vendredi à 17 h. Vous souhaitez apprendre des mouvements de bras. Vous avez besoin d’une chaise pour certains exercices. Remplissez la fiche.',
      support: { titre: 'Inscription à l’atelier de danse', champs: [
        { label: 'Prénom et nom', type: 'texte', corrige: 'Nino Morel' },
        { label: 'Âge', type: 'texte', corrige: '16 ans' },
        { label: 'Jour et heure choisis', type: 'texte', corrige: 'Vendredi à 17 h' },
        { label: 'Que voulez-vous apprendre ?', type: 'texte', corrige: 'Des mouvements de bras' },
        { label: 'Matériel nécessaire', type: 'texte', corrige: 'Une chaise' },
      ] },
    },
    a1('photo-groupe', 'Une photo de groupe',
      'La photo de classe est demain. Rédigez un message pour votre groupe. Dites qui se place devant, où poser les mains et à quel moment lever la tête. Expliquez comment vous saurez que la photo est prise.',
      'Demain, les plus petits se placent devant. Posez vos mains sur vos genoux. Levez la tête quand Lina compte jusqu’à trois. Après le bruit de l’appareil, vous pouvez bouger.'),
  ],
  A2: [
    a2('temoin', 'Le témoignage après une chute',
      'Vous avez vu une personne tomber en descendant du bus. Écrivez un témoignage pour l’accueil du centre. Décrivez l’endroit et la chute, précisez la partie blessée et racontez les deux actions faites ensuite. Distinguez ce que vous avez vu et ce que la personne vous a dit.',
      'J’attendais le bus à 8 h devant le centre. Une personne a glissé en descendant et est tombée sur sa main droite. Elle m’a dit qu’elle avait mal au poignet. Je l’ai accompagnée jusqu’au banc, puis j’ai prévenu la personne de l’accueil.'),
    {
      id: 'sante-corps-ecriture-email-piscine', niveau: 'A1-A2', competence: 'PE', type_exercice: 'email_reponse',
      scene: 'Adapter une séance à la piscine', points: 10, questions: [],
      support: {
        email_recu: { de: 'Élodie, monitrice', objet: 'Séance de samedi', texte: 'Bonjour, samedi nous travaillerons les mouvements des bras avec une planche. Dis-moi si tu as besoin d’une adaptation pour cette séance.' },
        consigne: 'Répondez à la monitrice. Expliquez quel mouvement vous gêne et de quel côté. Proposez une autre activité dans l’eau. Demandez comment préparer la séance.',
        nb_mots: wordsA2,
        reponse_modele: 'Bonjour Élodie, je veux venir samedi. En ce moment, lever le bras gauche me gêne. Est-ce que je peux travailler les mouvements des jambes avec la planche, près du bord ? Dites-moi si je dois arriver avant le groupe pour essayer cette adaptation avec vous. Merci, Nora.',
      },
    },
    a2('radio-casque', 'Une annonce pour la radio de l’école',
      'Le club de vélo offre un atelier gratuit avant une sortie. Préparez l’annonce que votre classe lira à la radio. Indiquez la date, le lieu et le public. Expliquez ce que l’atelier permet de vérifier sur la tête et sous le menton. Dites comment réserver.',
      'Samedi à 10 h, le club de vélo propose un atelier gratuit dans la cour de l’école. Les élèves et leur famille peuvent venir avec leur casque. Vous apprendrez à vérifier sa position sur la tête et la sangle sous le menton. Inscrivez-vous à l’accueil avant vendredi.'),
    a2('article-main', 'Un article sur les gestes de l’atelier',
      'Votre classe fait un journal des métiers. Décrivez un geste que vous avez observé dans un atelier. Nommez deux parties de la main utilisées. Expliquez à quoi elles servent et donnez un exemple de ce qui change quand on utilise un outil différent.',
      'À l’atelier de couture, Salomé tient l’aiguille entre le pouce et l’index. Ses autres doigts soutiennent le tissu. Pour découper, elle prend des ciseaux et utilise aussi le majeur pour ouvrir les lames. J’ai compris que les doigts ne font pas tous le même mouvement selon l’outil.'),
    a2('photo-postures', 'Deux postures à commenter',
      'L’école affiche deux photos de la même personne au bureau. Sur la première, elle se penche vers l’écran avec les pieds sans appui. Sur la seconde, l’écran est plus haut et les pieds touchent le sol. Comparez la tête, le dos et les jambes. Expliquez ce que le réglage change.',
      'Sur la première photo, la tête avance vers l’écran et le dos est arrondi. Les pieds ne touchent pas le sol. Sur la seconde, la personne a relevé l’écran et baissé le siège. Elle garde le dos plus droit et peut poser les deux pieds au sol.'),
    a2('guide-lunettes', 'Un guide pour essayer des lunettes',
      'Le magasin prête des lunettes pour une répétition de théâtre. Écrivez un petit guide pour choisir une monture. Situez les branches, les verres et le pont sur le visage. Dites comment vérifier que les lunettes restent en place quand on bouge.',
      'Posez le pont de la monture sur le nez et passez les branches au-dessus des oreilles. Les verres doivent être devant les yeux. Penchez légèrement la tête pour vérifier que la monture ne glisse pas. Si elle serre derrière les oreilles, demandez à essayer une autre taille.'),
    a2('expo-respiration', 'Une légende pour une maquette',
      'Au musée des sciences, une maquette aide à comprendre la respiration. Rédigez la légende pour des visiteurs plus jeunes. Expliquez par où entre l’air, où il arrive et pourquoi les deux ballons du modèle changent de taille. Donnez une question à poser après la démonstration.',
      'Quand nous inspirons, l’air entre par le nez ou par la bouche. Il passe par la trachée et arrive dans les poumons. Les deux ballons de la maquette représentent les poumons. Ils grossissent quand de l’air entre. Après la démonstration, demandez : « Que se passe-t-il quand l’air sort ? »'),
    {
      id: 'sante-corps-ecriture-sms-musique', niveau: 'A1-A2', competence: 'PE', type_exercice: 'sms_reponse',
      scene: 'Organiser une répétition de musique', points: 10, questions: [],
      support: {
        expediteur: 'Malo',
        sms_recu: 'La répétition a été avancée à mardi. Tu peux jouer du clavier et guider le groupe au début ?',
        consigne: 'Répondez à Malo. Vous pouvez venir, mais vous avez mal à deux doigts. Dites quelle partie de la répétition vous pouvez assurer. Proposez de partager le travail avec un autre membre.',
        nb_mots: wordsA2,
        reponse_modele: 'Salut Malo ! Je peux venir mardi, mais j’ai mal à deux doigts de la main droite. Je peux donner le rythme et guider le groupe au début. Est-ce que Nina peut jouer la partie de clavier ? Je lui envoie la partition ce soir et nous pouvons revoir le début ensemble.',
      },
    },
    a2('bilan-pause', 'Le bilan d’une pause active',
      'Pendant un atelier de travail sur écran, vous avez essayé deux pauses différentes. Racontez dans quel ordre vous les avez faites, ce que vous avez fait avec deux parties du corps et ce que vous avez ressenti. Choisissez une pause à refaire et expliquez pourquoi.',
      'À la première pause, j’ai fermé les yeux quelques secondes puis j’ai regardé par la fenêtre. À la deuxième, je me suis levé et j’ai fait bouger mes épaules. Je choisirais la deuxième après un long cours parce que j’ai aussi pu marcher et changer de position.'),
    a2('plan-danse', 'Expliquer la place de chacun dans une danse',
      'Votre groupe a changé le début de sa danse pour éviter que les élèves se touchent. Écrivez la nouvelle version pour un élève absent. Donnez deux repères de position, les gestes de trois parties du corps et le signal de départ. Expliquez un changement utile.',
      'Au départ, place-toi à gauche de Rami, un pas derrière Inès. Au premier claquement, plie les genoux et pose les mains sur tes hanches. Ensuite, tends les bras quand Inès avance. Nous attendons maintenant son pas pour tendre les bras, afin de laisser plus de place entre nous.'),
    a2('accueil-silencieux', 'Informer les visiteurs d’une salle calme',
      'Le centre culturel crée un espace calme pour les personnes gênées par le bruit. Rédigez un avis. Indiquez à qui sert la salle et où elle se trouve. Expliquez comment s’y rendre sans quitter l’exposition. Proposez un geste que le personnel peut faire pour répondre sans parler fort.',
      'Si le bruit vous gêne, une salle calme est ouverte près de l’accueil. Depuis l’exposition, suivez le couloir à droite et cherchez la porte bleue. Vous pouvez retourner dans l’exposition quand vous le souhaitez. Pour vous orienter, le personnel peut vous montrer le plan du centre sans parler fort.'),
    {
      id: 'sante-corps-ecriture-bilan-chaussettes', niveau: 'A1-A2', competence: 'PE', type_exercice: 'email_reponse',
      scene: 'Deux paires de chaussures pour une marche', points: 10, questions: [],
      support: {
        email_recu: { de: 'Léon, club de marche', objet: 'Essai des chaussures', texte: 'Bonjour, tu as testé deux paires de chaussures dans les montées. Laquelle veux-tu réserver pour la prochaine marche ?' },
        consigne: 'Répondez à Léon. Comparez ce que vous avez senti au niveau des orteils, du talon et de la cheville. Choisissez une paire et donnez deux raisons.',
        nb_mots: wordsA2,
        reponse_modele: 'Bonjour Léon, dans la première paire, mes orteils touchent le bout et mon talon bouge dans les montées. Je préfère la seconde : elle laisse de la place aux orteils et mon talon reste en place. Je peux aussi bouger la cheville sans gêne. Merci de me réserver cette paire. Inès',
      },
    },
  ],
}

export function drawBodyWriting(level: BodyGameLevel, rng: Rng, id?: string) {
  return [...bodyWritingBank.A1, ...bodyWritingBank.A2].find((exercise) => exercise.id === id) ?? pick(rng, bodyWritingBank[level])
}
